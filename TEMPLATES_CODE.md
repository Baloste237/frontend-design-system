# 🚀 TEMPLATES CODE - PRÊTS À COPIER-COLLER

## 📁 Structure fichiers JOUR 1

```bash
# Exécuter dans vide
git clone https://github.com/[USERNAME]/frontend-design-system
cd frontend-design-system

# Créer structure
mkdir -p packages/{design-tokens,components-react,storybook,components-web,cli}
mkdir -p .github/workflows

# Init root
pnpm init
pnpm add -D turbo
pnpm add -D typescript @types/node
```

---

## 📄 Fichiers à créer - JOUR 1

### 1. `package.json` (ROOT)

```json
{
  "name": "frontend-design-system",
  "version": "1.0.0",
  "description": "Design System Frontend - Multi-stack (React, Vue, Angular, Flutter, RN, Ionic)",
  "private": true,
  "workspaces": [
    "packages/*"
  ],
  "scripts": {
    "dev": "turbo run dev --parallel",
    "build": "turbo run build",
    "test": "turbo run test",
    "lint": "turbo run lint",
    "generate:tokens": "pnpm -F @design-system/cli run generate",
    "storybook": "pnpm -F @design-system/storybook run storybook"
  },
  "devDependencies": {
    "turbo": "^1.10.0",
    "typescript": "^5.0.0"
  }
}
```

### 2. `pnpm-workspace.yaml`

```yaml
packages:
  - 'packages/*'
```

### 3. `turbo.json`

```json
{
  "$schema": "https://turborepo.org/schema.json",
  "pipeline": {
    "build": {
      "outputs": ["dist/**", ".next/**"],
      "cache": false
    },
    "test": {
      "outputs": ["coverage/**"],
      "cache": false
    },
    "lint": {
      "cache": false
    },
    "dev": {
      "cache": false
    }
  }
}
```

### 4. `.gitignore`

```
node_modules/
dist/
build/
.DS_Store
.env.local
.env.*.local
pnpm-lock.yaml
npm-lock.json
*.log
coverage/
.turbo/
.storybook/
storybook-static/
```

### 5. `.github/workflows/test-build.yml`

```yaml
name: Test & Build

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main, develop]

jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        node-version: [18.x]
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Install pnpm
        uses: pnpm/action-setup@v2
        with:
          version: 8
      
      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: ${{ matrix.node-version }}
          cache: 'pnpm'
      
      - name: Install dependencies
        run: pnpm install
      
      - name: Generate tokens
        run: pnpm generate:tokens
      
      - name: Lint
        run: pnpm lint
      
      - name: Build
        run: pnpm build
      
      - name: Test
        run: pnpm test

  publish:
    runs-on: ubuntu-latest
    needs: test
    if: github.ref == 'refs/heads/main' && github.event_name == 'push'
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Install pnpm
        uses: pnpm/action-setup@v2
        with:
          version: 8
      
      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: 18
          cache: 'pnpm'
          registry-url: 'https://registry.npmjs.org'
      
      - name: Install dependencies
        run: pnpm install
      
      - name: Build
        run: pnpm build
      
      - name: Publish to npm
        run: pnpm publish --recursive --no-git-checks
        env:
          NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}
```

### 6. `README.md`

```markdown
# 🎨 Frontend Design System

Multi-stack design system avec tokens partagés, composants React/Vue/Angular, et support mobile (Flutter, React Native, Ionic).

## 📦 Packages

- **@design-system/tokens** - Design tokens partagés (JSON)
- **@design-system/react** - Composants React + TypeScript
- **@design-system/web** - Web Components
- **@design-system/cli** - Générateur de code
- **@design-system/storybook** - Documentation

## 🚀 Quick Start

```bash
pnpm install
pnpm generate:tokens
pnpm storybook
```

## 📚 Documentation

Voir [PLAN_DESIGN_SYSTEMS.md](./PLAN_DESIGN_SYSTEMS.md)

## 🔧 Scripts

- `pnpm build` - Build tous les packages
- `pnpm generate:tokens` - Générer tokens pour tous les stacks
- `pnpm storybook` - Lancer Storybook
- `pnpm test` - Tests
```

---

## 🎨 JOUR 2 - DESIGN TOKENS

### Package `packages/design-tokens/package.json`

```json
{
  "name": "@design-system/tokens",
  "version": "1.0.0",
  "description": "Design tokens",
  "private": false,
  "main": "dist/index.js",
  "types": "dist/index.d.ts",
  "files": ["dist", "src/tokens.json"],
  "scripts": {
    "build": "tsc",
    "watch": "tsc --watch"
  },
  "devDependencies": {
    "typescript": "^5.0.0"
  }
}
```

### `packages/design-tokens/src/tokens.json`

```json
{
  "metadata": {
    "name": "Design System Tokens",
    "version": "1.0.0"
  },
  "colors": {
    "primary": "#007ACC",
    "primary-light": "#E3F2FD",
    "primary-dark": "#005A9E",
    "secondary": "#6F42C1",
    "success": "#28A745",
    "warning": "#FFC107",
    "danger": "#DC3545",
    "neutral-50": "#FAFAFA",
    "neutral-100": "#F5F5F5",
    "neutral-200": "#EEEEEE",
    "neutral-300": "#E0E0E0",
    "neutral-400": "#BDBDBD",
    "neutral-500": "#9E9E9E",
    "neutral-600": "#757575",
    "neutral-700": "#616161",
    "neutral-800": "#424242",
    "neutral-900": "#121212"
  },
  "typography": {
    "display": {
      "fontSize": 32,
      "fontWeight": 700,
      "lineHeight": 1.2,
      "fontFamily": "Inter, sans-serif"
    },
    "heading-1": {
      "fontSize": 28,
      "fontWeight": 700,
      "lineHeight": 1.3
    },
    "heading-2": {
      "fontSize": 24,
      "fontWeight": 600,
      "lineHeight": 1.35
    },
    "heading-3": {
      "fontSize": 20,
      "fontWeight": 600,
      "lineHeight": 1.4
    },
    "body": {
      "fontSize": 16,
      "fontWeight": 400,
      "lineHeight": 1.5
    },
    "body-small": {
      "fontSize": 14,
      "fontWeight": 400,
      "lineHeight": 1.5
    },
    "caption": {
      "fontSize": 12,
      "fontWeight": 400,
      "lineHeight": 1.4
    }
  },
  "spacing": {
    "0": 0,
    "2": 2,
    "4": 4,
    "8": 8,
    "12": 12,
    "16": 16,
    "24": 24,
    "32": 32,
    "48": 48,
    "64": 64
  },
  "borderRadius": {
    "none": 0,
    "sm": 4,
    "md": 8,
    "lg": 12,
    "xl": 16,
    "full": 9999
  },
  "shadows": {
    "sm": "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
    "md": "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
    "lg": "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
    "xl": "0 20px 25px -5px rgba(0, 0, 0, 0.1)"
  },
  "components": {
    "button": {
      "primary": {
        "bg": "#007ACC",
        "color": "#FFFFFF",
        "padding": "12px 24px",
        "borderRadius": 8,
        "fontSize": 16,
        "fontWeight": 600,
        "shadow": "0 1px 2px 0 rgba(0, 0, 0, 0.05)"
      },
      "secondary": {
        "bg": "#6F42C1",
        "color": "#FFFFFF",
        "padding": "12px 24px",
        "borderRadius": 8,
        "fontSize": 16,
        "fontWeight": 600,
        "shadow": "0 1px 2px 0 rgba(0, 0, 0, 0.05)"
      }
    },
    "input": {
      "default": {
        "padding": "12px 16px",
        "borderRadius": 8,
        "fontSize": 16,
        "border": "1px solid #EEEEEE",
        "bg": "#FFFFFF"
      }
    },
    "card": {
      "default": {
        "padding": "24px",
        "borderRadius": 12,
        "bg": "#FFFFFF",
        "shadow": "0 4px 6px -1px rgba(0, 0, 0, 0.1)"
      }
    }
  }
}
```

### `packages/design-tokens/src/index.ts`

```typescript
// Auto-generated by CLI
export const tokens = {
  // Importé depuis tokens.json
};

export type ColorToken = keyof typeof tokens.colors;
export type TypographyToken = keyof typeof tokens.typography;
export type SpacingToken = keyof typeof tokens.spacing;
```

---

## 🔧 JOUR 2 - CLI GENERATOR

### `packages/cli/src/generator.js` (COMPLET)

```javascript
const fs = require('fs');
const path = require('path');

class TokensGenerator {
  constructor(tokensPath) {
    this.tokens = JSON.parse(fs.readFileSync(tokensPath, 'utf8'));
    this.resolvedTokens = this.resolveReferences(this.tokens);
  }

  resolveReferences(obj, baseObj = null) {
    if (!baseObj) baseObj = obj;
    if (typeof obj !== 'object' || obj === null) return obj;
    
    const resolved = {};
    for (const key in obj) {
      const value = obj[key];
      
      if (typeof value === 'string' && value.includes('{')) {
        resolved[key] = this.resolveToken(value, baseObj);
      } else if (typeof value === 'object' && !Array.isArray(value)) {
        resolved[key] = this.resolveReferences(value, baseObj);
      } else {
        resolved[key] = value;
      }
    }
    return resolved;
  }

  resolveToken(tokenPath, baseObj) {
    const parts = tokenPath.slice(1, -1).split('.');
    let current = baseObj;
    
    for (const part of parts) {
      current = current[part];
      if (!current) return tokenPath;
    }
    return current;
  }

  generateReact(outputPath) {
    const reactCode = `// Auto-generated. Do not edit manually.
export const tokens = ${JSON.stringify(this.resolvedTokens, null, 2)} as const;

export const colors = tokens.colors;
export const typography = tokens.typography;
export const spacing = tokens.spacing;
export const borderRadius = tokens.borderRadius;
export const shadows = tokens.shadows;
export const components = tokens.components;

export type Tokens = typeof tokens;
`;
    fs.mkdirSync(outputPath, { recursive: true });
    fs.writeFileSync(path.join(outputPath, 'index.ts'), reactCode);
    console.log(`✅ React tokens generated: ${outputPath}`);
  }

  generateScss(outputPath) {
    let scssCode = '// Auto-generated. Do not edit manually.\n\n';
    
    const flattenObj = (obj, prefix = '') => {
      for (const key in obj) {
        const value = obj[key];
        const varName = prefix ? `${prefix}-${key}` : key;
        
        if (typeof value === 'object') {
          flattenObj(value, varName);
        } else {
          scssCode += `$${varName}: ${value};\n`;
        }
      }
    };
    
    flattenObj(this.resolvedTokens);
    fs.mkdirSync(outputPath, { recursive: true });
    fs.writeFileSync(path.join(outputPath, '_variables.scss'), scssCode);
    console.log(`✅ SCSS tokens generated: ${outputPath}`);
  }

  generateCss(outputPath) {
    let cssCode = '/* Auto-generated. Do not edit manually. */\n:root {\n';
    
    const flattenObj = (obj, prefix = '') => {
      for (const key in obj) {
        const value = obj[key];
        const varName = prefix ? `${prefix}-${key}` : key;
        
        if (typeof value === 'object') {
          flattenObj(value, varName);
        } else {
          cssCode += `  --${varName}: ${value};\n`;
        }
      }
    };
    
    flattenObj(this.resolvedTokens);
    cssCode += '}\n';
    
    fs.mkdirSync(outputPath, { recursive: true });
    fs.writeFileSync(path.join(outputPath, 'variables.css'), cssCode);
    console.log(`✅ CSS tokens generated: ${outputPath}`);
  }

  generateFlutter(outputPath) {
    let dartCode = `// Auto-generated. Do not edit manually.
class AppTokens {
`;
    
    const flattenObj = (obj, prefix = '', indent = '  ') => {
      for (const key in obj) {
        const value = obj[key];
        
        if (typeof value === 'object') {
          dartCode += `${indent}static class ${this.toCamelCase(key)} {\n`;
          flattenObj(value, key, indent + '  ');
          dartCode += `${indent}}\n`;
        } else {
          dartCode += `${indent}static const ${this.toSnakeCase(key)} = '${value}';\n`;
        }
      }
    };
    
    flattenObj(this.resolvedTokens);
    dartCode += '}\n';
    
    fs.mkdirSync(outputPath, { recursive: true });
    fs.writeFileSync(path.join(outputPath, 'tokens.dart'), dartCode);
    console.log(`✅ Flutter tokens generated: ${outputPath}`);
  }

  generateJsTheme(outputPath) {
    const jsCode = `// Auto-generated. Do not edit manually.
export const theme = ${JSON.stringify(this.resolvedTokens, null, 2)};

export default theme;
`;
    fs.mkdirSync(outputPath, { recursive: true });
    fs.writeFileSync(path.join(outputPath, 'theme.js'), jsCode);
    console.log(`✅ JS theme generated: ${outputPath}`);
  }

  toCamelCase(str) {
    return str.replace(/-([a-z])/g, (g) => g[1].toUpperCase());
  }

  toSnakeCase(str) {
    return str.replace(/-/g, '_');
  }
}

// CLI Entry
const tokensPath = process.argv[2] || './src/tokens.json';
const format = process.argv[3] || 'all';

if (!fs.existsSync(tokensPath)) {
  console.error(`❌ Tokens file not found: ${tokensPath}`);
  process.exit(1);
}

const generator = new TokensGenerator(tokensPath);

if (format === 'all' || format === 'react') {
  generator.generateReact(path.join(__dirname, '../components-react/src/tokens'));
}
if (format === 'all' || format === 'scss') {
  generator.generateScss(path.join(__dirname, '../components-vue/src/tokens'));
}
if (format === 'all' || format === 'css') {
  generator.generateCss(path.join(__dirname, '../components-angular/src/tokens'));
}
if (format === 'all' || format === 'flutter') {
  generator.generateFlutter(path.join(__dirname, '../flutter/lib/tokens'));
}
if (format === 'all' || format === 'js') {
  generator.generateJsTheme(path.join(__dirname, '../react-native/src/theme'));
}

console.log('\n✅ All tokens generated successfully!\n');
```

---

## 🎨 JOUR 3 - COMPOSANTS REACT

### `packages/components-react/package.json`

```json
{
  "name": "@design-system/react",
  "version": "1.0.0",
  "description": "React design system components",
  "main": "dist/index.js",
  "types": "dist/index.d.ts",
  "files": ["dist"],
  "scripts": {
    "build": "tsc",
    "watch": "tsc --watch"
  },
  "dependencies": {
    "@design-system/tokens": "workspace:*"
  },
  "devDependencies": {
    "react": "^18.2.0",
    "@types/react": "^18.2.0",
    "typescript": "^5.0.0"
  },
  "peerDependencies": {
    "react": "^18.0.0"
  }
}
```

### `packages/components-react/src/Button.tsx`

```typescript
import React from 'react';
import { tokens } from '@design-system/tokens';
import styles from './Button.module.css';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', disabled = false, children, ...props }, ref) => {
    const buttonTokens = tokens.components.button[variant];

    return (
      <button
        ref={ref}
        className={`${styles.button} ${styles[variant]} ${styles[size]}`}
        style={{
          backgroundColor: buttonTokens.bg,
          color: buttonTokens.color,
          padding: buttonTokens.padding,
          borderRadius: `${buttonTokens.borderRadius}px`,
          fontSize: `${buttonTokens.fontSize}px`,
          fontWeight: buttonTokens.fontWeight,
          boxShadow: buttonTokens.shadow,
          border: 'none',
          cursor: disabled ? 'not-allowed' : 'pointer',
          opacity: disabled ? 0.6 : 1,
          transition: 'all 0.2s ease',
        }}
        disabled={disabled}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
```

### `packages/components-react/src/Button.module.css`

```css
.button {
  font-family: inherit;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
}

.button:hover:not(:disabled) {
  opacity: 0.9;
  transform: translateY(-1px);
}

.button:active:not(:disabled) {
  transform: translateY(0);
}

.button:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.button:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 2px;
}

.primary {
  background-color: #007ACC;
  color: white;
}

.primary:hover:not(:disabled) {
  background-color: #005A9E;
}

.secondary {
  background-color: #6F42C1;
  color: white;
}

.secondary:hover:not(:disabled) {
  background-color: #5a3299;
}

.sm {
  padding: 8px 16px;
  font-size: 14px;
}

.md {
  padding: 12px 24px;
  font-size: 16px;
}

.lg {
  padding: 16px 32px;
  font-size: 18px;
}
```

### `packages/components-react/src/Button.stories.tsx` (Storybook)

```typescript
import { StoryObj } from '@storybook/react';
import { Button } from './Button';

export default {
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'radio' },
      options: ['primary', 'secondary'],
    },
    size: {
      control: { type: 'radio' },
      options: ['sm', 'md', 'lg'],
    },
    disabled: {
      control: { type: 'boolean' },
    },
  },
};

export const Primary: StoryObj<typeof Button> = {
  args: {
    variant: 'primary',
    size: 'md',
    children: 'Primary Button',
  },
};

export const Secondary: StoryObj<typeof Button> = {
  args: {
    variant: 'secondary',
    size: 'md',
    children: 'Secondary Button',
  },
};

export const Disabled: StoryObj<typeof Button> = {
  args: {
    variant: 'primary',
    size: 'md',
    children: 'Disabled Button',
    disabled: true,
  },
};

export const Sizes: StoryObj<typeof Button> = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px', flexDirection: 'column' }}>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
};
```

---

## 📚 COMPOSANTS À CRÉER (Structure identique)

**Crée avec même pattern :**
1. `Input.tsx` + `.module.css` + `.stories.tsx`
2. `Card.tsx`
3. `Badge.tsx`
4. `Alert.tsx`
5. `Heading.tsx`
6. `Text.tsx`
7. `Divider.tsx`
8. `Spinner.tsx`
9. `Tooltip.tsx`
10. `Modal.tsx`

---

## 🎯 COMMANDES JOUR PAR JOUR

### JOUR 1
```bash
# Setup monorepo
pnpm init
pnpm add -D turbo typescript

# Créer structure
mkdir -p packages/{design-tokens,components-react,storybook,cli,.github/workflows}

# First commit
git add .
git commit -m "init: monorepo structure"
git push -u origin main
```

**Temps: 3-4h**

### JOUR 2
```bash
# Générer tokens
pnpm generate:tokens

# First component
pnpm -F @design-system/react run build

# Commit
git commit -am "feat: tokens generator + CLI"
git push
```

**Temps: 8h**

### JOUR 3
```bash
# Storybook
cd packages/storybook
npx storybook@latest init

# Run
pnpm storybook
```

**Temps: 6-8h**

### JOUR 4
```bash
# Build all
pnpm build

# Test
pnpm test

# Commit
git commit -am "feat: 10 React components + Storybook"
```

**Temps: 8h**

### JOUR 5
```bash
# Local npm publish test
npm login
pnpm publish --recursive

# Document
echo "Docs complete" > README.md

# Push
git commit -am "chore: publish v1.0.0"
git push
```

**Temps: 8h**

---

## 💡 RACCOURCIS IA

Quand tu dis à Claude:

**"Génère les 3 composants suivants en React + Storybook + CSS Modules, utilise les tokens de @design-system/tokens"**

```
- Input: type text, password, email
- Card: avec header/body/footer
- Badge: variant success/warning/danger
```

✅ Économise 60% de tokens vs description longue!
