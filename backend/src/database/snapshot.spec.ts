import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { ConfigService } from '@nestjs/config';
import type { DataSource } from 'typeorm';
import { createTestDatabase } from '../../test/setup/test-database.js';
import { AdminSession } from '../auth/admin-session.entity.js';
import { Message } from '../messages/message.entity.js';
import { connect, openDatabase } from './open-database.js';
import { readOldSqlite } from './old-sqlite.js';
import {
  applySnapshot,
  isEmpty,
  loadSnapshot,
  saveSnapshot,
  takeSnapshot,
} from './snapshot.js';

const test = await createTestDatabase();
const dir = mkdtempSync(join(tmpdir(), 'bekzod-kochirish-'));
const old = join(dir, 'sayt.db');

/** Avvalgi versiya yaratgan SQLite fayli. */
function makeOldFile() {
  const file = new DatabaseSync(old);
  file.exec(`
    CREATE TABLE admin (id integer PRIMARY KEY, login varchar, passwordHash varchar);
    CREATE TABLE messages (id integer PRIMARY KEY AUTOINCREMENT, name varchar, organization varchar, contact varchar, subject varchar, text text, isRead boolean, createdAt datetime DEFAULT (datetime('now')));
    CREATE TABLE content (key varchar PRIMARY KEY, data text, updatedAt datetime);
    INSERT INTO admin VALUES (1, 'bekzod', 'tuz:hash');
    INSERT INTO messages VALUES (7, 'Aziza', '', '@aziza', 'Savol', 'O‘zbekcha "matn"', 1, '2026-12-23 09:00:00');
    INSERT INTO content VALUES ('contact', '{"title":{"uz":"Salom"},"a":[1,null]}', '2026-12-23 10:00:00.123');
  `);
  file.close();
}

describe('ma’lumotlarni ko‘chirish', () => {
  let database: DataSource;

  beforeAll(makeOldFile);
  beforeEach(async () => {
    database = await connect(test.url);
  });
  afterEach(async () => {
    await database.destroy();
    await test.empty();
  });
  afterAll(async () => {
    await test.drop();
    rmSync(dir, { recursive: true });
  });

  it('eski SQLite bazadagi hamma narsa PostgreSQL ga aynan o‘tadi', async () => {
    expect(await isEmpty(database)).toBe(true);
    const snapshot = await readOldSqlite(old);
    await applySnapshot(database, snapshot);
    expect(await isEmpty(database)).toBe(false);
    expect(await takeSnapshot(database)).toEqual(snapshot);
    expect(snapshot.messages[0]).toMatchObject({
      id: 7,
      isRead: true,
      createdAt: new Date('2026-12-23T09:00:00Z'),
    });
    expect(snapshot.content_versions).toEqual([]);
  });

  it('ko‘chgandan keyin yangi xabar o‘z raqamini oladi', async () => {
    await applySnapshot(database, await readOldSqlite(old));
    const { id } = await database.manager.save(Message, {
      name: 'Ali',
      contact: '@ali',
      subject: 'Savol',
      text: 'Salom',
    });
    expect(id).toBe(8);
  });

  it('nusxa faylga yoziladi va o‘sha holat qaytadi, seanslar yopiladi', async () => {
    await applySnapshot(database, await readOldSqlite(old));
    const before = await takeSnapshot(database);
    const file = join(dir, 'nusxa.json.gz');
    await saveSnapshot(file, before);
    await database.manager.clear(Message);
    await database.manager.insert(AdminSession, {
      tokenHash: 'a',
      expiresAt: new Date(),
    });
    await applySnapshot(database, await loadSnapshot(file));
    expect(await takeSnapshot(database)).toEqual(before);
    expect(await database.manager.count(AdminSession)).toBe(0);
  });

  it('fikrlar jadvali bo‘lmagan avvalgi nusxa ham o‘qiladi', async () => {
    const { new_reviews: _, ...before } = await takeSnapshot(database);
    const file = join(dir, 'avvalgi.json.gz');
    writeFileSync(file, gzipSync(JSON.stringify(before)));
    expect(await loadSnapshot(file)).toEqual({ ...before, new_reviews: [] });
  });

  it('nusxa buzuq bo‘lsa, bazadagi ma’lumot joyida qoladi', async () => {
    await applySnapshot(database, await readOldSqlite(old));
    const before = await takeSnapshot(database);
    const broken = { ...before, messages: [{ id: 1, name: null }] };
    await expect(applySnapshot(database, broken)).rejects.toThrow();
    expect(await takeSnapshot(database)).toEqual(before);

    const other = join(dir, 'boshqa.json.gz');
    writeFileSync(other, gzipSync('{"content":[]}'));
    await expect(loadSnapshot(other)).rejects.toThrow('zaxira nusxasi emas');
  });

  it('server faqat bo‘sh bazaga ko‘chiradi, keyin qayta tegmaydi', async () => {
    const open = () =>
      openDatabase(
        new ConfigService({ DATABASE_URL: test.url, DATABASE_FILE: old }),
      );
    // Test muhitidagi bo'sh DATABASE_FILE o'rniga shu fayl olinsin.
    vi.stubEnv('DATABASE_FILE', old);
    const first = await open();
    expect(await first.manager.count(Message)).toBe(1);
    await first.manager.clear(Message);
    await first.destroy();
    const second = await open();
    expect(await second.manager.count(Message)).toBe(0);
    await second.destroy();
    vi.unstubAllEnvs();
  });
});
