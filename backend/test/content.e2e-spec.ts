import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Test } from '@nestjs/testing';
import { NestExpressApplication } from '@nestjs/platform-express';
import request from 'supertest';
import { createTestDatabase } from './setup/test-database.js';

const uploads = mkdtempSync(join(tmpdir(), 'bekzod-sayt-'));
const database = await createTestDatabase();
process.env.DATABASE_URL = database.url;
process.env.UPLOADS_DIR = uploads;
process.env.BACKUP_DIR = join(
  process.env.UPLOADS_DIR,
  '..',
  'bekzod-sayt-test-zaxira',
);
process.env.TELEGRAM_BOT_TOKEN = '';

const { AppModule } = await import('../src/app.module.js');
const { configureApp } = await import('../src/configure-app.js');
const { logIn } = await import('./log-in.js');
const { SECTIONS } = await import('../src/content/content.schema.js');
const { DEFAULT_CONTENT } = await import('../src/content/default-content.js');
const { cleanFields } = await import('../src/content/validate-content.js');

describe('/api/content', () => {
  let app: NestExpressApplication;
  let admin: { Authorization: string };
  const http = () => request(app.getHttpServer());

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
  afterAll(() => rmSync(uploads, { recursive: true }));

  it.each(SECTIONS.map((section) => [section.key, section] as const))(
    'boshlang‘ich "%s" sxemaga to‘liq mos',
    (name, section) => {
      const errors = {};
      const clean = cleanFields(section.fields, DEFAULT_CONTENT[name], errors);
      expect(errors).toEqual({});
      expect(clean).toEqual(DEFAULT_CONTENT[name]);
    },
  );

  it('yangi sertifikatni saqlaydi va saytga beradi', async () => {
    const before = (await http().get('/api/content').expect(200)).body;
    const added = {
      title: { uz: ' Milliy sertifikat ', ru: '', en: '' },
      text: { uz: 'Matematika', ru: '', en: '' },
      icon: 'medal',
      image: '',
      link: 'https://example.uz/a.pdf',
      ortiqcha: 1,
    };
    const items = [...before.certificates.items, added];
    await http()
      .put('/api/content/certificates')
      .set(admin)
      .send({ ...before.certificates, items })
      .expect(200);

    const after = (await http().get('/api/content')).body;
    expect(after.certificates.items).toHaveLength(items.length);
    const saved = after.certificates.items.at(-1);
    expect(saved.title.uz).toBe('Milliy sertifikat');
    expect(saved).not.toHaveProperty('ortiqcha');
    expect(after.person).toEqual(before.person);
  });

  it('xato maydonning manzilini aytadi va hech narsani saqlamaydi', async () => {
    const before = (await http().get('/api/content')).body;
    const jobs = [
      { ...before.experience.jobs[0], role: { uz: '' } },
      { ...before.experience.jobs[1], when: { uz: 'a'.repeat(61) } },
    ];
    const { body } = await http()
      .put('/api/content/experience')
      .set(admin)
      .send({ ...before.experience, jobs })
      .expect(400);
    expect(Object.keys(body.errors)).toEqual([
      'jobs.0.role.uz',
      'jobs.1.when.uz',
    ]);
    expect((await http().get('/api/content')).body).toEqual(before);
  });

  it('xavfli havolani qabul qilmaydi', async () => {
    const { person } = (await http().get('/api/content')).body;
    for (const cv of [
      'javascript:alert(1)',
      '/uploads/../.env',
      'data:text/html,x',
    ])
      await http()
        .put('/api/content/person')
        .set(admin)
        .send({ ...person, cv })
        .expect(400);
  });

  it('kirmasdan hech narsani o‘zgartirib bo‘lmaydi', async () => {
    await http().put('/api/content/person').send({}).expect(401);
    await http().get('/api/content/schema').expect(401);
    await http()
      .post('/api/uploads')
      .attach('file', Buffer.from('%PDF-1.7'), 'a.pdf')
      .expect(401);
    await http().put('/api/content/yoq').set(admin).send({}).expect(404);
  });

  it('faqat rasm va PDF faylni qabul qiladi', async () => {
    const png = Buffer.from('\x89PNG\r\n\x1a\nxxxx', 'latin1');
    const { body } = await http()
      .post('/api/uploads')
      .set(admin)
      .attach('file', png, 'rasm.exe')
      .expect(201);
    expect(body.url).toMatch(/^\/uploads\/[\w-]+\.png$/);
    await http().get(body.url).expect(200).expect('Content-Type', 'image/png');
    await http().get('/uploads/yoq.png').expect(404);

    await http()
      .post('/api/uploads')
      .set(admin)
      .attach('file', Buffer.from('<svg onload="x"/>'), 'rasm.png')
      .expect(400);
    await http()
      .post('/api/uploads')
      .set(admin)
      .attach('file', Buffer.alloc(11 * 1024 * 1024), 'katta.png')
      .expect(413);
  });
});
