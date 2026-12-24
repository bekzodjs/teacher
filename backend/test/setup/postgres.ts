import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { TestProject } from 'vitest/node';
import { startLocalPostgres } from '../../src/database/local-postgres.js';

declare module 'vitest' {
  export interface ProvidedContext {
    postgres: string;
  }
}

/**
 * Testlar uchun vaqtinchalik PostgreSQL. Saytning haqiqiy bazasiga tegilmaydi.
 * TEST_DATABASE_URL yozilsa, o'sha serverda har fayl uchun alohida baza ochiladi.
 */
export default async function setup({ provide }: TestProject) {
  const given = process.env.TEST_DATABASE_URL;
  if (given) return provide('postgres', given);

  const dir = mkdtempSync(join(tmpdir(), 'bekzod-baza-'));
  const local = await startLocalPostgres(dir);
  provide('postgres', local.url);
  return async () => {
    await local.stop();
    rmSync(dir, { recursive: true, force: true, maxRetries: 5 });
  };
}
