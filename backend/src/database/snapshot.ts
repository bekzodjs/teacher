import { readFile, writeFile } from 'node:fs/promises';
import { promisify } from 'node:util';
import { gunzip, gzip } from 'node:zlib';
import type { DataSource, EntityManager, EntityTarget } from 'typeorm';
import { AdminSession } from '../auth/admin-session.entity.js';
import { Admin } from '../auth/admin.entity.js';
import { ContentVersion } from '../content/content-version.entity.js';
import { ContentSection } from '../content/content.entity.js';
import { Message } from '../messages/message.entity.js';
import { NewReview } from '../reviews/new-review.entity.js';

type Row = Record<string, unknown>;
/** Nusxaga tushadigan jadvallar. Ochiq seanslar tushmaydi: tiklangach qayta kiriladi. */
const TABLES = {
  admin: Admin,
  content: ContentSection,
  content_versions: ContentVersion,
  messages: Message,
  new_reviews: NewReview,
} satisfies Record<string, EntityTarget<object>>;
export type TableName = keyof typeof TABLES;
export type Snapshot = Record<TableName, Row[]>;

const NAMES = Object.keys(TABLES) as TableName[];
/** Bitta so'rovga shuncha qator: MySQL juda katta so'rovni qabul qilmaydi. */
const CHUNK = 50;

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
    await deleteAll(manager, AdminSession);
    for (const name of NAMES) {
      const table = TABLES[name] as EntityTarget<Row>;
      const columns = database
        .getMetadata(table)
        .columns.map(({ propertyName }) => propertyName);
      await deleteAll(manager, table);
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
    await continueNumbering(manager, 'new_reviews');
  });
}

/** clear() emas: MySQL da u tranzaksiyani yopib qo'yadi, xato chiqsa ma'lumot qaytmay qoladi. */
const deleteAll = (manager: EntityManager, table: EntityTarget<object>) =>
  manager.createQueryBuilder().delete().from(table).execute();

/** Yangi yozuv nusxadagi eng katta raqamdan keyingisini oladi. MySQL buni o'zi qiladi. */
async function continueNumbering(manager: EntityManager, table: TableName) {
  if (manager.connection.options.type !== 'postgres') return;
  await manager.query(
    `SELECT setval(pg_get_serial_sequence('${table}', 'id'), COALESCE(MAX(id), 0) + 1, false) FROM ${table}`,
  );
}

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
  // Fikrlar jadvali paydo bo'lishidan oldingi nusxada u yo'q.
  const snapshot = {
    new_reviews: [],
    ...(JSON.parse(text.toString()) as Omit<Snapshot, 'new_reviews'>),
  } as Snapshot;
  if (!NAMES.every((name) => Array.isArray(snapshot[name])))
    throw new Error(`Bu saytning zaxira nusxasi emas: ${path}`);
  return snapshot;
}
