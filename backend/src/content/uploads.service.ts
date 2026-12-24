import { randomUUID } from 'node:crypto';
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { BadRequestException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { uploadsDir } from '../paths.js';

/** Fayl turini nomidan emas, birinchi baytlaridan aniqlaydi. */
function extensionOf(file: Buffer): string | undefined {
  const start = file.toString('latin1', 0, 12);
  if (start.startsWith('\xff\xd8\xff')) return 'jpg';
  if (start.startsWith('\x89PNG')) return 'png';
  if (start.startsWith('RIFF') && start.endsWith('WEBP')) return 'webp';
  if (start.startsWith('%PDF-')) return 'pdf';
}

@Injectable()
export class UploadsService {
  constructor(private readonly config: ConfigService) {}

  async save(file: Buffer | undefined): Promise<{ url: string }> {
    const extension = file && extensionOf(file);
    if (!extension)
      throw new BadRequestException('Faqat JPG, PNG, WebP yoki PDF yuklang');
    const name = `${randomUUID()}.${extension}`;
    await writeFile(join(uploadsDir(this.config), name), file);
    return { url: `/uploads/${name}` };
  }
}
