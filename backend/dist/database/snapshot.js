import { readFile, writeFile } from 'node:fs/promises';
import { promisify } from 'node:util';
import { gunzip, gzip } from 'node:zlib';
import { AdminSession } from '../auth/admin-session.entity.js';
import { Admin } from '../auth/admin.entity.js';
import { ContentVersion } from '../content/content-version.entity.js';
import { ContentSection } from '../content/content.entity.js';
import { Message } from '../messages/message.entity.js';
const TABLES = {
    admin: Admin,
    content: ContentSection,
    content_versions: ContentVersion,
    messages: Message,
};
const NAMES = Object.keys(TABLES);
const CHUNK = 50;
export function takeSnapshot(database) {
    return database.transaction('REPEATABLE READ', async (manager) => {
        const snapshot = {};
        for (const name of NAMES)
            snapshot[name] = (await manager.find(TABLES[name]));
        return snapshot;
    });
}
export function applySnapshot(database, snapshot) {
    return database.transaction(async (manager) => {
        await deleteAll(manager, AdminSession);
        for (const name of NAMES) {
            const table = TABLES[name];
            const columns = database
                .getMetadata(table)
                .columns.map(({ propertyName }) => propertyName);
            await deleteAll(manager, table);
            for (let from = 0; from < snapshot[name].length; from += CHUNK)
                await manager
                    .createQueryBuilder()
                    .insert()
                    .into(table, columns)
                    .values(snapshot[name].slice(from, from + CHUNK))
                    .updateEntity(false)
                    .execute();
        }
        await continueNumbering(manager, 'messages');
        await continueNumbering(manager, 'content_versions');
    });
}
const deleteAll = (manager, table) => manager.createQueryBuilder().delete().from(table).execute();
async function continueNumbering(manager, table) {
    if (manager.connection.options.type !== 'postgres')
        return;
    await manager.query(`SELECT setval(pg_get_serial_sequence('${table}', 'id'), COALESCE(MAX(id), 0) + 1, false) FROM ${table}`);
}
export async function isEmpty(database) {
    for (const name of NAMES)
        if (await database.manager.exists(TABLES[name]))
            return false;
    return true;
}
export async function saveSnapshot(path, snapshot) {
    await writeFile(path, await promisify(gzip)(JSON.stringify(snapshot)));
}
export async function loadSnapshot(path) {
    const text = await promisify(gunzip)(await readFile(path));
    const snapshot = JSON.parse(text.toString());
    if (!NAMES.every((name) => Array.isArray(snapshot[name])))
        throw new Error(`Bu saytning zaxira nusxasi emas: ${path}`);
    return snapshot;
}
//# sourceMappingURL=snapshot.js.map