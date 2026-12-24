import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
export const backendDir = resolve(import.meta.dirname, '..');
export const siteDir = resolve(backendDir, '../frontend/dist');
export const siteRenderer = resolve(backendDir, '../frontend/dist-ssr/entry-server.js');
export const uploadsDir = (config) => ensureDir(config.get('UPLOADS_DIR') || 'data/uploads');
export const backupDir = (config) => ensureDir(config.get('BACKUP_DIR') || 'data/backups');
export const imageCacheDir = (config) => ensureDir(config.get('IMAGE_CACHE_DIR') || 'data/rasm-kesh');
function ensureDir(path) {
    const dir = resolve(backendDir, path);
    mkdirSync(dir, { recursive: true });
    return dir;
}
//# sourceMappingURL=paths.js.map