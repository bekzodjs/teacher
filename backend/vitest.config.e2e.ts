import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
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
    include: ['**/*.e2e-spec.ts'],
  },
});
