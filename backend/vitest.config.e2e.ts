import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    root: './',
    globalSetup: './test/setup/postgres.ts',
    // Testlar saytning eski bazasini ko'chirib olmasin.
    env: { DATABASE_FILE: '' },
    include: ['**/*.e2e-spec.ts'],
  },
});
