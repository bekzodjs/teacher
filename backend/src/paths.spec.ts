import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join, relative } from 'node:path';
import { ConfigService } from '@nestjs/config';
import {
  backendDir,
  backupDir,
  imageCacheDir,
  siteDir,
  uploadsDir,
} from './paths.js';

describe('papkalar', () => {
  it('backend va yig‘ilgan sayt joyi to‘g‘ri topiladi', () => {
    expect(existsSync(join(backendDir, 'nest-cli.json'))).toBe(true);
    expect(relative(backendDir, siteDir)).toBe(join('..', 'frontend', 'dist'));
  });

  it.each([
    ['UPLOADS_DIR', uploadsDir],
    ['BACKUP_DIR', backupDir],
    ['IMAGE_CACHE_DIR', imageCacheDir],
  ])('%s dagi papkani, yo‘q bo‘lsa, yaratadi', (name, find) => {
    const dir = mkdtempSync(join(tmpdir(), 'bekzod-papka-'));
    const wanted = join(dir, 'ichki', 'papka');
    expect(find(new ConfigService({ [name]: wanted }))).toBe(wanted);
    expect(existsSync(wanted)).toBe(true);
    rmSync(dir, { recursive: true });
  });

  it('nisbiy yo‘l backend papkasidan hisoblanadi', () => {
    const dir = mkdtempSync(join(backendDir, 'sinov-'));
    const config = new ConfigService({ UPLOADS_DIR: basename(dir) });
    expect(uploadsDir(config)).toBe(dir);
    rmSync(dir, { recursive: true });
  });
});
