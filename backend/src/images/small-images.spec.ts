import {
  mkdirSync,
  mkdtempSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import express from 'express';
import sharp from 'sharp';
import request from 'supertest';
import { smallImages } from './small-images.js';

describe('smallImages', () => {
  const dir = mkdtempSync(join(tmpdir(), 'bekzod-rasm-'));
  const cache = join(dir, 'kesh');
  const app = express()
    .use('/uploads', smallImages(dir, cache))
    .use('/uploads', express.static(dir));
  const get = (path: string) => request(app).get(path);

  beforeAll(async () => {
    mkdirSync(cache);
    await sharp({
      create: { width: 2000, height: 1000, channels: 3, background: '#17498f' },
    })
      .withMetadata({ orientation: 6 })
      .jpeg()
      .toFile(join(dir, 'katta.jpg'));
    mkdirSync(join(dir, 'logolar'));
    await sharp(join(dir, 'katta.jpg')).toFile(join(dir, 'logolar', 'a.png'));
    writeFileSync(join(dir, 'buzuq.png'), 'rasm emas');
    writeFileSync(join(dir, 'sir.txt'), 'sir');
  });
  afterAll(() => rmSync(dir, { recursive: true }));

  it('so‘ralgan kenglikda WebP beradi va bir marta yasaydi', async () => {
    const answers = await Promise.all(
      [1, 2, 3].map(() => get('/uploads/katta.jpg?w=480').expect(200)),
    );
    for (const { headers, body } of answers) {
      expect(headers['content-type']).toBe('image/webp');
      expect(headers['cache-control']).toContain('immutable');
      const { width, height } = await sharp(body as Buffer).metadata();
      // Surat telefonda tik olingan, kichik nusxasi ham tik turadi.
      expect([width, height]).toEqual([480, 960]);
    }
    expect(readdirSync(cache)).toHaveLength(1);
  });

  it('papka ichidagi rasm ham kichrayadi, papkadan tashqariga chiqib bo‘lmaydi', async () => {
    const { headers } = await get('/uploads/logolar/a.png?w=160').expect(200);
    expect(headers['content-type']).toBe('image/webp');
    const inner = express().use(
      '/logolar',
      smallImages(join(dir, 'logolar'), cache),
    );
    await request(inner).get('/logolar/..%2Fkatta.jpg?w=160').expect(404);
    await request(inner).get('/logolar/a.png?w=160').expect(200);
  });

  it('boshqa kenglik so‘ralsa, asl rasm ketadi', async () => {
    const { headers } = await get('/uploads/katta.jpg?w=481').expect(200);
    expect(headers['content-type']).toBe('image/jpeg');
    await get('/uploads/katta.jpg').expect(200);
  });

  it('buzuq rasm ham, yo‘q rasm ham serverni yiqitmaydi', async () => {
    await get('/uploads/buzuq.png?w=320').expect(200);
    await get('/uploads/yoq.png?w=320').expect(404);
    await get('/uploads/%E0%A4%A.png?w=320').expect(404);
    await get('/uploads/..%2Fsir.png?w=320').expect(404);
    expect(readdirSync(cache).some((name) => name.endsWith('.tmp'))).toBe(
      false,
    );
  });
});
