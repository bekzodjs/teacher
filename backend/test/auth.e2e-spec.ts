import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { Test } from '@nestjs/testing';
import { NestExpressApplication } from '@nestjs/platform-express';
import request from 'supertest';
import { createTestDatabase } from './setup/test-database.js';

const dir = mkdtempSync(join(tmpdir(), 'bekzod-kirish-'));
const database = await createTestDatabase();
process.env.DATABASE_URL = database.url;
process.env.UPLOADS_DIR = join(dir, 'uploads');
process.env.BACKUP_DIR = join(dir, 'backups');
process.env.TELEGRAM_BOT_TOKEN = '';

const { AppModule } = await import('../src/app.module.js');
const { configureApp } = await import('../src/configure-app.js');

const bekzod = { login: 'Bekzod', password: 'uzun-parol' };

describe('/api/auth', () => {
  let app: NestExpressApplication;
  const http = () => request(app.getHttpServer());
  const messages = (token: string) =>
    http().get('/api/messages').set('Authorization', `Bearer ${token}`);

  async function start() {
    const module = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = module.createNestApplication<NestExpressApplication>();
    configureApp(app);
    await app.init();
  }
  beforeEach(start);
  afterEach(async () => {
    await app.close();
    await database.empty();
  });
  afterAll(async () => {
    await database.drop();
    rmSync(dir, { recursive: true });
  });

  it('birinchi safar login va parol qo‘yiladi, keyin shular bilan kiriladi', async () => {
    await http().get('/api/auth').expect({ ready: false, canSetUp: true });
    const first = await http().post('/api/auth/setup').send(bekzod).expect(201);
    await messages(first.body.token).expect(200);
    await http().get('/api/auth').expect({ ready: true, canSetUp: true });

    const second = await http()
      .post('/api/auth/login')
      .send({ ...bekzod, login: ' BEKZOD ' })
      .expect(200);
    await http()
      .post('/api/auth/logout')
      .set('Authorization', `Bearer ${second.body.token}`)
      .expect(204);
    await messages(second.body.token).expect(401);
    await messages(first.body.token).expect(200);
  });

  it('server qayta yonsa ham qaytadan kirish shart emas', async () => {
    const { body } = await http().post('/api/auth/setup').send(bekzod);
    await app.close();
    await start();
    await messages(body.token).expect(200);
  });

  it('ikkinchi marta yoki internetdan parol qo‘yib bo‘lmaydi', async () => {
    await http()
      .post('/api/auth/setup')
      .set('X-Forwarded-For', '203.0.113.5')
      .send(bekzod)
      .expect(403);
    await http().post('/api/auth/setup').send(bekzod).expect(201);
    await http()
      .post('/api/auth/setup')
      .send({ login: 'begona', password: 'begona-parol' })
      .expect(409);
    await http().post('/api/auth/login').send(bekzod).expect(200);
  });

  it('qisqa parol va ortiqcha maydonni rad etadi', async () => {
    const send = (body: object) => http().post('/api/auth/setup').send(body);
    await send({ ...bekzod, password: '1234567' }).expect(400);
    await send({ ...bekzod, login: '  ' }).expect(400);
    await send({ ...bekzod, id: 5 }).expect(400);
    await send({ login: 'bekzod' }).expect(400);
  });

  it('parolni ketma-ket taxmin qilib bo‘lmaydi', async () => {
    await http().post('/api/auth/setup').send(bekzod);
    const guess = () =>
      http()
        .post('/api/auth/login')
        .send({ ...bekzod, password: 'taxmin' });
    for (let i = 0; i < 10; i++) await guess().expect(401);
    await guess().expect(429);
  });

  it('`npm run admin` parolni almashtiradi va eski oynalardan chiqaradi', async () => {
    const { body } = await http().post('/api/auth/setup').send(bekzod);
    const output = execFileSync(
      process.execPath,
      [resolve(import.meta.dirname, '../dist/auth/set-admin.js')],
      { input: '\nYangi\nqisqa\nyangi-parol\n', encoding: 'utf8' },
    );
    expect(output).toContain('kamida 8 ta belgi');
    expect(output).toContain('"yangi"');
    await messages(body.token).expect(401);
    await http().post('/api/auth/login').send(bekzod).expect(401);
    await http()
      .post('/api/auth/login')
      .send({ login: 'yangi', password: 'yangi-parol' })
      .expect(200);
  });
});
