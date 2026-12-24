import { mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { BadRequestException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { UploadsService } from './uploads.service.js';

describe('UploadsService', () => {
  let dir: string;
  let service: UploadsService;

  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), 'bekzod-fayl-'));
    service = new UploadsService(new ConfigService({ UPLOADS_DIR: dir }));
  });
  afterEach(() => rmSync(dir, { recursive: true }));

  it.each([
    ['jpg', '\xff\xd8\xff\xe0qolgani'],
    ['png', '\x89PNG\r\n\x1a\nqolgani'],
    ['webp', 'RIFF\x01\x02\x03\x04WEBPqolgani'],
    ['pdf', '%PDF-1.7 qolgani'],
  ])('%s faylni birinchi baytlaridan taniydi', async (extension, bytes) => {
    const file = Buffer.from(bytes, 'latin1');
    const { url } = await service.save(file);
    expect(url).toMatch(new RegExp(`^/uploads/[0-9a-f-]{36}\\.${extension}$`));
    expect(readFileSync(join(dir, url.replace('/uploads/', '')))).toEqual(file);
  });

  it('bir xil fayl ikki marta yuklansa, nomlari har xil bo‘ladi', async () => {
    const file = Buffer.from('%PDF-1.7');
    const [first, second] = [
      await service.save(file),
      await service.save(file),
    ];
    expect(first.url).not.toBe(second.url);
  });

  it.each([
    ['fayl yo‘q', undefined],
    ['bo‘sh fayl', Buffer.alloc(0)],
    ['HTML', Buffer.from('<script>alert(1)</script>')],
    ['SVG', Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"/>')],
    ['WebP bo‘lmagan RIFF', Buffer.from('RIFF1234WAVE')],
  ])('%s: rad etadi va diskka yozmaydi', async (_, file) => {
    await expect(service.save(file)).rejects.toThrow(BadRequestException);
    expect(readdirSync(dir)).toEqual([]);
  });
});
