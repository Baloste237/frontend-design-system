# 🎨 Frontend Design System

Design System Frontend multi-stack avec Design Tokens partagés, composants React avec TypeScript, Web Components natifs, générateur CLI et documentation Storybook.

## 📦 Structure du Monorepo

- **`packages/design-tokens`** (`@design-system/tokens`) - Source canonique des tokens de design en JSON.
- **`packages/cli`** (`@design-system/cli`) - Outil CLI de génération automatique de code à partir des tokens.
- **`packages/components-react`** (`@design-system/react`) - 10 composants React (Button, Input, Card, Badge, Alert, Heading, Text, Divider, Spinner, Tooltip).
- **`packages/components-web`** (`@design-system/web`) - 5 Web Components HTML (ds-button, ds-card, ds-badge, ds-input, ds-alert).
- **`packages/storybook`** (`@design-system/storybook`) - Environnement Storybook interactif.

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
