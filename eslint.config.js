import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['**/dist/**', '**/node_modules/**', 'packages/storybook/**', 'packages/components-react/src/tokens/**'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    // Le CLI est écrit en CommonJS pour Node
    files: ['packages/cli/**/*.js'],
    languageOptions: { sourceType: 'commonjs', globals: globals.node },
    rules: { '@typescript-eslint/no-require-imports': 'off' },
  },
);
