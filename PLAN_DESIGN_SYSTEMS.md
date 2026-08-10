# 📋 Plan de Travail - Design Systems Frontend & Backend

**Durée totale :** 4 semaines (MVP en 1 semaine + extensions)  
**Full-time :** 40h/semaine  
**Repos :** 2 (frontend-design-system, backend-design-system)

---

## ⚡ SEMAINE 1 - FONDATIONS (MVP FRONTEND)

### 📅 Jour 1 (Lundi) - Setup Infrastructure

**Objectifs :**
- [ ] Créer 2 repos GitHub
- [ ] Setup Turborepo + Pnpm
- [ ] Structure monorepo frontend
- [ ] Configuration Git

**Tâches :**

```bash
# 1. Frontend repo setup (3h)
mkdir frontend-design-system
cd frontend-design-system
git init
git remote add origin https://github.com/[USERNAME]/frontend-design-system

# 2. Setup Pnpm + Turborepo
npm install -g pnpm
pnpm init
pnpm add -D turbo

# 3. Créer structure packages
mkdir -p packages/{design-tokens,components-react,storybook,cli}

# 4. Backend repo setup (2h)
mkdir backend-design-library
cd backend-design-library
git init
git remote add origin https://github.com/[USERNAME]/backend-design-library

# 5. Créer structure backend
mkdir -p packages/{shared-core,spring-boot,nestjs-commons}
```

**Livrables :**
- ✅ 2 repos GitHub créés
- ✅ Monorepo structure
- ✅ Root package.json
- ✅ .gitignore + .github folder

**Fichiers à créer :**
```
frontend-design-system/
├── package.json
├── pnpm-workspace.yaml
├── turbo.json
├── .gitignore
├── .github/
│   └── workflows/
├── packages/
│   ├── design-tokens/
│   ├── components-react/
│   ├── storybook/
│   └── cli/
└── README.md
```

---

### 📅 Jour 2 (Mardi) - Design Tokens + CLI

**Objectifs :**
- [ ] Créer tokens.json complet
- [ ] Développer CLI generator
- [ ] Générer code React automatique
- [ ] Setup TypeScript

**Tâches (8h) :**

**1. Design Tokens (2h)**

Créer `packages/design-tokens/src/tokens.json` :

```json
{
  "metadata": {
    "name": "Design System",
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
    "neutral-900": "#121212"
  },
  
  "typography": {
    "display": {
      "fontSize": 32,
      "fontWeight": 700,
      "lineHeight": 1.2,
      "fontFamily": "Inter"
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
        "bg": "{colors.primary}",
        "color": "#FFFFFF",
        "padding": "12px 24px",
        "borderRadius": "{borderRadius.md}",
        "fontSize": "{typography.body.fontSize}",
        "fontWeight": "{typography.body.fontWeight}",
        "shadow": "{shadows.sm}"
      },
      "secondary": {
        "bg": "{colors.secondary}",
        "color": "#FFFFFF",
        "padding": "12px 24px",
        "borderRadius": "{borderRadius.md}",
        "fontSize": "{typography.body.fontSize}",
        "fontWeight": "{typography.body.fontWeight}",
        "shadow": "{shadows.sm}"
      }
    },
    "input": {
      "default": {
        "padding": "12px 16px",
        "borderRadius": "{borderRadius.md}",
        "fontSize": "{typography.body.fontSize}",
        "border": "1px solid {colors.neutral-200}",
        "bg": "#FFFFFF"
      }
    },
    "card": {
      "default": {
        "padding": "24px",
        "borderRadius": "{borderRadius.lg}",
        "bg": "#FFFFFF",
        "shadow": "{shadows.md}"
      }
    }
  }
}
```

**2. CLI Generator (3h)**

Créer `packages/cli/src/generator.js` :

```javascript
// packages/cli/src/generator.js
const fs = require('fs');
const path = require('path');

class TokensGenerator {
  constructor(tokensPath) {
    this.tokens = JSON.parse(fs.readFileSync(tokensPath, 'utf8'));
    this.resolvedTokens = this.resolveReferences(this.tokens);
  }

  // Résoudre les références {colors.primary} etc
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
      if (!current) return tokenPath; // Fallback
    }
    return current;
  }

  // Générer React/TypeScript
  generateReact(outputPath) {
    const reactCode = `
// Auto-generated. Do not edit.
export const tokens = ${JSON.stringify(this.resolvedTokens, null, 2)};

export const colors = tokens.colors;
export const typography = tokens.typography;
export const spacing = tokens.spacing;
export const borderRadius = tokens.borderRadius;
export const shadows = tokens.shadows;
export const components = tokens.components;
`;
    fs.mkdirSync(outputPath, { recursive: true });
    fs.writeFileSync(path.join(outputPath, 'index.ts'), reactCode);
  }

  // Générer SCSS
  generateScss(outputPath) {
    let scssCode = '// Auto-generated. Do not edit.\n\n';
    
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
  }

  // Générer CSS custom properties
  generateCss(outputPath) {
    let cssCode = ':root {\n';
    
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
  }

  // Générer Flutter/Dart
  generateFlutter(outputPath) {
    let dartCode = `
// Auto-generated. Do not edit.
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
  }

  toCamelCase(str) {
    return str.replace(/-([a-z])/g, (g) => g[1].toUpperCase());
  }

  toSnakeCase(str) {
    return str.replace(/-/g, '_');
  }
}

// CLI
const args = process.argv.slice(2);
const tokensPath = args[0] || './tokens.json';
const outputFormat = args[1] || 'all';

const generator = new TokensGenerator(tokensPath);

if (outputFormat === 'all' || outputFormat === 'react') {
  generator.generateReact('../components-react/src/tokens');
}
if (outputFormat === 'all' || outputFormat === 'scss') {
  generator.generateScss('../components-vue/src/tokens');
}
if (outputFormat === 'all' || outputFormat === 'css') {
  generator.generateCss('../components-angular/src/tokens');
}
if (outputFormat === 'all' || outputFormat === 'flutter') {
  generator.generateFlutter('../../backend-design-library/flutter/lib/tokens');
}

console.log('✅ Tokens generated successfully');
```

**3. Package.json CLI (1h)**

```json
{
  "name": "@design-system/cli",
  "version": "1.0.0",
  "scripts": {
    "generate": "node src/generator.js ../design-tokens/src/tokens.json",
    "generate:react": "node src/generator.js ../design-tokens/src/tokens.json react",
    "generate:all": "node src/generator.js ../design-tokens/src/tokens.json all"
  }
}
```

**Livrables :**
- ✅ tokens.json complet
- ✅ CLI generator fonctionnel
- ✅ Code React auto-généré
- ✅ Code SCSS auto-généré

---

### 📅 Jour 3 (Mercredi) - Storybook + Premiers composants

**Objectifs :**
- [ ] Setup Storybook 7+
- [ ] Créer 5 composants React de base
- [ ] Stories Storybook pour chaque
- [ ] TypeScript complet

**Tâches (8h) :**

**1. Storybook Setup (2h)**

```bash
cd packages/storybook
npx storybook@latest init --type react
```

**Créer `.storybook/main.ts` :**

```typescript
export default {
  stories: ['../stories/**/*.stories.tsx'],
  addons: [
    '@storybook/addon-links',
    '@storybook/addon-essentials',
    '@storybook/addon-interactions',
  ],
  framework: {
    name: '@storybook/react-webpack5',
    options: {},
  },
};
```

**2. Composants React (6h)**

**Button.tsx** (packages/components-react/src/Button.tsx)
```typescript
import React from 'react';
import { tokens } from '@design-system/tokens';
import styles from './Button.module.css';

interface ButtonProps {
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  children,
  onClick,
  disabled = false,
}) => {
  const buttonTokens = tokens.components.button[variant];

  return (
    <button
      className={`${styles.button} ${styles[variant]}`}
      style={{
        backgroundColor: buttonTokens.bg,
        color: buttonTokens.color,
        padding: buttonTokens.padding,
        borderRadius: `${buttonTokens.borderRadius}px`,
        fontSize: `${buttonTokens.fontSize}px`,
        fontWeight: buttonTokens.fontWeight,
        boxShadow: buttonTokens.shadow,
      }}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};
```

**Button.stories.tsx**
```typescript
import { StoryObj } from '@storybook/react';
import { Button } from './Button';

export default {
  component: Button,
  tags: ['autodocs'],
};

export const Primary: StoryObj<typeof Button> = {
  args: {
    variant: 'primary',
    children: 'Primary Button',
  },
};

export const Secondary: StoryObj<typeof Button> = {
  args: {
    variant: 'secondary',
    children: 'Secondary Button',
  },
};

export const Disabled: StoryObj<typeof Button> = {
  args: {
    variant: 'primary',
    children: 'Disabled Button',
    disabled: true,
  },
};
```

**Autres composants (similar structure) :**
- [ ] Card
- [ ] Input
- [ ] Badge
- [ ] Alert

**Livrables :**
- ✅ Storybook configuré
- ✅ 5 composants React + Stories
- ✅ TypeScript 100%
- ✅ Storybook running locally

---

### 📅 Jour 4 (Jeudi) - Composants + Web Components

**Objectifs :**
- [ ] 5 composants React supplémentaires
- [ ] Web Components versions
- [ ] Tests basiques

**Tâches (8h) :**

**Créer composants :**
- [ ] Heading
- [ ] Text
- [ ] Divider
- [ ] Spinner
- [ ] Tooltip

**Web Components (2h)**

```typescript
// packages/components-web/src/Button.ts
import { tokens } from '@design-system/tokens';

export class DSButton extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    const variant = this.getAttribute('variant') || 'primary';
    const buttonTokens = tokens.components.button[variant];

    const button = document.createElement('button');
    button.textContent = this.textContent;
    button.style.cssText = `
      background-color: ${buttonTokens.bg};
      color: ${buttonTokens.color};
      padding: ${buttonTokens.padding};
      border-radius: ${buttonTokens.borderRadius}px;
      font-size: ${buttonTokens.fontSize}px;
      border: none;
      cursor: pointer;
    `;

    this.shadowRoot?.appendChild(button);
  }
}

customElements.define('ds-button', DSButton);
```

**Livrables :**
- ✅ 10 composants React totaux
- ✅ Web Components équivalents
- ✅ Tests unitaires (Jest basique)
- ✅ Storybook à jour

---

### 📅 Jour 5 (Vendredi) - CI/CD + Publish

**Objectifs :**
- [ ] GitHub Actions CI/CD
- [ ] Publishing npm
- [ ] Documentation README

**Tâches (8h) :**

**1. GitHub Actions (3h)**

`.github/workflows/test-build.yml` :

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
    steps:
      - uses: actions/checkout@v3
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'pnpm'
      
      - run: pnpm install
      - run: pnpm run lint
      - run: pnpm run test
      - run: pnpm run build

  publish:
    runs-on: ubuntu-latest
    needs: test
    if: github.ref == 'refs/heads/main' && github.event_name == 'push'
    steps:
      - uses: actions/checkout@v3
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'pnpm'
          registry-url: 'https://registry.npmjs.org'
      
      - run: pnpm install
      - run: pnpm run build
      - run: pnpm publish --recursive
        env:
          NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}
```

**2. Publish npm (2h)**

```bash
# pnpm-workspace.yaml
packages:
  - 'packages/*'
```

**Root package.json :**
```json
{
  "name": "frontend-design-system",
  "version": "1.0.0",
  "workspaces": ["packages/*"],
  "scripts": {
    "build": "turbo run build",
    "test": "turbo run test",
    "lint": "turbo run lint",
    "generate": "pnpm -F @design-system/cli run generate"
  }
}
```

**3. Documentation (2h)**

README.md complet + contributing guide

**Livrables :**
- ✅ CI/CD fonctionnel
- ✅ Packages publiés sur npm
- ✅ Documentation complète
- ✅ Repo prêt pour contribution

---

## 🎯 FIN SEMAINE 1

**MVP Frontend complété :**
- ✅ Design tokens générateur CLI
- ✅ 10 composants React
- ✅ Web Components
- ✅ Storybook documenté
- ✅ CI/CD GitHub Actions
- ✅ Publié npm
- ✅ 2 repos GitHub configurés

**Temps total :** ~40h

---

## 📦 SEMAINE 2 - EXTENSION FRONTEND

### Jour 6-8 (Lun-Mer) - Autres stacks

**React Native (8h):**
- [ ] Setup React Native CLI
- [ ] 5 composants RN (Button, Card, Input, etc)
- [ ] Utiliser tokens générés

**Flutter (10h):**
- [ ] Setup Flutter project
- [ ] 5 composants Flutter
- [ ] Tokens Dart générés

**Vue composants (6h):**
- [ ] 5 composants Vue 3
- [ ] Composition API
- [ ] Storybook Vue support

### Jour 9-10 (Jeu-Ven) - Angular + Ionic

**Angular (8h):**
- [ ] 5 composants Angular
- [ ] Components library format
- [ ] Storybook Angular

**Ionic (6h):**
- [ ] Ionic starter
- [ ] 3-4 composants Ionic
- [ ] Hybride web+mobile

**Livrables semaine 2 :**
- ✅ Tous les stacks frontend couverts
- ✅ Storybook multi-framework
- ✅ Tests complets

---

## 🔧 SEMAINE 3-4 - BACKEND DESIGN LIBRARY

### Jour 11-12 (Lun-Mar) - Backend structure

**Backend Setup (8h):**

```
backend-design-library/
├── packages/
│   ├── shared-core/           # Core partagé (Interfaces, Utils)
│   ├── spring-boot-lib/       # Spring Boot specifics
│   └── nestjs-commons/        # NestJS specifics
├── .github/workflows/
└── README.md
```

### Jour 13-16 (Mer-Ven+week) - Implémentations

**Shared Core (Java/Kotlin):**
- [ ] Response standardisée
- [ ] Error handling
- [ ] Validators
- [ ] Mappers
- [ ] Constants

**Spring Boot Library:**
- [ ] BaseController
- [ ] BaseService
- [ ] Interceptors
- [ ] Exception handlers
- [ ] Annotations custom

**NestJS Commons:**
- [ ] Response interceptor
- [ ] Exception filter
- [ ] Guards partagés
- [ ] Decorators
- [ ] Middleware

**Livrables semaine 3-4 :**
- ✅ Backend lib Maven + NPM publiée
- ✅ Documentations

---

## 📊 TIMELINE GLOBALE

```
Semaine 1 (40h)  : Frontend MVP ✅
├─ Lun   : Infrastructure
├─ Mar   : Tokens + CLI
├─ Mer   : Storybook + React basics
├─ Jeu   : React + Web Components
└─ Ven   : CI/CD + Publish

Semaine 2 (40h)  : Autres stacks frontend
├─ Lun-Mer: React Native + Flutter
└─ Jeu-Ven: Angular + Ionic

Semaine 3 (40h)  : Backend design library
├─ Lun-Mar: Setup + structure
├─ Mer    : Shared core
├─ Jeu    : Spring Boot lib
└─ Ven    : NestJS lib

Semaine 4 (40h)  : Finition + Tests
├─ Lun-Mar: Tests complets
├─ Mer    : Documentation
├─ Jeu    : CI/CD backend
└─ Ven    : Launch + guides
```

**Total : 160 heures = 4 semaines full-time**

---

## 🚀 PRIORITÉS SEMAINE 1

**MUST-HAVE:**
1. ✅ Tokens + CLI generator
2. ✅ Storybook React
3. ✅ 10 composants React
4. ✅ GitHub Actions

**NICE-TO-HAVE:**
1. Web Components (si temps)
2. Tests (basiques)

**À REMETTRE SEMAINE 2:**
1. React Native
2. Flutter
3. Other stacks

---

## 💡 OPTIMISATIONS IA

**Pour économiser tokens + temps :**

1. **Réutilise le prompt tokens/composants :**
```
"Utilise les tokens de @design-system/tokens
et génère ces 3 composants React:
- Button
- Input  
- Card

Format: TypeScript + Storybook"
```

2. **Génère CLI une fois, utilise partout :**
```
"Améliore le generator.js pour aussi générer React Native et Flutter"
```

3. **Un template Storybook pour tous :**
```
"Crée un template de stories réutilisable"
```

---

## 📋 CHECKLIST JOUR 1

- [ ] 2 repos créés + clonés
- [ ] Turborepo configuré
- [ ] pnpm workspaces
- [ ] .github/workflows folder
- [ ] README initial
- [ ] First commit

**Estimation 4h**

---

## 🎯 MÉTRIQUES DE SUCCÈS

| Semaine | Métrique | Target |
|---------|----------|--------|
| 1 | Composants React | 10+ |
| 1 | Tokens générés | 100% |
| 1 | Storybook stories | 15+ |
| 2 | Stacks couverts | 6+ |
| 3 | Backend libraries | 2+ |
| 4 | Tests coverage | 80%+ |

---

## 🔗 REPOS GITHUB

Frontend:
```
https://github.com/[USERNAME]/frontend-design-system
```

Backend:
```
https://github.com/[USERNAME]/backend-design-library
```

---

## 📞 SUPPORT

Questions par jour ?
- **Jour 1 :** Infrastructure help
- **Jour 2 :** CLI generation issues
- **Jour 3 :** Storybook config
- **Jour 4 :** Component patterns
- **Jour 5 :** GitHub Actions CI/CD
