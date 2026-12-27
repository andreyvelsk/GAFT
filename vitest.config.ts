import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: [
      'scripts/reddit-pipeline/**/tests/**/*.spec.ts',
      'scripts/github-pipeline/**/tests/**/*.spec.ts',
    ],
  },
});
