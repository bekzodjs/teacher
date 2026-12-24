import {
  mkdirSync,
  mkdtempSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Test } from '@nestjs/testing';
import { NestExpressApplication } from '@nestjs/platform-express';
import request from 'supertest';
import { createTestDatabase } from './setup/test-database.js';
import { BackupService } from '../src/backup/backup.service.js';
import { loadSnapshot } from '../src/database/snapshot.js';

const dir = mkdtempSync(join(tmpdir(), 'bekzod-zaxira-'));
const backups = join(dir, 'backups');
const database = await createTestDatabase();
process.env.DATABASE_URL = database.url;
process.env.UPLOADS_DIR = join(dir, 'uploads');
process.env.BACKUP_DIR = backups;
process.env.TELEGRAM_BOT_TOKEN = '';

const { AppModule } = await import('../src/app.module.js');
const { configureApp } = await import('../src/configure-app.js');
const { logIn, logInAgain } = await import('./log-in.js');

const copies = () =>
  readdirSync(backups).filter((name) => name.endsWith('.json.gz'));

describe('tarix va zaxira nusxa', () => {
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
    for (const name of readdirSync(dir))
      rmSync(join(dir, name), { recursive: true });
  });
  afterAll(async () => {
    await database.drop();
    rmSync(dir, { recursive: true });
  });

  const contact = async () => (await http().get('/api/content')).body.contact;
  const versions = async () =>
    (await http().get('/api/content/contact/versions').set(admin).expect(200))
      .body;
  const saveTitle = async (uz: string) =>
    http()
      .put('/api/content/contact')
      .set(admin)
      .send({ ...(await contact()), title: { uz, ru: '', en: '' } })
      .expect(200);

  it('avvalgi holatni qaytaradi, qaytarishning o‘zini ham bekor qilsa bo‘ladi', async () => {
    const original = await contact();
    await saveTitle('Birinchi');
    await saveTitle('Ikkinchi');
    await saveTitle('Ikkinchi'); // o'zgarish yo'q, tarixga tushmaydi
    const list = await versions();
    expect(
      list.map(
        (item: { data: { title: { uz: string } } }) => item.data.title.uz,
      ),
    ).toEqual(['Birinchi', original.title.uz]);

    const restore = (id: number) =>
      http().post(`/api/content/contact/versions/${id}/restore`).set(admin);
    await restore(list[1].id).expect(200);
    expect(await contact()).toEqual(original);

    await restore((await versions())[0].id).expect(200);
    expect((await contact()).title.uz).toBe('Ikkinchi');

    // Boshqa bo'limning holatini bu bo'limga qo'yib bo'lmaydi.
    await http()
      .post(`/api/content/person/versions/${list[0].id}/restore`)
      .set(admin)
      .expect(404);
  });

  it('faqat oxirgi 30 ta holatni saqlaydi', async () => {
    for (let i = 0; i < 33; i++) await saveTitle(`Sarlavha ${i}`);
    const list = await versions();
    expect(list).toHaveLength(30);
    expect(list[0].data.title.uz).toBe('Sarlavha 31');
  });

  it('nusxada baza ham, yuklangan fayllar ham bor', async () => {
    await saveTitle('Nusxadagi sarlavha');
    mkdirSync(join(dir, 'uploads'), { recursive: true });
    writeFileSync(join(dir, 'uploads', 'rasm.png'), 'rasm');
    const { body } = await http().post('/api/backups').set(admin).expect(201);
    expect(body.lastAt).toBeTruthy();
    expect(readdirSync(join(backups, 'uploads'))).toEqual(['rasm.png']);

    const file = join(backups, copies().sort().at(-1)!);
    const { content } = await loadSnapshot(file);
    expect(content.find(({ key }) => key === 'contact')).toHaveProperty(
      'data.title.uz',
      'Nusxadagi sarlavha',
    );
    expect(readdirSync(backups).some((name) => name.endsWith('.tmp'))).toBe(
      false,
    );

    // Hammasi o'chib ketsa ham, shu nusxadan qaytadi.
    await saveTitle('Keyingi sarlavha');
    rmSync(join(dir, 'uploads', 'rasm.png'));
    await app.get(BackupService).restore(file);
    expect((await contact()).title.uz).toBe('Nusxadagi sarlavha');
    expect(readdirSync(join(dir, 'uploads'))).toEqual(['rasm.png']);
    await http().get('/api/backups').set(admin).expect(401);
    admin = await logInAgain(app);
    await saveTitle('Tiklashdan keyin ham yozsa bo‘ladi');
  });

  it('ishga tushganda o‘zi nusxa oladi va 30 tadan ortig‘ini o‘chiradi', async () => {
    await vi.waitFor(() => expect(copies()).toHaveLength(1));
    for (let i = 0; i < 32; i++)
      writeFileSync(
        join(
          backups,
          `sayt-2020-01-01_00-00-00-${String(i).padStart(3, '0')}.json.gz`,
        ),
        '',
      );
    writeFileSync(join(backups, 'mening-faylim.json.gz'), '');
    const { body } = await http().post('/api/backups').set(admin).expect(201);
    expect(body.count).toBe(30);
    expect(copies()).toContain('mening-faylim.json.gz');
  });

  it('kirmasdan tarix va nusxalarga kirib bo‘lmaydi', async () => {
    await http().get('/api/content/contact/versions').expect(401);
    await http().post('/api/content/contact/versions/1/restore').expect(401);
    await http().get('/api/backups').expect(401);
    await http().post('/api/backups').expect(401);
  });
});
