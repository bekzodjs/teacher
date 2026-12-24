import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { Logger } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { AdminSession } from '../auth/admin-session.entity.js';
import { Admin } from '../auth/admin.entity.js';
import { ContentVersion } from '../content/content-version.entity.js';
import { ContentSection } from '../content/content.entity.js';
import { Message } from '../messages/message.entity.js';
import { backendDir } from '../paths.js';
import { startLocalPostgres } from './local-postgres.js';
import { isMysql, mysqlOptions, useUtc } from './mysql.js';
import { readOldSqlite } from './old-sqlite.js';
import { applySnapshot, isEmpty } from './snapshot.js';
const ENTITIES = [Admin, AdminSession, Message, ContentSection, ContentVersion];
export const connect = async (url) => {
    const database = new DataSource({
        ...(isMysql(url)
            ? mysqlOptions(url)
            : {
                type: 'postgres',
                url,
                extra: { connectionTimeoutMillis: 5000 },
            }),
        entities: ENTITIES,
        synchronize: true,
    });
    return useUtc(await database.initialize());
};
export function withPassword(url, password) {
    if (!url || !password)
        return url;
    const full = new URL(url);
    full.password = encodeURIComponent(password);
    return full.href;
}
export async function openDatabase(config) {
    const url = withPassword(config.get('DATABASE_URL'), config.get('DATABASE_PASSWORD'));
    if (url)
        return withOldData(await connect(url), config);
    const local = await startLocalPostgres(resolve(backendDir, 'data'));
    try {
        const database = await withOldData(await connect(local.url), config);
        const destroy = database.destroy.bind(database);
        database.destroy = async () => {
            await destroy();
            await local.stop();
        };
        return database;
    }
    catch (error) {
        await local.stop();
        throw error;
    }
}
async function withOldData(database, config) {
    const setting = config.get('DATABASE_FILE', 'data/sayt.db');
    const file = resolve(backendDir, setting);
    if (!setting || !existsSync(file) || !(await isEmpty(database)))
        return database;
    const old = await readOldSqlite(file);
    await applySnapshot(database, old);
    new Logger('Baza').log(`Eski ma'lumotlar yangi bazaga ko'chirildi: ${old.content.length} ta bo'lim, ${old.messages.length} ta xabar`);
    return database;
}
//# sourceMappingURL=open-database.js.map