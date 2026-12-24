import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { rename, rm, stat } from 'node:fs/promises';
import { join, resolve, sep } from 'node:path';
import type { NextFunction, Request, Response } from 'express';
import sharp from 'sharp';

/** frontend/src/images.ts dagi bilan bir xil. Boshqa kenglik yasalmaydi, disk to'lib qolmasin. */
const WIDTHS = [160, 320, 480, 800, 1200, 1600];
const YEAR = 'public, max-age=31536000, immutable';

/**
 * "/uploads/a.jpg?w=480": rasmning 480 piksellik WebP nusxasi. Birinchi so'rovda yasaladi, keyin diskdan
 * beriladi, shuning uchun admin yuklagan katta rasm ham telefonda tez ochiladi.
 * Yasab bo'lmasa, asl rasm ketadi.
 */
export function smallImages(sourceDir: string, cacheDir: string) {
  /** Bir rasmni bir vaqtda ko'p mehmon so'rasa ham, u bir marta yasaladi. */
  const working = new Map<string, Promise<void>>();

  return async (request: Request, response: Response, next: NextFunction) => {
    const width = Number(request.query.w);
    const root = resolve(sourceDir);
    const source = join(root, decodePath(request.path));
    if (
      !WIDTHS.includes(width) ||
      !/\.(jpe?g|png|webp)$/i.test(source) ||
      // "../" bilan rasmlar papkasidan tashqariga chiqib bo'lmaydi.
      !source.startsWith(root + sep)
    )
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
        if (error && !response.headersSent) next();
      });
    } catch {
      next();
    }
  };
}

function decodePath(path: string) {
  try {
    return decodeURIComponent(path);
  } catch {
    return '';
  }
}

async function shrink(source: string, target: string, width: number) {
  const unfinished = `${target}.tmp`;
  try {
    await sharp(source)
      // Telefon surati yonboshlab qolmasin.
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 72 })
      .toFile(unfinished);
    await rename(unfinished, target);
  } catch (error) {
    await rm(unfinished, { force: true });
    throw error;
  }
}
