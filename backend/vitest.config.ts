import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Resolves the path aliases declared in tsconfig.json, including the ones
  // added by `nest g library`. Requires Vite 8, which ships this option.
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    root: './',
    globalSetup: './test/setup/postgres.ts',
    // Testlar saytning eski bazasini ko'chirib olmasin.
    env: {
      DATABASE_FILE: '',
      IMAGE_CACHE_DIR: join(tmpdir(), 'bekzod-rasm-kesh'),
    },
    include: ['src/**/*.spec.ts'],
    coverage: {
      include: ['src/**/*.ts'],
      // Bularni test/ dagi e2e testlar ishga tushiradi.
      exclude: [
        'src/main.ts',
        'src/configure-app.ts',
        'src/auth/set-admin.ts',
        'src/**/*.module.ts',
        'src/database/restore-backup.ts',
      ],
    },
  },
});
