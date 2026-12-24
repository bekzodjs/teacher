import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { rename, rm, stat } from 'node:fs/promises';
import { join, resolve, sep } from 'node:path';
import sharp from 'sharp';
const WIDTHS = [160, 320, 480, 800, 1200, 1600];
const YEAR = 'public, max-age=31536000, immutable';
export function smallImages(sourceDir, cacheDir) {
    const working = new Map();
    return async (request, response, next) => {
        const width = Number(request.query.w);
        const root = resolve(sourceDir);
        const source = join(root, decodePath(request.path));
        if (!WIDTHS.includes(width) ||
            !/\.(jpe?g|png|webp)$/i.test(source) ||
            !source.startsWith(root + sep))
            return next();
        try {
            const { mtimeMs, size } = await stat(source);
            const key = createHash('sha256')
                .update([source, mtimeMs, size, width].join('|'))
                .digest('hex');
            const target = join(cacheDir, `${key}.webp`);
            if (!existsSync(target)) {
                const work = working.get(target) ?? shrink(source, target, width);
                working.set(target, work);
                await work.finally(() => working.delete(target));
            }
            response.type('webp').set('Cache-Control', YEAR);
            response.sendFile(target, { cacheControl: false }, (error) => {
                if (error && !response.headersSent)
                    next();
            });
        }
        catch {
            next();
        }
    };
}
function decodePath(path) {
    try {
        return decodeURIComponent(path);
    }
    catch {
        return '';
    }
}
async function shrink(source, target, width) {
    const unfinished = `${target}.tmp`;
    try {
        await sharp(source)
            .rotate()
            .resize({ width, withoutEnlargement: true })
            .webp({ quality: 72 })
            .toFile(unfinished);
        await rename(unfinished, target);
    }
    catch (error) {
        await rm(unfinished, { force: true });
        throw error;
    }
}
//# sourceMappingURL=small-images.js.map