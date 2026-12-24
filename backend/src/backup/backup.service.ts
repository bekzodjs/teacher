import { constants, existsSync } from 'node:fs';
import { copyFile, mkdir, readdir, rename, rm, stat } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import {
  Injectable,
  Logger,
  OnApplicationBootstrap,
  OnModuleDestroy,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { readOldSqlite } from '../database/old-sqlite.js';
import {
  applySnapshot,
  loadSnapshot,
  saveSnapshot,
  takeSnapshot,
} from '../database/snapshot.js';
import { backupDir, uploadsDir } from '../paths.js';

const HOUR = 60 * 60 * 1000;
const KEEP_BACKUPS = 30;
const BACKUP_NAME = /^sayt-[\d_-]+\.json\.gz$/;

export type BackupStatus = {
  folder: string;
  count: number;
  lastAt: Date | null;
};

/** "sayt-2026-12-23_09-05-07-123.json.gz": nom bo'yicha tartib vaqt bo'yicha tartib bilan bir xil. */
const backupName = (date: Date) =>
  `sayt-${date.toISOString().slice(0, -1).replace('T', '_').replace(/[:.]/g, '-')}.json.gz`;

/**
 * Kuniga bir marta bazadan va yuklangan fayllardan nusxa oladi.
 * Yuklangan fayl hech qachon o'zgarmaydi, shuning uchun har biri bir marta ko'chiriladi.
 */
@Injectable()
export class BackupService implements OnApplicationBootstrap, OnModuleDestroy {
  private readonly logger = new Logger(BackupService.name);
  private timer: NodeJS.Timeout;
  private automatic: Promise<void> | undefined;
  private last: Promise<unknown> = Promise.resolve();

  constructor(
    private readonly config: ConfigService,
    @InjectDataSource() private readonly database: DataSource,
  ) {}

  onApplicationBootstrap() {
    // Kompyuter o'chib turishi mumkin, shuning uchun aniq soat kutilmaydi:
    // yonganda va har soatda oxirgi nusxaning yoshi tekshiriladi.
    const check = () => {
      this.automatic = this.backupIfOld();
    };
    check();
    this.timer = setInterval(check, HOUR);
  }

  async onModuleDestroy() {
    clearInterval(this.timer);
    // Nusxa tugamasdan baza yopilmasin.
    await this.automatic;
    await this.last;
  }

  async status(): Promise<BackupStatus> {
    const folder = backupDir(this.config);
    const names = await this.names(folder);
    const last = names.at(-1);
    return {
      folder,
      count: names.length,
      lastAt: last ? (await stat(join(folder, last))).mtime : null,
    };
  }

  /** Nusxalar navbat bilan olinadi: ikkitasi bir vaqtda bitta papkaga yozmaydi. */
  create(): Promise<BackupStatus> {
    const backup = this.last.then(() => this.copyAll());
    this.last = backup.catch(() => undefined);
    return backup;
  }

  /** Nusxadagi hamma narsani saytga qaytaradi. Eski SQLite nusxalari (.db) ham to'g'ri keladi. */
  async restore(file: string) {
    const snapshot = file.endsWith('.db')
      ? await readOldSqlite(file)
      : await loadSnapshot(file);
    const uploads = join(dirname(file), 'uploads');
    if (existsSync(uploads)) await copyNew(uploads, uploadsDir(this.config));
    await applySnapshot(this.database, snapshot);
  }

  private async backupIfOld() {
    try {
      const { lastAt } = await this.status();
      if (!lastAt || Date.now() - lastAt.getTime() >= 24 * HOUR)
        await this.create();
    } catch (error) {
      this.logger.error(`Zaxira nusxa olinmadi: ${String(error)}`);
    }
  }

  private async copyAll(): Promise<BackupStatus> {
    const folder = backupDir(this.config);
    const target = join(folder, backupName(new Date()));
    const unfinished = `${target}.tmp`;
    try {
      await saveSnapshot(unfinished, await takeSnapshot(this.database));
      await rename(unfinished, target);
    } catch (error) {
      await rm(unfinished, { force: true });
      throw error;
    }
    // Fayllar bazadan keyin: nusxadagi bazada tilga olingan har bir rasm albatta ko'chadi.
    await copyNew(uploadsDir(this.config), join(folder, 'uploads'));

    const old = (await this.names(folder)).slice(0, -KEEP_BACKUPS);
    await Promise.all(old.map((name) => rm(join(folder, name))));
    return this.status();
  }

  private async names(folder: string): Promise<string[]> {
    return (await readdir(folder))
      .filter((name) => BACKUP_NAME.test(name))
      .sort();
  }
}

/** `source` dagi, `target` da hali yo'q fayllarni ko'chiradi. */
async function copyNew(source: string, target: string) {
  await mkdir(target, { recursive: true });
  const copied = new Set(await readdir(target));
  for (const name of await readdir(source)) {
    if (copied.has(name)) continue;
    const unfinished = join(target, `${name}.tmp`);
    await copyFile(join(source, name), unfinished, constants.COPYFILE_FICLONE);
    await rename(unfinished, join(target, name));
  }
}
