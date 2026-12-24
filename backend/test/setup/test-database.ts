import { randomBytes } from 'node:crypto';
import { Client } from 'pg';
import { inject } from 'vitest';

async function query(url: string, sql: string) {
  const client = new Client({ connectionString: url });
  await client.connect();
  try {
    await client.query(sql);
  } finally {
    await client.end();
  }
}

/** Shu test fayli uchun yangi, bo'sh baza. */
export async function createTestDatabase() {
  const name = `sinov_${randomBytes(6).toString('hex')}`;
  await query(inject('postgres'), `CREATE DATABASE ${name}`);
  const url = new URL(inject('postgres'));
  url.pathname = `/${name}`;
  return {
    url: url.href,
    /** Hamma jadvalni o'chiradi: keyingi test bo'sh bazadan boshlanadi. */
    empty: () =>
      query(url.href, 'DROP SCHEMA public CASCADE; CREATE SCHEMA public'),
    drop: () => query(inject('postgres'), `DROP DATABASE ${name} WITH (FORCE)`),
  };
}
