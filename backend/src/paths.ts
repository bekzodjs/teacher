import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { ConfigService } from '@nestjs/config';

export const backendDir = resolve(import.meta.dirname, '..');

/** `npm run build` tayyorlagan React sayti. */
export const siteDir = resolve(backendDir, '../frontend/dist');
/** O'sha saytning serverda HTML yasaydigan qismi. */
export const siteRenderer = resolve(
  backendDir,
  '../frontend/dist-ssr/entry-server.js',
);

/** /admin dan yuklangan fayllar papkasi. Bo'lmasa, yaratadi. */
export const uploadsDir = (config: ConfigService) =>
  ensureDir(config.get<string>('UPLOADS_DIR') || 'data/uploads');

/** Zaxira nusxalar papkasi. Bo'lmasa, yaratadi. */
export const backupDir = (config: ConfigService) =>
  ensureDir(config.get<string>('BACKUP_DIR') || 'data/backups');

function ensureDir(path: string): string {
  const dir = resolve(backendDir, path);
  mkdirSync(dir, { recursive: true });
  return dir;
}
