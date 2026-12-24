const toDate = (value) => new Date(`${String(value).replace(' ', 'T')}Z`);
const toJson = (value) => JSON.parse(String(value));
export async function readOldSqlite(path) {
    const { DatabaseSync } = await import('node:sqlite');
    const file = new DatabaseSync(path, { readOnly: true });
    try {
        const tables = file
            .prepare("SELECT name FROM sqlite_master WHERE type = 'table'")
            .all()
            .map(({ name }) => name);
        const read = (table, convert) => tables.includes(table)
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
        };
    }
    finally {
        file.close();
    }
}
//# sourceMappingURL=old-sqlite.js.map