import type { Snapshot } from './snapshot.js';

type Row = Record<string, unknown>;

/** "2026-12-23 09:00:00.123": SQLite vaqtni UTC da, mintaqasini yozmasdan saqlagan. */
const toDate = (value: unknown) =>
  new Date(`${String(value).replace(' ', 'T')}Z`);
const toJson = (value: unknown) => JSON.parse(String(value)) as unknown;

/**
 * Sayt PostgreSQL ga o'tishidan oldingi baza yoki uning zaxira nusxasi (sayt.db).
 * Fayl faqat o'qiladi. Eski versiyalarda ba'zi jadvallar yo'q edi, ular bo'sh hisoblanadi.
 */
export async function readOldSqlite(path: string): Promise<Snapshot> {
  const { DatabaseSync } = await import('node:sqlite');
  const file = new DatabaseSync(path, { readOnly: true });
  try {
    const tables = file
      .prepare("SELECT name FROM sqlite_master WHERE type = 'table'")
      .all()
      .map(({ name }) => name);
    const read = (table: string, convert: (row: Row) => Row) =>
      tables.includes(table)
        ? file.prepare(`SELECT * FROM "${table}"`).all().map(convert)
        : [];
    return {
      admin: read('admin', (row) => ({ ...row })),
      content: read('content', (row) => ({
        ...row,
        data: toJson(row.data),
        updatedAt: toDate(row.updatedAt),
      })),
      content_versions: read('content_versions', (row) => ({
        ...row,
        data: toJson(row.data),
        replacedAt: toDate(row.replacedAt),
      })),
      messages: read('messages', (row) => ({
        ...row,
        isRead: Boolean(row.isRead),
        createdAt: toDate(row.createdAt),
      })),
      new_reviews: [],
    };
  } finally {
    file.close();
  }
}
