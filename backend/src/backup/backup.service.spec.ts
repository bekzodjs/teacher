import {
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  utimesSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { DataSource } from 'typeorm';
import { BackupController } from './backup.controller.js';
import { BackupService } from './backup.service.js';

const HOUR = 60 * 60 * 1000;

describe('BackupService', () => {
  let dir: string;
  let backups: string;
  let uploads: string;
  let service: BackupService;
  /** "VACUUM INTO" o'rnida: bazaning nusxasi o'rniga oddiy fayl yozadi. */
  const query = vi.fn();
  const logged = vi.spyOn(Logger.prototype, 'error').mockReturnValue(undefined);

  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), 'bekzod-nusxa-'));
    backups = join(dir, 'backups');
    uploads = join(dir, 'uploads');
    mkdirSync(backups);
    mkdirSync(uploads);
    logged.mockClear();
    query.mockReset().mockImplementation((_: string, [path]: [string]) => {
      writeFileSync(path, 'baza');
      return Promise.resolve();
    });
    service = new BackupService(
      new ConfigService({ BACKUP_DIR: backups, UPLOADS_DIR: uploads }),
      { query } as unknown as DataSource,
    );
  });
  afterEach(async () => {
    await service.onModuleDestroy();
    vi.useRealTimers();
    rmSync(dir, { recursive: true });
  });

  const databases = () =>
    readdirSync(backups)
      .filter((name) => name.endsWith('.db'))
      .sort();
  /** Berilgan yoshdagi tayyor nusxa. */
  const oldBackup = (name: string, hours: number) => {
    const path = join(backups, name);
    writeFileSync(path, 'eski');
    const time = new Date(Date.now() - hours * HOUR);
    utimesSync(path, time, time);
  };

  it('nusxa yo‘q paytdagi holat', async () => {
    expect(await service.status()).toEqual({
      folder: backups,
      count: 0,
      lastAt: null,
    });
  });

  it('begona fayllarni nusxa deb hisoblamaydi', async () => {
    writeFileSync(join(backups, 'sayt.db'), '');
    writeFileSync(join(backups, 'sayt-2026.db.tmp'), '');
    expect((await service.status()).count).toBe(0);
  });

  it('bazani va yuklangan fayllarni ko‘chiradi', async () => {
    writeFileSync(join(uploads, 'a.png'), 'rasm');
    const status = await service.create();
    expect(status.count).toBe(1);
    expect(status.lastAt).toBeInstanceOf(Date);
    const [name] = databases();
    expect(name).toMatch(/^sayt-\d{4}-\d\d-\d\d_\d\d-\d\d-\d\d-\d{3}\.db$/);
    expect(readFileSync(join(backups, name), 'utf8')).toBe('baza');
    expect(readFileSync(join(backups, 'uploads/a.png'), 'utf8')).toBe('rasm');
  });

  it('ko‘chgan faylga qayta tegmaydi, yangisini qo‘shadi', async () => {
    writeFileSync(join(uploads, 'a.png'), 'rasm');
    await service.create();
    writeFileSync(join(backups, 'uploads/a.png'), 'belgi');
    writeFileSync(join(uploads, 'b.png'), 'yangi');
    await service.create();
    expect(readFileSync(join(backups, 'uploads/a.png'), 'utf8')).toBe('belgi');
    expect(readFileSync(join(backups, 'uploads/b.png'), 'utf8')).toBe('yangi');
  });

  it('30 tadan oshsa, eng eskilarini o‘chiradi', async () => {
    for (let day = 10; day < 41; day++)
      oldBackup(`sayt-2025-01-${day}_00-00-00-000.db`, 1);
    const { count } = await service.create();
    expect(count).toBe(30);
    expect(databases()[0]).toBe('sayt-2025-01-12_00-00-00-000.db');
  });

  it('nusxa yarmida uzilsa, chala fayl qolmaydi va keyingisi ishlaydi', async () => {
    query.mockImplementationOnce((_: string, [path]: [string]) => {
      writeFileSync(path, 'chala');
      return Promise.reject(new Error('disk to‘la'));
    });
    await expect(service.create()).rejects.toThrow('disk to‘la');
    expect(readdirSync(backups)).toEqual([]);
    expect((await service.create()).count).toBe(1);
  });

  it('bir vaqtda so‘ralgan nusxalar navbat bilan olinadi', async () => {
    let running = 0;
    let most = 0;
    query.mockImplementation(async (_: string, [path]: [string]) => {
      most = Math.max(most, ++running);
      await new Promise((resolve) => setTimeout(resolve, 5));
      writeFileSync(path, 'baza');
      running--;
    });
    await Promise.all([service.create(), service.create(), service.create()]);
    expect(most).toBe(1);
  });

  describe('o‘zi nusxa olishi', () => {
    /** Server yonadi va boshlangan nusxa tugashi kutiladi. */
    const start = async () => {
      service.onApplicationBootstrap();
      await service.onModuleDestroy();
    };

    it('nusxa bo‘lmasa, yonishi bilan oladi', async () => {
      await start();
      expect(databases()).toHaveLength(1);
    });

    it('oxirgisi 24 soatdan yangi bo‘lsa, olmaydi', async () => {
      oldBackup('sayt-2026-01-01_00-00-00-000.db', 23);
      await start();
      expect(databases()).toHaveLength(1);
      expect(query).not.toHaveBeenCalled();
    });

    it('oxirgisi 24 soatdan eski bo‘lsa, yangisini oladi', async () => {
      oldBackup('sayt-2026-01-01_00-00-00-000.db', 25);
      await start();
      expect(databases()).toHaveLength(2);
    });

    it('har soatda tekshiradi, server o‘chganda to‘xtaydi', async () => {
      vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] });
      const status = vi.spyOn(service, 'status');
      service.onApplicationBootstrap();
      const atStart = status.mock.calls.length;
      vi.advanceTimersByTime(HOUR);
      expect(status.mock.calls.length).toBeGreaterThan(atStart);
      await service.onModuleDestroy();
      expect(vi.getTimerCount()).toBe(0);
    });

    it('nusxa olinmasa, server yiqilmaydi, xato jurnalga yoziladi', async () => {
      query.mockRejectedValue(new Error('disk to‘la'));
      await start();
      expect(logged).toHaveBeenCalledWith(
        'Zaxira nusxa olinmadi: Error: disk to‘la',
      );
    });
  });

  it('BackupController shu xizmatdan foydalanadi', async () => {
    const controller = new BackupController(service);
    expect((await controller.create()).count).toBe(1);
    expect((await controller.status()).count).toBe(1);
  });
});
