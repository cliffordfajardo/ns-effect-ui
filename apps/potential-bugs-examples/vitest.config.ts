import { resolve } from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: {
      '@nativescript/core': resolve(import.meta.dirname, '_mocks/ns-core.ts'),
      '@triniwiz/nativescript-masonkit': resolve(import.meta.dirname, '_mocks/masonkit.ts'),
    },
  },
  test: {
    include: ['apps/potential-bugs-examples/**/*.test.ts'],
  },
});
