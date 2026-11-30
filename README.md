# 🎨 Frontend Design System

Design System Frontend multi-stack avec Design Tokens partagés, composants React avec TypeScript, Web Components natifs, générateur CLI et documentation Storybook.

## 📦 Structure du Monorepo

- **`packages/design-tokens`** (`@loicst237/tokens`) - Source canonique des tokens de design en JSON.
- **`packages/cli`** (`@loicst237/cli`) - Outil CLI de génération automatique de code à partir des tokens.
- **`packages/components-react`** (`@loicst237/react`) - 10 composants React (Button, Input, Card, Badge, Alert, Heading, Text, Divider, Spinner, Tooltip).
- **`packages/components-web`** (`@loicst237/web`) - 5 Web Components HTML (ds-button, ds-card, ds-badge, ds-input, ds-alert).
- **`packages/storybook`** (`@loicst237/storybook`) - Environnement Storybook interactif.

## 🚀 Prise en main

```bash
# Installation des dépendances
pnpm install

# Génération des tokens
pnpm generate:tokens

# Build de tous les paquets
pnpm build

# Lancer Storybook
pnpm storybook
```

## Publication et compatibilité

- Paquets publiés sur npmjs.com sous le scope `@loicst237`, versionnés indépendamment avec [Changesets](https://github.com/changesets/changesets) (`pnpm changeset`).
- Compatibilité : React 18 et 19 (dépendance parente) ; Node 20 ou plus pour utiliser les paquets, Node 22.13 ou plus pour développer ce dépôt (exigence de pnpm 11).
- Contenu publié contrôlé par `pnpm check:pack` (aucun secret, fichier d'environnement ou test).

## Licence

[MIT](./LICENSE)
