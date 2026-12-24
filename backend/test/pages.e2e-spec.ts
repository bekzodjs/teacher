import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Test } from '@nestjs/testing';
import { NestExpressApplication } from '@nestjs/platform-express';
import request from 'supertest';
import { createTestDatabase } from './setup/test-database.js';

const database = await createTestDatabase();
process.env.DATABASE_URL = database.url;
process.env.UPLOADS_DIR = join(tmpdir(), 'bekzod-sayt-test');
process.env.BACKUP_DIR = join(tmpdir(), 'bekzod-sayt-test-zaxira');

const { AppModule } = await import('../src/app.module.js');
const { configureApp } = await import('../src/configure-app.js');
const { logIn } = await import('./log-in.js');

// Bu testlar yig'ilgan saytni tekshiradi: `npm test` avval uni yig'adi.
describe('qidiruv tizimlari ko‘radigan sahifalar', () => {
  let app: NestExpressApplication;
  let admin: { Authorization: string };
  const get = (path: string) => request(app.getHttpServer()).get(path);
  const saveSeo = async (changes: object) => {
    const { seo } = (await get('/api/content')).body;
    await request(app.getHttpServer())
      .put('/api/content/seo')
      .set(admin)
      .send({ ...seo, ...changes })
      .expect(200);
  };

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = module.createNestApplication<NestExpressApplication>();
    configureApp(app);
    await app.init();
    admin = await logIn(app);
  });
  afterEach(async () => {
    await app.close();
    await database.empty();
  });
  afterAll(() => database.drop());

  it.each([
    ['/', 'uz', 'Ish tajribam'],
    ['/ru', 'ru', 'Опыт работы'],
    ['/en', 'en', 'Work experience'],
  ])('%s tayyor HTML bo‘lib keladi', async (path, lang, heading) => {
    await saveSeo({ siteUrl: 'https://bekzod.uz/eski' });
    const { text } = await get(path).expect(200).expect('Content-Type', /html/);
    const { seo } = (await get('/api/content')).body;
    expect(text).toContain(`<html lang="${lang}">`);
    expect(text).toContain(`<title>${seo.title[lang]}</title>`);
    expect(text).toContain(heading);
    expect(text.match(/<h1/g)).toHaveLength(1);
    const url = `https://bekzod.uz${path}`;
    expect(text).toContain(`<link rel="canonical" href="${url}">`);
    expect(text.match(/rel="alternate"/g)).toHaveLength(4);
    expect(text).toContain('content="https://bekzod.uz/images/ulashish.jpg"');

    const [, json] = /ld\+json">(.*?)<\/script>/s.exec(text)!;
    expect(JSON.parse(json).mainEntity.name).toBe('Bekzod Toxtamuratov');
  });

  it.each([
    ['/fan/matematika', 'uz', 'Matematika', '120+'],
    ['/ru/fan/git-va-github', 'ru', 'Git и GitHub', 'Конфликты'],
    ['/en/fan/react-js', 'en', 'React.js', 'Hooks'],
    ['/metod/klaster', 'uz', 'Klaster', 'Uchburchak'],
    ['/ru/metod/aqliy-hujum', 'ru', 'Мозговой штурм', 'Отбор'],
  ])('%s fan sahifasi tayyor HTML', async (path, lang, title, detail) => {
    await saveSeo({ siteUrl: 'https://bekzod.uz' });
    const { text } = await get(path).expect(200).expect('Content-Type', /html/);
    expect(text).toContain(`<html lang="${lang}">`);
    expect(text).toContain(`<title>${title}, Bekzod Toxtamuratov</title>`);
    expect(text).toContain(detail);
    expect(text.match(/<h1/g)).toHaveLength(1);
    expect(text).toContain(`rel="canonical" href="https://bekzod.uz${path}"`);
    const [, json] = /ld\+json">(.*?)<\/script>/s.exec(text)!;
    expect(JSON.parse(json)).toMatchObject(
      path.includes('/metod/')
        ? { '@type': 'Article', headline: title }
        : { '@type': 'Course', name: title },
    );
  });

  it('yo‘q fan 404 beradi', async () => {
    await get('/metod/kimyo').expect(404);
    await get('/fan/kimyo').expect(404).expect('Content-Type', /html/);
    await get('/en/fan/%E0%A4%A').expect(404).expect('Content-Type', /html/);
  });

  it('matndagi HTML sahifani buzmaydi', async () => {
    const attack = '</script><img src=x onerror=alert(1)>"$&';
    const title = { uz: attack, ru: '', en: '' };
    await saveSeo({ title, google: '<meta name="google" content="KOD-1" />' });
    const { text } = await get('/').expect(200);
    expect(text).not.toContain('<img src=x');
    expect(text).toContain('&lt;/script&gt;');
    expect(text).toContain('name="google-site-verification" content="KOD-1"');
  });

  it('sitemap va robots.txt bor', async () => {
    await saveSeo({ siteUrl: 'https://bekzod.uz' });
    const sitemap = await get('/sitemap.xml').expect('Content-Type', /xml/);
    expect(sitemap.text.match(/<url>/g)).toHaveLength(3 * (1 + 20 + 4));
    expect(sitemap.text).toContain('<loc>https://bekzod.uz/ru/fan/css</loc>');
    expect(sitemap.text).toContain('<loc>https://bekzod.uz/ru</loc>');
    expect(sitemap.text).not.toContain('/fikr');
    const robots = await get('/robots.txt').expect('Content-Type', /plain/);
    expect(robots.text).toContain('Sitemap: https://bekzod.uz/sitemap.xml');
  });

  it('fikr yozish sahifasi uch tilda ochiladi, qidiruvga tushmaydi', async () => {
    for (const [path, title] of [
      ['/fikr', 'Darslarim haqida fikringizni yozing'],
      ['/ru/fikr', 'Напишите отзыв о моих занятиях'],
      ['/en/fikr', 'Tell me what my lessons were like'],
    ]) {
      const { text } = await get(path)
        .expect(200)
        .expect('X-Robots-Tag', 'noindex');
      expect(text).toContain(`<h1>${title}</h1>`);
      expect(text).toContain('<meta name="robots" content="noindex">');
    }
    await get('/fikr/boshqa').expect(404);
  });

  it('admin panel qidiruvga tushmaydi, yo‘q sahifa 404 beradi', async () => {
    await get('/admin').expect(200).expect('X-Robots-Tag', 'noindex');
    for (const path of ['/yoq', '/ru/yoq/yana', '/uploads/yoq.png']) {
      const { text } = await get(path).expect(404);
      expect(text).toContain('Bunday sahifa yo‘q');
    }
    await get('/api/yoq').expect(404).expect('Content-Type', /json/);
    await get('/images/portret/yuz.webp').expect(200);
  });
});
