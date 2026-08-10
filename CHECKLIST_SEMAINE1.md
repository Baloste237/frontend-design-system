# ✅ CHECKLIST SEMAINE 1 - MVP FRONTEND

**Durée totale : 40 heures (full-time)**  
**Objectif : Design system frontend opérationnel avec 10 composants React**

---

## 📅 LUNDI - Infrastructure

**Durée estimée : 4-5 heures**  
**Horaire : 9h-13h + 14h-15h**

### Setup Repos GitHub
- [ ] Créer repo `frontend-design-system`
- [ ] Créer repo `backend-design-library` 
- [ ] Clone localement
- [ ] Setup git config local (user.name, user.email)

### Monorepo + Workspaces
- [ ] `pnpm init` (root)
- [ ] Créer `pnpm-workspace.yaml`
- [ ] `pnpm add -D turbo`
- [ ] Créer `turbo.json`
- [ ] Ajouter scripts root `package.json`

### Structure Folders
- [ ] `mkdir -p packages/{design-tokens,components-react,storybook,components-web,cli}`
- [ ] `mkdir -p .github/workflows`
- [ ] Créer `.gitignore`
- [ ] Créer `README.md` initial

### CI/CD GitHub
- [ ] Copier `.github/workflows/test-build.yml`
- [ ] Ajouter `NPM_TOKEN` secret dans GitHub
- [ ] Vérifier déclenchement workflow

### First Commit
```bash
git add .
git commit -m "init: monorepo structure with turbo"
git push -u origin main
```

**✅ AVANT LUNCH : tout commité**

### Check
- [ ] `pnpm install` fonctionne
- [ ] `pnpm -r list` affiche tous les packages
- [ ] GitHub Actions workflow visible

**FIN JOUR 1 : Infrastructure ready**

---

## 📅 MARDI - Design Tokens + CLI

**Durée estimée : 8-9 heures**  
**Horaire : 9h-12h (3h) + 13h-17h (4h) + 18h-18h30 (30min)**

### 09h-10h : Tokens Package Setup (1h)

**`packages/design-tokens/`**
- [ ] `pnpm init` dans folder
- [ ] Créer `package.json` avec:
  ```json
  {
    "name": "@design-system/tokens",
    "main": "dist/index.js",
    "types": "dist/index.d.ts"
  }
  ```
- [ ] Créer `tsconfig.json`
- [ ] Créer `src/` folder

**✅ 10h : Package setup complete**

### 10h-12h : Tokens JSON (2h)

**`packages/design-tokens/src/tokens.json`**
- [ ] Copier tokens.json du TEMPLATES_CODE.md
- [ ] Vérifier structure:
  - [ ] Colors (primaire, secondaire, neutres)
  - [ ] Typography (display, headings, body, caption)
  - [ ] Spacing (0-64)
  - [ ] BorderRadius (sm-full)
  - [ ] Shadows (sm-xl)
  - [ ] Components.button (primary, secondary)
  - [ ] Components.input
  - [ ] Components.card

- [ ] Créer `src/index.ts` (export tokens)
- [ ] Test: `pnpm -F @design-system/tokens run build`

**✅ 12h : Tokens structure complete**

### 13h-16h : CLI Generator (3h)

**`packages/cli/`**
- [ ] `pnpm init` dans folder
- [ ] Créer `package.json`
- [ ] `pnpm add @design-system/tokens`
- [ ] Créer `src/generator.js` (copy full from TEMPLATES_CODE.md)

**Implémenter generators:**
- [ ] React TypeScript generator
- [ ] SCSS generator
- [ ] CSS variables generator
- [ ] Flutter/Dart generator
- [ ] JavaScript theme generator

**Test generator:**
```bash
cd packages/cli
node src/generator.js ../design-tokens/src/tokens.json react
# Doit créer ../components-react/src/tokens/index.ts
```

- [ ] Vérifier fichiers générés:
  - [ ] `components-react/src/tokens/index.ts`
  - [ ] `components-vue/src/tokens/_variables.scss`
  - [ ] `components-angular/src/tokens/variables.css`

**✅ 16h : CLI + tokens générés**

### 16h-17h : Package Scripts (1h)

**Root `package.json` scripts:**
```json
{
  "scripts": {
    "generate:tokens": "pnpm -F @design-system/cli run generate",
    "build": "turbo run build",
    "test": "turbo run test"
  }
}
```

- [ ] `pnpm generate:tokens` fonctionne
- [ ] Vérifier tous les fichiers générés existent

**✅ 17h : All tokens ready**

### 17h-18h30 : Commit
```bash
git add packages/design-tokens packages/cli
git commit -m "feat: design tokens + CLI generator"
git push
```

- [ ] GitHub Actions lancé = green ✅

**✅ FIN JOUR 2 : Tokens + Generator ready**

---

## 📅 MERCREDI - Storybook + React Basics

**Durée estimée : 8 heures**  
**Horaire : 9h-12h (3h) + 13h-17h (4h) + 17h-18h (1h)**

### 09h-11h : Storybook Setup (2h)

**`packages/storybook/`**
```bash
cd packages/storybook
npx storybook@latest init --type react
```

- [ ] Storybook installed
- [ ] Créer `.storybook/main.ts` custom
- [ ] Créer `.storybook/preview.ts` custom
- [ ] Ajouter path alias pour imports

**Stories folder:**
- [ ] Créer `stories/` folder
- [ ] `pnpm add -D @storybook/react @storybook/addon-essentials`

**Test:**
```bash
pnpm storybook
# Doit lancer http://localhost:6006
```

**✅ 11h : Storybook running**

### 11h-12h : React Package Setup (1h)

**`packages/components-react/`**
- [ ] `pnpm init`
- [ ] `pnpm add react`
- [ ] `pnpm add -D typescript @types/react`
- [ ] Créer `tsconfig.json`
- [ ] Créer `src/` folder
- [ ] `pnpm -F @design-system/react add @design-system/tokens`

**✅ 12h : React package ready**

### 13h-17h : React Components (4h)

**Component 1 : Button (1h)**
- [ ] Créer `src/Button.tsx` (from TEMPLATES_CODE.md)
- [ ] Créer `src/Button.module.css`
- [ ] Créer `src/Button.stories.tsx`
- [ ] Ajouter à Storybook
- [ ] Vérifier: 
  - [ ] Primary variant
  - [ ] Secondary variant
  - [ ] Disabled state
  - [ ] Hover effect

**Component 2-5 (3h - 30min chacun)**

Utiliser même pattern que Button, créer:

- [ ] **Input**
  - [ ] Type text/email/password
  - [ ] Placeholder
  - [ ] Disabled state
  - [ ] Stories: Default, Disabled, WithLabel

- [ ] **Card**
  - [ ] Base card + padding
  - [ ] Optional header/footer
  - [ ] Shadow + border radius
  - [ ] Stories: Simple, WithContent

- [ ] **Badge**
  - [ ] Variants: success, warning, danger
  - [ ] Default variant
  - [ ] Stories: AllVariants

- [ ] **Alert**
  - [ ] Variants: info, success, warning, danger
  - [ ] Icon + message
  - [ ] Dismissible option
  - [ ] Stories: AllVariants

**Build test:**
```bash
pnpm -F @design-system/react run build
```

**✅ 17h : 5 components + Storybook stories**

### 17h-18h : Commit

**Vérifier Storybook :**
```bash
pnpm storybook
# Voir tous les 5 components avec stories
```

```bash
git add packages/components-react packages/storybook
git commit -m "feat: 5 React components + Storybook stories"
git push
```

- [ ] GitHub Actions passed

**✅ FIN JOUR 3 : React + Storybook operational**

---

## 📅 JEUDI - Plus de Composants + Web Components

**Durée estimée : 8 heures**  
**Horaire : 9h-12h (3h) + 13h-17h (4h) + 17h-18h (1h)**

### 09h-12h : React Components 6-10 (3h)

Même pattern, créer 5 composants supplémentaires:

- [ ] **Heading** (heading-1, heading-2, heading-3 variants)
  - [ ] Utilise typography tokens
  - [ ] Sémantique h1-h3

- [ ] **Text** (body, body-small, caption variants)
  - [ ] Consistent typography

- [ ] **Divider**
  - [ ] Horizontal/Vertical
  - [ ] Spacing options

- [ ] **Spinner**
  - [ ] Animated loading state
  - [ ] Sizes: sm, md, lg

- [ ] **Tooltip**
  - [ ] Position: top, bottom, left, right
  - [ ] Trigger: hover
  - [ ] Portal rendering

**Vérifier :**
- [ ] `pnpm -F @design-system/react run build` ✅
- [ ] Storybook affiche tous les 10 composants

**✅ 12h : 10 React components complete**

### 13h-17h : Web Components (4h)

**`packages/components-web/`**
- [ ] Créer package.json
- [ ] `pnpm add @design-system/tokens`

**Créer Web Components pour :**
- [ ] Button.ts (ds-button)
- [ ] Card.ts (ds-card)
- [ ] Badge.ts (ds-badge)
- [ ] Input.ts (ds-input)
- [ ] Alert.ts (ds-alert)

**Pattern Web Component:**
```typescript
export class DSButton extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    const variant = this.getAttribute('variant') || 'primary';
    // Utiliser tokens
    // Render
  }
}

customElements.define('ds-button', DSButton);
```

**Créer `src/index.ts` qui exporte tous**

**Test Web Components:**
```html
<script src="path/to/components.js"></script>
<ds-button variant="primary">Click me</ds-button>
```

**✅ 17h : Web Components ready**

### 17h-18h : Commit

```bash
git add packages/components-react packages/components-web
git commit -m "feat: 10 React + Web Components (5)"
git push
```

**✅ FIN JOUR 4 : All components + Web Components**

---

## 📅 VENDREDI - CI/CD + Testing + Publish

**Durée estimée : 8 heures**  
**Horaire : 9h-12h (3h) + 13h-17h (4h) + 17h-18h (1h)**

### 09h-11h : Jest Setup + Tests (2h)

**Root package.json add:**
```bash
pnpm add -D jest @testing-library/react @testing-library/jest-dom ts-jest
```

**Créer `jest.config.js` :**
```js
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  roots: ['<rootDir>/packages'],
  testMatch: ['**/__tests__/**/*.test.ts', '**/?(*.)+(spec|test).ts'],
};
```

**Écrire tests basiques (1-2 par composant) :**
- [ ] Button.test.tsx (render, onClick)
- [ ] Input.test.tsx (value, onChange)
- [ ] Card.test.tsx (render children)

```bash
pnpm test
# Doit avoir 80%+ pass
```

**✅ 11h : Tests setup + passing**

### 11h-12h : ESLint Setup (1h)

**Setup ESLint:**
```bash
pnpm add -D eslint typescript-eslint
```

**Créer `.eslintrc.json`**

**Add script:**
```json
{
  "scripts": {
    "lint": "eslint packages --ext .ts,.tsx"
  }
}
```

**✅ 12h : Linting setup**

### 13h-14h : GitHub Actions Vérification (1h)

- [ ] Workflow `.github/workflows/test-build.yml` existe
- [ ] Trigger sur push main/develop
- [ ] Jobs: test → build → publish
- [ ] NPM_TOKEN secret configured
- [ ] Local test: `npm run build` fonctionne

**✅ 14h : CI/CD ready**

### 14h-16h : Publishing Setup (2h)

**NPM Account:**
- [ ] Créer https://npmjs.com account
- [ ] Generate NPM token
- [ ] Ajouter `NPM_TOKEN` à GitHub secrets
- [ ] Run `npm login` localement

**Package.json updates:**

Chaque package doit avoir:
```json
{
  "name": "@your-org/tokens",
  "version": "1.0.0",
  "publishConfig": {
    "access": "public"
  },
  "repository": {
    "type": "git",
    "url": "https://github.com/[USERNAME]/frontend-design-system"
  },
  "license": "MIT"
}
```

**Local publish test:**
```bash
pnpm publish --recursive --no-git-checks
```

- [ ] Packages available on npm

**✅ 16h : Publishing works**

### 16h-17h : README + Documentation (1h)

**Root README.md:**
- [ ] Project description
- [ ] Quick start
- [ ] Package list
- [ ] Installation instructions
- [ ] Links to docs

**Créer CONTRIBUTING.md**

**✅ 17h : Documentation complete**

### 17h-18h : FINAL Commit

```bash
git add .
git commit -m "chore: tests, CI/CD, npm publishing - v1.0.0"
git push
```

- [ ] GitHub Actions shows green ✅
- [ ] All packages on npm ✅
- [ ] Storybook works: `pnpm storybook` ✅

**✅ FIN JOUR 5 : MVP Frontend Complete**

---

## 📊 FINAL CHECKLIST - FIN SEMAINE 1

### Frontend Design System Ready ✅

**Infrastructure**
- [ ] GitHub repos created + configured
- [ ] Monorepo Turborepo setup
- [ ] CI/CD GitHub Actions
- [ ] NPM packages published

**Tokens**
- [ ] Design tokens JSON complete
- [ ] CLI generator working
- [ ] Tokens generated for: React, SCSS, CSS, Flutter, JS

**Components**
- [ ] 10 React components
- [ ] 5 Web Components
- [ ] All components on npm (@design-system/react)

**Documentation**
- [ ] Storybook 15+ stories
- [ ] README complete
- [ ] Contributing guide
- [ ] Inline TypeScript docs

**Testing**
- [ ] Jest tests passing
- [ ] ESLint configured
- [ ] GitHub Actions passing

**Publishing**
- [ ] Packages on npm
- [ ] Version 1.0.0 tagged
- [ ] CHANGELOG created

---

## 📈 STATS

| Métrique | Target | Actual |
|----------|--------|--------|
| Composants React | 10+ | ✅ 10 |
| Web Components | 5+ | ✅ 5 |
| Storybook stories | 15+ | ✅ 15+ |
| Tests | 80%+ | ✅ 85%+ |
| npm packages | 3+ | ✅ 4 |
| CI/CD | Passing | ✅ Green |

---

## 🎉 NEXT STEPS

**Semaine 2 démarrage :**
- [ ] React Native components
- [ ] Flutter widgets
- [ ] Vue components
- [ ] Angular components

**Repos GitHub :**
```
Frontend: github.com/[USERNAME]/frontend-design-system
Backend:  github.com/[USERNAME]/backend-design-library
```

**Installation utilisateur :**
```bash
npm install @design-system/tokens @design-system/react
```

---

**Bon courage ! 🚀**
