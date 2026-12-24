import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { Logger } from '@nestjs/common';
import type { ConfigService } from '@nestjs/config';
import { DataSource } from 'typeorm';
import { AdminSession } from '../auth/admin-session.entity.js';
import { Admin } from '../auth/admin.entity.js';
import { ContentVersion } from '../content/content-version.entity.js';
import { ContentSection } from '../content/content.entity.js';
import { Message } from '../messages/message.entity.js';
import { backendDir } from '../paths.js';
import { NewReview } from '../reviews/new-review.entity.js';
import { startLocalPostgres } from './local-postgres.js';
import { isMysql, mysqlOptions, useUtc } from './mysql.js';
import { readOldSqlite } from './old-sqlite.js';
import { applySnapshot, isEmpty } from './snapshot.js';

const ENTITIES = [
  Admin,
  AdminSession,
  Message,
  NewReview,
  ContentSection,
  ContentVersion,
];

export const connect = async (url: string) => {
  const database = new DataSource({
    ...(isMysql(url)
      ? mysqlOptions(url)
      : {
          type: 'postgres',
          url,
          // Baza javob bermasa, mehmon uzoq kutib qolmasin.
          extra: { connectionTimeoutMillis: 5000 },
        }),
    entities: ENTITIES,
    // Jadvallarni entity fayllariga qarab o'zi yaratadi. Loyiha kattalashsa, migratsiyaga o'ting.
    synchronize: true,
  });
  return useUtc(await database.initialize());
};

/** Parol alohida yozilsa (hosting panelidagi maxfiy maydon), manzilga qo'shiladi: istalgan belgi to'g'ri keladi. */
export function withPassword(url?: string, password?: string) {
  if (!url || !password) return url;
  const full = new URL(url);
  full.password = encodeURIComponent(password);
  return full.href;
}

/** DATABASE_URL dagi bazaga ulanadi. U yozilmagan bo'lsa, shu kompyuterdagi o'z bazasini yoqadi. */
export async function openDatabase(config: ConfigService): Promise<DataSource> {
  const url = withPassword(
    config.get<string>('DATABASE_URL'),
    config.get<string>('DATABASE_PASSWORD'),
  );
  if (url) return withOldData(await connect(url), config);

  const local = await startLocalPostgres(resolve(backendDir, 'data'));
  try {
    const database = await withOldData(await connect(local.url), config);
    const destroy = database.destroy.bind(database);
    // Avval ulanishlar yopiladi, keyin bazaning o'zi o'chadi.
    database.destroy = async () => {
      await destroy();
      await local.stop();
    };
    return database;
  } catch (error) {
    await local.stop();
    throw error;
  }
}

/** Yangi baza bo'sh bo'lsa, avvalgi SQLite faylidagi hamma ma'lumotni ko'chiradi. Fayl joyida qoladi. */
async function withOldData(database: DataSource, config: ConfigService) {
  const setting = config.get<string>('DATABASE_FILE', 'data/sayt.db');
  const file = resolve(backendDir, setting);
  if (!setting || !existsSync(file) || !(await isEmpty(database)))
    return database;
  const old = await readOldSqlite(file);
  await applySnapshot(database, old);
  new Logger('Baza').log(
    `Eski ma'lumotlar yangi bazaga ko'chirildi: ${old.content.length} ta bo'lim, ${old.messages.length} ta xabar`,
  );
  return database;
}
