import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: { environment: 'jsdom', globals: false, css: { modules: { classNameStrategy: 'non-scoped' } } },
});
