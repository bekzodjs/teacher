var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var BackupService_1;
import { constants, existsSync } from 'node:fs';
import { copyFile, mkdir, readdir, rename, rm, stat } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { Injectable, Logger, } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { readOldSqlite } from '../database/old-sqlite.js';
import { applySnapshot, loadSnapshot, saveSnapshot, takeSnapshot, } from '../database/snapshot.js';
import { backupDir, uploadsDir } from '../paths.js';
const HOUR = 60 * 60 * 1000;
const KEEP_BACKUPS = 30;
const BACKUP_NAME = /^sayt-[\d_-]+\.json\.gz$/;
const backupName = (date) => `sayt-${date.toISOString().slice(0, -1).replace('T', '_').replace(/[:.]/g, '-')}.json.gz`;
let BackupService = BackupService_1 = class BackupService {
    config;
    database;
    logger = new Logger(BackupService_1.name);
    timer;
    automatic;
    last = Promise.resolve();
    constructor(config, database) {
        this.config = config;
        this.database = database;
    }
    onApplicationBootstrap() {
        const check = () => {
            this.automatic = this.backupIfOld();
        };
        check();
        this.timer = setInterval(check, HOUR);
    }
    async onModuleDestroy() {
        clearInterval(this.timer);
        await this.automatic;
        await this.last;
    }
    async status() {
        const folder = backupDir(this.config);
        const names = await this.names(folder);
        const last = names.at(-1);
        return {
            folder,
            count: names.length,
            lastAt: last ? (await stat(join(folder, last))).mtime : null,
        };
    }
    create() {
        const backup = this.last.then(() => this.copyAll());
        this.last = backup.catch(() => undefined);
        return backup;
    }
    async restore(file) {
        const snapshot = file.endsWith('.db')
            ? await readOldSqlite(file)
            : await loadSnapshot(file);
        const uploads = join(dirname(file), 'uploads');
        if (existsSync(uploads))
            await copyNew(uploads, uploadsDir(this.config));
        await applySnapshot(this.database, snapshot);
    }
    async backupIfOld() {
        try {
            const { lastAt } = await this.status();
            if (!lastAt || Date.now() - lastAt.getTime() >= 24 * HOUR)
                await this.create();
        }
        catch (error) {
            this.logger.error(`Zaxira nusxa olinmadi: ${String(error)}`);
        }
    }
    async copyAll() {
        const folder = backupDir(this.config);
        const target = join(folder, backupName(new Date()));
        const unfinished = `${target}.tmp`;
        try {
            await saveSnapshot(unfinished, await takeSnapshot(this.database));
            await rename(unfinished, target);
        }
        catch (error) {
            await rm(unfinished, { force: true });
            throw error;
        }
        await copyNew(uploadsDir(this.config), join(folder, 'uploads'));
        const old = (await this.names(folder)).slice(0, -KEEP_BACKUPS);
        await Promise.all(old.map((name) => rm(join(folder, name))));
        return this.status();
    }
    async names(folder) {
        return (await readdir(folder))
            .filter((name) => BACKUP_NAME.test(name))
            .sort();
    }
};
BackupService = BackupService_1 = __decorate([
    Injectable(),
    __param(1, InjectDataSource()),
    __metadata("design:paramtypes", [ConfigService,
        DataSource])
], BackupService);
export { BackupService };
async function copyNew(source, target) {
    await mkdir(target, { recursive: true });
    const copied = new Set(await readdir(target));
    for (const name of await readdir(source)) {
        if (copied.has(name))
            continue;
        const unfinished = join(target, `${name}.tmp`);
        await copyFile(join(source, name), unfinished, constants.COPYFILE_FICLONE);
        await rename(unfinished, join(target, name));
    }
}
//# sourceMappingURL=backup.service.js.map