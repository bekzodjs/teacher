import { mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Client } from 'pg';
import { startLocalPostgres } from './local-postgres.js';

const isRoot = process.getuid?.() === 0;

async function ask(url: string, sql: string) {
  const client = new Client({ connectionString: url });
  await client.connect();
  try {
    return (await client.query<{ answer: string }>(sql)).rows[0]?.answer;
  } finally {
    await client.end();
  }
}

it.runIf(isRoot)('root ostida nima qilish kerakligini aytadi', async () => {
  await expect(startLocalPostgres(tmpdir())).rejects.toThrow('DATABASE_URL');
});

it.skipIf(isRoot)(
  'o‘zi yaratadi va yoqadi, ma’lumot o‘chib-yonganda qoladi',
  { timeout: 120_000 },
  async () => {
    const dir = mkdtempSync(join(tmpdir(), 'bekzod mahalliy-'));
    const first = await startLocalPostgres(dir);
    await ask(first.url, "CREATE TABLE t AS SELECT 'Oʻzbekcha' AS answer");

    // Sayt ochiq paytda ikkinchi dastur o'sha bazaga ulanadi va uni o'chirib qo'ymaydi.
    const second = await startLocalPostgres(dir);
    expect(second.url).toBe(first.url);
    await second.stop();
    expect(await ask(first.url, 'SELECT answer FROM t')).toBe('Oʻzbekcha');

    const stranger = new URL(first.url);
    stranger.password = 'begona';
    await expect(ask(stranger.href, 'SELECT 1')).rejects.toThrow();

    // Kimdir ulanib turganda birinchi dastur ham uni o'chirmaydi.
    const user = new Client({ connectionString: first.url });
    await user.connect();
    await first.stop();
    expect(await ask(first.url, 'SELECT answer FROM t')).toBe('Oʻzbekcha');
    await user.end();

    await first.stop();
    await expect(ask(first.url, 'SELECT 1')).rejects.toThrow();
    const third = await startLocalPostgres(dir);
    expect(await ask(third.url, 'SELECT answer FROM t')).toBe('Oʻzbekcha');
    await third.stop();
    expect(readdirSync(dir).sort()).toEqual([
      'postgres',
      'postgres-parol.txt',
      'postgres.log',
    ]);
    rmSync(dir, { recursive: true });
  },
);
