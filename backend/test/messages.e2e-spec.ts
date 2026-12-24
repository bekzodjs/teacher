import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Test } from '@nestjs/testing';
import { NestExpressApplication } from '@nestjs/platform-express';
import request from 'supertest';
import { createTestDatabase } from './setup/test-database.js';

const database = await createTestDatabase();
process.env.DATABASE_URL = database.url;
process.env.UPLOADS_DIR = join(tmpdir(), 'bekzod-sayt-test');
process.env.BACKUP_DIR = join(
  process.env.UPLOADS_DIR,
  '..',
  'bekzod-sayt-test-zaxira',
);
process.env.TELEGRAM_BOT_TOKEN = '';

const { AppModule } = await import('../src/app.module.js');
const { configureApp } = await import('../src/configure-app.js');
const { logIn } = await import('./log-in.js');

const valid = {
  name: 'Dilnoza',
  contact: '@dilnoza',
  subject: 'Ishga taklif',
  text: 'Suhbatga taklif qilamiz',
};

describe('/api/messages', () => {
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

  it("xabarni saqlaydi, o'qilgan deb belgilaydi va o'chiradi", async () => {
    await http()
      .post('/api/messages')
      .send({ ...valid, name: '  Dilnoza ' })
      .expect(201, { ok: true });
    const { body } = await http().get('/api/messages').set(admin).expect(200);
    expect(body).toHaveLength(1);
    expect(body[0]).toMatchObject({
      ...valid,
      organization: '',
      isRead: false,
    });

    const url = `/api/messages/${body[0].id}`;
    const updated = await http()
      .patch(url)
      .set(admin)
      .send({ isRead: true })
      .expect(200);
    expect(updated.body.isRead).toBe(true);
    await http().delete(url).set(admin).expect(204);
    await http().delete(url).set(admin).expect(404);
  });

  it('kirmasdan yoki noto‘g‘ri token bilan xabarlarni bermaydi', async () => {
    await http().get('/api/messages').expect(401);
    await http()
      .get('/api/messages')
      .set('Authorization', 'Bearer boshqa')
      .expect(401);
    await http().patch('/api/messages/1').send({ isRead: true }).expect(401);
    await http().delete('/api/messages/1').expect(401);
  });

  it("to'liq bo'lmagan xabarni rad etadi", async () => {
    await http()
      .post('/api/messages')
      .send({ ...valid, text: '   ' })
      .expect(400);
    await http()
      .post('/api/messages')
      .send({ ...valid, contact: undefined })
      .expect(400);
    await http()
      .post('/api/messages')
      .send({ ...valid, subject: '' })
      .expect(400);
    await http()
      .post('/api/messages')
      .send({ ...valid, isRead: true })
      .expect(400);
  });

  it('bot yuborgan xabarni saqlamaydi', async () => {
    await http()
      .post('/api/messages')
      .send({ ...valid, website: 'http://spam' })
      .expect(201);
    const { body } = await http().get('/api/messages').set(admin).expect(200);
    expect(body).toEqual([]);
  });

  it('bir daqiqada beshtadan ortiq xabar qabul qilmaydi', async () => {
    for (let i = 0; i < 5; i++)
      await http().post('/api/messages').send(valid).expect(201);
    await http().post('/api/messages').send(valid).expect(429);
  });
});
