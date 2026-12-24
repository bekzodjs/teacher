import { readFile, writeFile } from 'node:fs/promises';
import { promisify } from 'node:util';
import { gunzip, gzip } from 'node:zlib';
import type { DataSource, EntityManager, EntityTarget } from 'typeorm';
import { AdminSession } from '../auth/admin-session.entity.js';
import { Admin } from '../auth/admin.entity.js';
import { ContentVersion } from '../content/content-version.entity.js';
import { ContentSection } from '../content/content.entity.js';
import { Message } from '../messages/message.entity.js';

type Row = Record<string, unknown>;
/** Nusxaga tushadigan jadvallar. Ochiq seanslar tushmaydi: tiklangach qayta kiriladi. */
const TABLES = {
  admin: Admin,
  content: ContentSection,
  content_versions: ContentVersion,
  messages: Message,
} satisfies Record<string, EntityTarget<object>>;
export type TableName = keyof typeof TABLES;
export type Snapshot = Record<TableName, Row[]>;

const NAMES = Object.keys(TABLES) as TableName[];
/** PostgreSQL bitta so'rovda 65 535 tadan ortiq qiymat olmaydi. */
const CHUNK = 500;

/** Hamma jadval bitta paytdagi holatda o'qiladi, o'sha paytda yozilayotgan narsa xalaqit bermaydi. */
export function takeSnapshot(database: DataSource): Promise<Snapshot> {
  return database.transaction('REPEATABLE READ', async (manager) => {
    const snapshot = {} as Snapshot;
    for (const name of NAMES)
      snapshot[name] = (await manager.find(TABLES[name])) as unknown as Row[];
    return snapshot;
  });
}

/** Bazadagi hamma narsani nusxadagisiga almashtiradi. Xato chiqsa, baza avvalgidek qoladi. */
export function applySnapshot(database: DataSource, snapshot: Snapshot) {
  return database.transaction(async (manager) => {
    await manager.clear(AdminSession);
    for (const name of NAMES) {
      const table = TABLES[name] as EntityTarget<Row>;
      const columns = database
        .getMetadata(table)
        .columns.map(({ propertyName }) => propertyName);
      await manager.clear(table);
      for (let from = 0; from < snapshot[name].length; from += CHUNK)
        await manager
          .createQueryBuilder()
          .insert()
          // Ustunlar aytilmasa, TypeORM nusxadagi raqamlar o'rniga yangisini beradi.
          .into(table, columns)
          .values(snapshot[name].slice(from, from + CHUNK))
          .updateEntity(false)
          .execute();
    }
    await continueNumbering(manager, 'messages');
    await continueNumbering(manager, 'content_versions');
  });
}

/** Yangi yozuv nusxadagi eng katta raqamdan keyingisini oladi. */
const continueNumbering = (manager: EntityManager, table: TableName) =>
  manager.query(
    `SELECT setval(pg_get_serial_sequence('${table}', 'id'), COALESCE(MAX(id), 0) + 1, false) FROM ${table}`,
  );

export async function isEmpty(database: DataSource): Promise<boolean> {
  for (const name of NAMES)
    if (await database.manager.exists(TABLES[name])) return false;
  return true;
}

export async function saveSnapshot(path: string, snapshot: Snapshot) {
  await writeFile(path, await promisify(gzip)(JSON.stringify(snapshot)));
}

export async function loadSnapshot(path: string): Promise<Snapshot> {
  const text = await promisify(gunzip)(await readFile(path));
  const snapshot = JSON.parse(text.toString()) as Snapshot;
  if (!NAMES.every((name) => Array.isArray(snapshot[name])))
    throw new Error(`Bu saytning zaxira nusxasi emas: ${path}`);
  return snapshot;
}
