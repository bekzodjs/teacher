import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Resolves the path aliases declared in tsconfig.json, including the ones
  // added by `nest g library`. Requires Vite 8, which ships this option.
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    root: './',
    include: ['src/**/*.spec.ts'],
    coverage: {
      include: ['src/**/*.ts'],
      // Bularni test/ dagi e2e testlar ishga tushiradi.
      exclude: [
        'src/main.ts',
        'src/configure-app.ts',
        'src/auth/set-admin.ts',
        'src/**/*.module.ts',
      ],
    },
  },
});
