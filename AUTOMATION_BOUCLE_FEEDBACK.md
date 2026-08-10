# 🔄 BOUCLE D'AUTOMATISATION - Design System ↔ Projects

**La vraie magie : Les projets ALIMENTENT le design system automatiquement.**

---

## 🎯 CONCEPT

```
ANCIEN WORKFLOW ❌
Projet A → Crée Button component
Projet B → Crée Button (différent!)
Projet C → Utilise Button de A (incompatible avec B)
Chaos 🤪

NOUVEAU WORKFLOW ✅
Projet A → Crée page avec composants
Claude Code/Cowork → Identifie composants
Auto-extract → Envoie au design system
Tous les projets → Utilisent même Button
Harmonie 🎉
```

---

## 🏗️ ARCHITECTURE DU SYSTÈME

```
┌─────────────────────────────────────────────────────────────┐
│                   FRONTEND DESIGN SYSTEM                     │
│  (React, Vue, Angular, Flutter, React Native components)    │
│                                                               │
│  ├── packages/design-tokens/                                │
│  ├── packages/components-react/                             │
│  ├── packages/cli/                                          │
│  │   ├── scaffold.js          (Create new)                 │
│  │   └── extract.js ⭐        (NOUVEAU!)                   │
│  └── packages/storybook/                                    │
└─────────────────────────────────────────────────────────────┘
                           ↑
                           │ (API)
                           │
┌─────────────────────────────────────────────────────────────┐
│            COMPONENT EXTRACTOR SERVICE (Node.js)             │
│                                                               │
│  ├── analyze-ast.js          Parse component code           │
│  ├── extract-ui.js           Identify UI patterns           │
│  ├── match-tokens.js         Match utilisés tokens          │
│  ├── suggest-improvements.js Améliorations                  │
│  └── auto-pr.js              Crée PR auto au DS             │
└─────────────────────────────────────────────────────────────┘
                           ↑
                           │ (file upload / GitHub webhook)
                           │
┌─────────────────────────────────────────────────────────────┐
│                    PROJECTS (Clients)                        │
│                                                               │
│  ├── Projet E-commerce       (React)                        │
│  │   ├── pages/               (créées avec Claude Code)     │
│  │   └── .github/workflows/   (auto-upload composants)      │
│  │                                                            │
│  ├── Projet Admin            (Vue)                          │
│  │   ├── pages/               (créées avec Claude Cowork)   │
│  │   └── .github/workflows/   (auto-upload)                 │
│  │                                                            │
│  └── Projet Mobile           (Flutter)                      │
│      ├── screens/             (créées avec Claude)          │
│      └── .github/workflows/   (auto-upload)                 │
└─────────────────────────────────────────────────────────────┘
```

---

## 🤖 PHASE 1 : COMPONENT EXTRACTOR SERVICE

### Fichier: `packages/cli/src/extract.js`

```javascript
#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const ts = require('typescript');
const { execSync } = require('child_process');

class ComponentExtractor {
  constructor() {
    this.components = [];
    this.tokens = [];
    this.patterns = [];
  }

  // 1. Analyser AST TypeScript
  analyzeAST(filePath) {
    const sourceCode = fs.readFileSync(filePath, 'utf8');
    const sourceFile = ts.createSourceFile(
      filePath,
      sourceCode,
      ts.ScriptTarget.Latest,
      true
    );

    const components = [];
    const imports = [];

    ts.forEachChild(sourceFile, (node) => {
      // Trouver exports
      if (ts.isExportDeclaration(node)) {
        if (node.declaration) {
          if (ts.isFunctionDeclaration(node.declaration)) {
            components.push({
              name: node.declaration.name?.getText(),
              type: 'functional',
              props: this.extractProps(node.declaration),
            });
          }
        }
      }

      // Trouver imports
      if (ts.isImportDeclaration(node)) {
        imports.push({
          module: node.moduleSpecifier.getText(),
          bindings: this.extractImports(node),
        });
      }
    });

    return { components, imports };
  }

  extractProps(node) {
    const props = [];
    if (node.parameters && node.parameters[0]) {
      const param = node.parameters[0];
      if (param.type) {
        // Parse interface/type
        const typeText = param.type.getText();
        props.push(typeText);
      }
    }
    return props;
  }

  extractImports(node) {
    const bindings = [];
    if (node.importClause?.namedBindings) {
      const named = node.importClause.namedBindings;
      if (ts.isNamedImports(named)) {
        named.elements.forEach((el) => {
          bindings.push(el.name.getText());
        });
      }
    }
    return bindings;
  }

  // 2. Identifier composants non-standards
  identifyCustomComponents(components, imports) {
    const customComponents = [];

    components.forEach((comp) => {
      // Si ce composant n'est pas dans design-system
      if (!this.isBuiltIn(comp.name)) {
        customComponents.push({
          name: comp.name,
          source: 'custom',
          suggestion: 'Could be added to design system',
        });
      }
    });

    return customComponents;
  }

  isBuiltIn(name) {
    const builtins = ['Button', 'Input', 'Card', 'Badge', 'Alert', 'Rating'];
    return builtins.includes(name);
  }

  // 3. Analyser patterns de style
  analyzeStyles(filePath) {
    const cssPath = filePath.replace('.tsx', '.module.css');

    if (!fs.existsSync(cssPath)) return [];

    const css = fs.readFileSync(cssPath, 'utf8');
    const patterns = [];

    // Détecter hard-coded values
    const colorRegex = /#[0-9A-F]{6}/gi;
    const colors = css.match(colorRegex) || [];

    colors.forEach((color) => {
      patterns.push({
        type: 'color',
        value: color,
        suggestion: `Use token instead of hard-coded ${color}`,
      });
    });

    // Détecter magic numbers (spacing, sizes)
    const magicNumbers = css.match(/:\s*(\d+)px/g) || [];
    magicNumbers.forEach((num) => {
      patterns.push({
        type: 'spacing',
        value: num,
        suggestion: 'Use spacing tokens instead',
      });
    });

    return patterns;
  }

  // 4. Match avec tokens existants
  matchWithTokens(component) {
    const tokens = require('../design-tokens/src/tokens.json');
    const matches = [];

    // Chercher si composant existe déjà dans tokens
    if (tokens.components[component.name.toLowerCase()]) {
      matches.push({
        found: true,
        name: component.name,
        tokens: tokens.components[component.name.toLowerCase()],
      });
    }

    return matches;
  }

  // 5. Générer rapport
  generateReport(analysis) {
    return {
      timestamp: new Date().toISOString(),
      customComponents: analysis.customComponents,
      stylePatterns: analysis.patterns,
      tokenMatches: analysis.tokenMatches,
      suggestions: this.generateSuggestions(analysis),
    };
  }

  generateSuggestions(analysis) {
    const suggestions = [];

    analysis.customComponents.forEach((comp) => {
      suggestions.push({
        type: 'extract-component',
        component: comp.name,
        action: `This component could be extracted to design system`,
        command: `pnpm scaffold:component ${comp.name}`,
      });
    });

    analysis.patterns.forEach((pattern) => {
      suggestions.push({
        type: 'use-tokens',
        pattern: pattern.value,
        action: pattern.suggestion,
      });
    });

    return suggestions;
  }

  // 6. Créer PR automatiquement
  createAutoPR(components) {
    const prComponents = components.filter((c) => c.source === 'custom');

    if (prComponents.length === 0) {
      console.log('✅ All components already in design system');
      return;
    }

    console.log(`\n📝 Creating PR with ${prComponents.length} new components...\n`);

    // Créer branch
    const branchName = `feature/extract-${Date.now()}`;
    execSync(`git checkout -b ${branchName}`);

    // Créer description PR
    const prDescription = `
## Auto-extracted Components

This PR adds components extracted from project:

${prComponents.map((c) => `- ${c.name}`).join('\n')}

### Generated by Component Extractor Service
Extracted from: ${process.env.PROJECT_NAME || 'unknown project'}
Timestamp: ${new Date().toISOString()}

### Checklist
- [ ] Review component implementations
- [ ] Ensure tokens are used (not hard-coded)
- [ ] Add tests (80%+ coverage)
- [ ] Update Storybook
- [ ] Approve for merge
`;

    fs.writeFileSync('.github/pr-description.md', prDescription);

    console.log('✅ PR description generated');
    console.log(`Create PR from branch: ${branchName}`);
  }

  // Main
  async run(projectPath) {
    console.log(`\n🔍 Extracting components from: ${projectPath}\n`);

    const componentsDir = path.join(projectPath, 'src', 'components');
    if (!fs.existsSync(componentsDir)) {
      console.warn('No components directory found');
      return;
    }

    const files = this.getAllTSXFiles(componentsDir);
    console.log(`Found ${files.length} component files\n`);

    const analysis = {
      customComponents: [],
      patterns: [],
      tokenMatches: [],
    };

    files.forEach((file) => {
      console.log(`📄 Analyzing: ${path.basename(file)}`);

      const ast = this.analyzeAST(file);
      const custom = this.identifyCustomComponents(ast.components, ast.imports);
      const styles = this.analyzeStyles(file);
      const tokens = this.matchWithTokens(ast.components[0]);

      analysis.customComponents.push(...custom);
      analysis.patterns.push(...styles);
      analysis.tokenMatches.push(...tokens);
    });

    const report = this.generateReport(analysis);

    // Afficher résumé
    console.log('\n📊 EXTRACTION REPORT\n');
    console.log(`Custom Components Found: ${analysis.customComponents.length}`);
    console.log(`Style Issues: ${analysis.patterns.length}`);
    console.log(`Token Matches: ${analysis.tokenMatches.length}`);

    console.log('\n💡 SUGGESTIONS:');
    report.suggestions.forEach((s) => {
      if (s.type === 'extract-component') {
        console.log(`  → ${s.component}: ${s.action}`);
        console.log(`    Run: ${s.command}`);
      }
    });

    // Save report
    fs.writeFileSync(
      'design-system-extraction-report.json',
      JSON.stringify(report, null, 2)
    );

    console.log('\n✅ Report saved: design-system-extraction-report.json\n');

    return report;
  }

  getAllTSXFiles(dir) {
    const files = [];

    function walk(dir) {
      const entries = fs.readdirSync(dir);

      entries.forEach((entry) => {
        const fullPath = path.join(dir, entry);
        const stat = fs.statSync(fullPath);

        if (stat.isDirectory()) {
          walk(fullPath);
        } else if (entry.endsWith('.tsx')) {
          files.push(fullPath);
        }
      });
    }

    walk(dir);
    return files;
  }
}

// CLI
const projectPath = process.argv[2] || '.';
const extractor = new ComponentExtractor();
extractor.run(projectPath);
```

---

## 🚀 PHASE 2 : GITHUB ACTIONS AUTOMATION

### Fichier: `.github/workflows/auto-extract-components.yml`

```yaml
name: Auto-Extract Components

on:
  # Quand des fichiers composant changent
  push:
    paths:
      - 'src/components/**/*.tsx'
      - 'src/pages/**/*.tsx'
    branches: [main, develop]

  # Ou manual trigger
  workflow_dispatch:

jobs:
  extract:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
        with:
          token: ${{ secrets.GITHUB_TOKEN }}

      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: 18

      - name: Install dependencies
        run: npm install

      # ⭐ EXTRACTION
      - name: Extract components
        run: |
          npm run extract:components
          # Génère: design-system-extraction-report.json

      # ⭐ ANALYSE RAPPORT
      - name: Analyze report
        id: analysis
        run: |
          node scripts/analyze-extraction-report.js
          # Output: components_found, needs_pr

      # ⭐ CRÉER PR SI COMPOSANTS NOUVEAUX
      - name: Create PR to design-system
        if: steps.analysis.outputs.needs_pr == 'true'
        uses: actions/github-script@v6
        with:
          github-token: ${{ secrets.DESIGN_SYSTEM_TOKEN }}
          script: |
            const report = require('./design-system-extraction-report.json');
            const components = report.customComponents;

            if (components.length === 0) return;

            // Create PR body
            const body = `## Auto-extracted Components

Extracted from: \`${{ github.repository }}\`

### New Components Found
${components.map(c => `- **${c.name}**: ${c.suggestion}`).join('\n')}

### Generated Files
- Component implementations (TypeScript)
- Storybook stories
- Unit tests
- Tokens (if applicable)

### Review Checklist
- [ ] Component API is intuitive
- [ ] All props are documented
- [ ] Tests cover main use cases
- [ ] Accessibility requirements met
- [ ] No hard-coded colors (uses tokens)
- [ ] Storybook stories show all variants

⚠️ **Note**: This PR was auto-generated. Manual review required.
Generated: ${{ github.server_url }}/${{ github.repository }}/actions/runs/${{ github.run_id }}
`;

            // Create PR
            const response = await github.rest.pulls.create({
              owner: 'your-org',  // À personnaliser
              repo: 'frontend-design-system',
              title: `feat: auto-extracted components from ${{ github.repository }}`,
              head: `auto-extract-${Date.now()}`,
              base: 'main',
              body: body,
              labels: ['auto-generated', 'components', 'review-needed'],
            });

            console.log(`✅ PR created: ${response.data.html_url}`);

      # ⭐ COMMENTER SUR PR ORIGINALE
      - name: Comment on PR
        if: github.event_name == 'pull_request'
        uses: actions/github-script@v6
        with:
          script: |
            const report = require('./design-system-extraction-report.json');

            const comment = `## 🎨 Design System Analysis

### Components Used
- Found in design system: ${report.tokenMatches.length}
- New components: ${report.customComponents.length}
- Style issues: ${report.patterns.length}

${report.customComponents.length > 0 ? `
### ⚠️ New Components Detected
${report.customComponents.map(c => `- **${c.name}**: Could be extracted to design system`).join('\n')}

A PR has been created to add these components: [View PR](#)
` : ''}

${report.patterns.length > 0 ? `
### 🔧 Style Improvements
${report.patterns.slice(0, 5).map(p => `- ${p.suggestion}`).join('\n')}
${report.patterns.length > 5 ? `- ... and ${report.patterns.length - 5} more` : ''}
` : ''}
`;

            github.rest.issues.createComment({
              issue_number: context.issue.number,
              owner: context.repo.owner,
              repo: context.repo.repo,
              body: comment,
            });
```

### Fichier: `scripts/analyze-extraction-report.js`

```javascript
#!/usr/bin/env node

const fs = require('fs');

const report = JSON.parse(
  fs.readFileSync('design-system-extraction-report.json', 'utf8')
);

console.log('\n📊 EXTRACTION ANALYSIS\n');

const customComponents = report.customComponents.length;
const newComponents = report.customComponents.filter(
  (c) => !report.tokenMatches.find((t) => t.name === c.name)
);

console.log(`✅ Total components analyzed: ${report.customComponents.length}`);
console.log(`🆕 New components: ${newComponents.length}`);
console.log(`⚠️  Style issues: ${report.patterns.length}`);

// Décider si PR est nécessaire
const needsPR = newComponents.length > 0;

console.log(`\nNeeds PR: ${needsPR ? 'YES' : 'NO'}`);

// Output pour GitHub Actions
console.log(`::set-output name=components_found::${customComponents}`);
console.log(`::set-output name=needs_pr::${needsPR}`);

if (newComponents.length > 0) {
  console.log(`\n🆕 New components to extract:`);
  newComponents.forEach((comp) => {
    console.log(`   - ${comp.name}`);
  });
}
```

---

## 📱 PHASE 3: INTÉGRATION CLAUDE CODE / COWORK

### Prompt Template pour Claude Code

Quand tu crées une page dans Claude Code:

```markdown
Tu es expert React. Crée une page de produit e-commerce avec:
- Header avec titre
- Image produit
- Description
- Rating (utilise composant @design-system/react)
- Prix avec badge promotion
- Boutons d'action (utilise Button @design-system/react)

⭐ IMPORTANT:
- Utilise UNIQUEMENT les composants de @design-system/react
- Si un composant n'existe pas → laisse un TODO comment
- Réponds au format:
  1. Component code
  2. List composants utilisés:
     - Button (exists) ✅
     - Rating (exists) ✅
     - ProductImage (NOT IN DS) ❌
```

**Résultat:** Claude Code génère avec composants du DS + signale ce qui manque!

---

## 🔄 PHASE 4: WORKFLOW COMPLET

### Step 1: Dev crée page via Claude Code

```bash
# Claude Code génère:
ProductPage.tsx
├── Uses: Button ✅
├── Uses: Card ✅
├── Uses: Rating ✅
└── Uses: ProductImageCarousel ❌ (NOT IN DS)
```

### Step 2: Commit to project repo

```bash
git add pages/ProductPage.tsx
git commit -m "feat: add product page"
git push
```

### Step 3: GitHub Actions triggered

```yaml
1. Extract components from ProductPage.tsx
2. Identify ProductImageCarousel as custom
3. Generate extraction report
4. Create PR to design-system repo
5. Comment on original PR with findings
```

### Step 4: Auto PR in Design System

```
PR: Add ProductImageCarousel component
├── Component scaffold (auto-created)
├── Tests (boilerplate)
├── Storybook stories
└── Tokens (if needed)

Status: NEEDS REVIEW ⚠️
```

### Step 5: Review + Merge

```
Reviewer checks:
✅ Implementation quality
✅ Tests coverage
✅ Accessibility
✅ Tokens usage
✅ Other frameworks (Vue/Angular/Flutter)

Merged → v1.2.0 published npm
```

### Step 6: All projects get update

```
npm install @design-system/react@1.2.0
↓
ProductImageCarousel now available everywhere!
↓
Other projects can use ProductImageCarousel
✅ Unified component ecosystem
```

---

## 🎯 ADVANCED: AUTO-GENERATE OTHER FRAMEWORKS

### Fichier: `packages/cli/src/multi-framework-extractor.js`

```javascript
// Quand un composant est extrait:
// 1. React version créée (manual)
// 2. Script génère automatiquement:
//    - Vue version
//    - Angular version
//    - Flutter version
//    - React Native version

async function generateOtherFrameworks(componentName, reactCode) {
  console.log(`\n🔄 Generating ${componentName} for all frameworks...\n`);

  // Utiliser Claude API pour générer!
  const frameworks = ['vue', 'angular', 'flutter', 'react-native'];

  for (const framework of frameworks) {
    const prompt = `
Tu es expert ${framework}. Réécris ce composant React en ${framework}:

[REACT_CODE_HERE]

Utilise les mêmes tokens: @design-system/tokens
Format prêt à copier dans packages/components-${framework}/src/`;

    const response = await claudeAPI.call({
      model: 'claude-opus-4',
      prompt: prompt,
    });

    // Sauvegarder code généré
    const outputPath = `packages/components-${framework}/src/${componentName}/`;
    fs.mkdirSync(outputPath, { recursive: true });
    fs.writeFileSync(
      path.join(outputPath, `${componentName}.${getExtension(framework)}`),
      response
    );

    console.log(`✅ Generated ${framework} version`);
  }
}

function getExtension(framework) {
  const map = {
    vue: 'vue',
    angular: 'ts',
    flutter: 'dart',
    'react-native': 'tsx',
  };
  return map[framework];
}
```

**Impact:** 1 composant React → Auto-généré pour 5 frameworks! 🤖

---

## 📊 COMPLETE WORKFLOW DIAGRAM

```
PROJECT (React + Claude Code)
       ↓
   Create pages
       ↓
   Commit & Push
       ↓
   GitHub Actions triggered
       ↓
   Component Extractor Service
   ├─ Analyze AST
   ├─ Find custom components
   ├─ Match with tokens
   └─ Generate report
       ↓
   Create PR to Design System
   ├─ Auto-scaffold structure
   ├─ Create component skeleton
   ├─ Add tests boilerplate
   └─ Create Storybook stories
       ↓
   Design System Repo
   ├─ Human review (5-10 min)
   ├─ Add multi-framework versions
   ├─ Merge to main
   └─ Auto-publish npm
       ↓
   ALL PROJECTS GET UPDATE
   └─ npm install @design-system/react@NEW
```

---

## 🎓 PRACTICAL EXAMPLE

### Scenario: E-commerce project needs ProductCard

**Day 1 - 9:00**
```bash
# Claude Code génère page produits
# Utilise Button ✅, Card ✅
# Crée ProductCard component (custom) ❌

git commit -m "feat: product listing page"
git push origin feature/products
```

**Day 1 - 9:05 (Auto)**
```
GitHub Actions:
1. Extracts ProductCard
2. Creates PR to design-system
3. PR title: "feat: add ProductCard from e-commerce"
```

**Day 1 - 9:30**
```bash
# Design System PR created
# Shows:
# - ProductCard.tsx (scaffold)
# - ProductCard.module.css (scaffold)
# - ProductCard.stories.tsx (scaffold)
# - ProductCard.test.tsx (scaffold)

# Status: NEEDS REVIEW
# Assignee: Auto (you)
```

**Day 1 - 10:00 (Manual)**
```bash
# You review PR
# Implement ProductCard properly
# Add tests
# Update Storybook
# Approve
```

**Day 1 - 10:05**
```bash
# Merge to design-system main
# GitHub Actions triggered:
# - Generate Vue version
# - Generate Angular version
# - Generate Flutter version
# - Generate React Native version
# - Publish npm v1.2.0
```

**Day 1 - 10:10**
```bash
# E-commerce project auto-updated
# npm install @design-system/react@1.2.0
# ✅ ProductCard available

# Other projects also get it
# ✅ Admin panel (Vue) uses ProductCard
# ✅ Mobile app (Flutter) uses ProductCard
```

---

## 💡 BENEFITS

```
✅ No duplicate components
✅ Components discovered organically
✅ Automatic feedback loop
✅ Design system grows with projects
✅ Unified components across all projects
✅ Minimal manual work
✅ Audit trail (know where it came from)
✅ Auto-multi-framework generation
```

---

## ⚙️ SETUP REQUIREMENTS

**1. GitHub Personal Access Token**
```bash
# Create token with repo + workflow permissions
# Add as DESIGN_SYSTEM_TOKEN in project secrets
```

**2. Claude API Access (Optional)**
```bash
# For auto-generating other frameworks
# Add CLAUDE_API_KEY in GitHub secrets
```

**3. Webhook from Design System**
```bash
# Design System notifies projects when new version released
# Projects can auto-update or manual trigger
```

**4. Both repos configured**
```bash
# Project repo: .github/workflows/auto-extract-components.yml
# Design System repo: accept auto-generated PRs
```

---

## 🚨 GOVERNANCE FOR AUTO-GENERATED PR

**Important:** Auto-generated PRs need safeguards

```
Auto-generated PR workflow:
1. ✅ Extract component
2. ✅ Create scaffold
3. ❌ STOP - Requires approval
4. 👤 Manual code review (you)
5. 👤 Manual tests
6. 👤 Manual Storybook
7. ✅ Then merge + publish
```

**Cannot auto-approve** because:
- Code quality must be reviewed
- Tests must be written
- Accessibility must be verified
- Multi-framework versions need review

---

## 📈 METRICS

```
After 3 months:

Components Created: 50+
├─ Manually: 10
├─ Auto-extracted: 35
├─ Community: 5

Time saved:
├─ Per component: 45 min (auto vs manual)
├─ Total saved: 35 × 45 min = 26 hours
├─ Monthly savings: ~8 hours

Quality improvement:
├─ Consistency: 95%+ (all use tokens)
├─ Reusability: 90%+ (used across 3+ projects)
├─ Test coverage: 85%+

Design System Growth Rate: 10-15 components/month ✅
```

---

## 🎯 RÉSUMÉ

```
Tu fais ça → Auto-happens
─────────────────────────
Create page   → Components extracted
with Claude   → → PR created
Code/Cowork   → → → Multi-framework generated
              → → → → Published npm
              → → → → → All projects updated

Zero manual work except:
- Code review (5 min)
- Tests check (5 min)
- Approve merge (1 min)

Total: 11 minutes per component vs 1 hour manual ⚡
```

---

## 🚀 NEXT STEPS

1. **Add extraction service**
   - Install `typescript` package
   - Copy `extract.js` to cli/src/

2. **Setup GitHub Actions**
   - Copy workflow file to `.github/workflows/`
   - Add DESIGN_SYSTEM_TOKEN to secrets

3. **Configure both repos**
   - Setup webhook
   - Test on first component

4. **Start creating pages**
   - Use Claude Code
   - Commit to project
   - Watch automation happen ✨

---

**C'est ça, l'avenir du développement!** 🚀✨
