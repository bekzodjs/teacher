import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Test } from '@nestjs/testing';
import { NestExpressApplication } from '@nestjs/platform-express';
import request from 'supertest';
import { createTestDatabase } from './setup/test-database.js';

const database = await createTestDatabase();
process.env.DATABASE_URL = database.url;
process.env.UPLOADS_DIR = join(tmpdir(), 'bekzod-sayt-test-fikr');
process.env.BACKUP_DIR = join(tmpdir(), 'bekzod-sayt-test-fikr-zaxira');

const { AppModule } = await import('../src/app.module.js');
const { configureApp } = await import('../src/configure-app.js');
const { logIn } = await import('./log-in.js');

const valid = {
  name: 'Dilnoza',
  start: 'Kasrlarni bilmasdim',
  result: 'Milliy sertifikat',
  text: 'Har darsda masala yechdik.',
  contact: '@dilnoza',
  agreed: true,
};

describe('/api/reviews', () => {
  let app: NestExpressApplication;
  let admin: { Authorization: string };
  const http = () => request(app.getHttpServer());
  const send = (body: object) => http().post('/api/reviews').send(body);
  const pending = async () =>
    (await http().get('/api/reviews').set(admin).expect(200)).body as {
      id: number;
    }[];
  const published = async () =>
    (await http().get('/api/content').expect(200)).body.reviews
      .items as object[];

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

  it('fikr faqat admin tasdiqlagach saytga chiqadi, aloqasi esa chiqmaydi', async () => {
    await send(valid).expect(201, { ok: true });
    expect(await published()).toEqual([]);
    const [{ id }] = await pending();

    const url = `/api/reviews/${id}/approve`;
    await http().post(url).expect(401);
    const { body } = await http().post(url).set(admin).expect(201);
    const items = await published();
    expect(body.items).toEqual(items);
    expect(items).toEqual([
      {
        name: 'Dilnoza',
        about: { uz: '', ru: '', en: '' },
        start: { uz: valid.start, ru: '', en: '' },
        result: { uz: valid.result, ru: '', en: '' },
        text: { uz: valid.text, ru: '', en: '' },
        image: '',
      },
    ]);
    expect(await pending()).toEqual([]);
    await http().post(url).set(admin).expect(404);
  });

  it('keraksiz fikr saytga chiqmay o‘chadi', async () => {
    await send(valid).expect(201);
    const [{ id }] = await pending();
    await http().delete(`/api/reviews/${id}`).expect(401);
    await http().delete(`/api/reviews/${id}`).set(admin).expect(204);
    await http().delete(`/api/reviews/${id}`).set(admin).expect(404);
    expect(await published()).toEqual([]);
  });

  it('rozilik bermagan, bot yozgan yoki to‘liq bo‘lmagan fikrni saqlamaydi', async () => {
    await send({ ...valid, agreed: false }).expect(400);
    await send({ ...valid, text: ' ' }).expect(400);
    await send({ ...valid, website: 'http://spam' }).expect(201);
    await http().get('/api/reviews').expect(401);
    expect(await pending()).toEqual([]);
  });

  it('bir daqiqada 20 tadan ortiq fikr qabul qilmaydi', async () => {
    for (let i = 0; i < 20; i++) await send(valid).expect(201);
    await send(valid).expect(429);
  });
});
