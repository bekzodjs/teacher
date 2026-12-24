import { BadRequestException, Logger, NotFoundException } from '@nestjs/common';
import type { DataSource } from 'typeorm';
import { createTestDatabase } from '../../test/setup/test-database.js';
import { connect } from '../database/open-database.js';
import { ContentVersion } from './content-version.entity.js';
import { ContentSection } from './content.entity.js';
import { SECTIONS } from './content.schema.js';
import { ContentService } from './content.service.js';
import { DEFAULT_CONTENT } from './default-content.js';

const contact = (uz: string) => ({
  ...DEFAULT_CONTENT.contact,
  title: { uz, ru: '', en: '' },
});

const test = await createTestDatabase();
afterAll(() => test.drop());

describe('ContentService', () => {
  let database: DataSource;
  let service: ContentService;

  beforeEach(async () => {
    database = await connect(test.url);
    service = new ContentService(
      database.getRepository(ContentSection),
      database.getRepository(ContentVersion),
      database,
    );
  });
  afterEach(async () => {
    await database.destroy();
    await test.empty();
  });

  const title = async () =>
    ((await service.findAll()).contact as { title: { uz: string } }).title.uz;

  it('bo‘sh bazani hamma bo‘lim bilan to‘ldiradi', async () => {
    await service.onModuleInit();
    expect(await service.findAll()).toEqual(DEFAULT_CONTENT);
  });

  it('qayta yonganda tahrirlangan bo‘limga tegmaydi', async () => {
    await service.onModuleInit();
    await service.update('contact', contact('Yangi'));
    await service.onModuleInit();
    expect(await title()).toBe('Yangi');
  });

  it('eski yozuvda yo‘q maydon boshlang‘ich qiymat bilan chiqadi', async () => {
    await database.getRepository(ContentSection).save({
      key: 'contact',
      data: { title: { uz: 'Eski', ru: '', en: '' } },
    });
    const { contact: section } = await service.findAll();
    expect(section).toEqual(contact('Eski'));
  });

  it('eski ko‘rinishdagi fanlar bir marta yangilanadi, avvalgisi tarixda qoladi', async () => {
    const item = { title: { uz: 'Matematika', ru: '', en: '' }, art: 'maths' };
    const old = { ...DEFAULT_CONTENT.subjects, items: [item] };
    await database
      .getRepository(ContentSection)
      .save({ key: 'subjects', data: old });
    await service.onModuleInit();
    await service.onModuleInit();
    const { subjects } = await service.findAll();
    expect((subjects as { items: object[] }).items[0]).toHaveProperty(
      'details.uz',
    );
    const versions = await service.findVersions('subjects');
    expect(versions.map(({ data }) => data)).toEqual([old]);
  });

  it('Vue.js avvalgi ro‘yxatga bir marta qo‘shiladi, o‘chirilsa qaytmaydi', async () => {
    const withoutVue = (
      DEFAULT_CONTENT.subjects.items as { art: string }[]
    ).filter(({ art }) => art !== 'vue');
    const saved = { ...DEFAULT_CONTENT.subjects, items: withoutVue };
    await database
      .getRepository(ContentSection)
      .save({ key: 'subjects', data: saved });
    const arts = async () =>
      (
        (await service.findAll()).subjects as { items: { art: string }[] }
      ).items.map(({ art }) => art);

    await service.onModuleInit();
    expect(await arts()).toContain('vue');
    await service.update('subjects', saved);
    await service.onModuleInit();
    expect(await arts()).not.toContain('vue');
  });

  it('olib tashlangan bo‘lim bazada qolsa ham saytga chiqmaydi, Vue.js qaytib qo‘shilmaydi', async () => {
    const sections = database.getRepository(ContentSection);
    const saved = { ...DEFAULT_CONTENT.subjects, items: [] };
    await sections.save([
      { key: 'reviews', data: { items: [] } },
      { key: 'subjects', data: saved },
    ]);
    await service.onModuleInit();
    expect(await service.findAll()).toEqual({
      ...DEFAULT_CONTENT,
      subjects: saved,
    });
    expect(await sections.existsBy({ key: 'reviews' })).toBe(true);
  });

  it('baza to‘xtab qolsa, oxirgi o‘qilgan ma’lumotni beradi', async () => {
    const logged = vi.spyOn(Logger.prototype, 'error').mockReturnValue();
    const find = vi.spyOn(database.getRepository(ContentSection), 'find');
    find.mockRejectedValueOnce(new Error('ulanish yo‘q'));
    await expect(service.findAll()).rejects.toThrow('ulanish yo‘q');
    await service.onModuleInit();
    const before = await service.findAll();
    find.mockRejectedValueOnce(new Error('ulanish yo‘q'));
    expect(await service.findAll()).toEqual(before);
    expect(logged).toHaveBeenCalledOnce();
  });

  it('noma’lum bo‘limni saqlamaydi', async () => {
    await expect(service.update('yoq', {})).rejects.toThrow(NotFoundException);
  });

  it('xato ma’lumotni saqlamaydi va qaysi maydon ekanini aytadi', async () => {
    await service.onModuleInit();
    const before = await title();
    const error = await service
      .update('contact', contact(''))
      .catch((reason: unknown) => reason);
    expect(error).toBeInstanceOf(BadRequestException);
    expect((error as BadRequestException).getResponse()).toMatchObject({
      errors: { 'title.uz': 'Bu maydonni to‘ldiring' },
    });
    expect(await title()).toBe(before);
    expect(await service.findVersions('contact')).toEqual([]);
  });

  describe('tarix', () => {
    beforeEach(() => service.onModuleInit());

    it('har saqlashda oldingi holat qoladi, yangisi birinchi turadi', async () => {
      await service.update('contact', contact('Bir'));
      await service.update('contact', contact('Ikki'));
      const versions = await service.findVersions('contact');
      expect(versions.map(({ data }) => data)).toEqual([
        contact('Bir'),
        DEFAULT_CONTENT.contact,
      ]);
    });

    it('hech narsa o‘zgarmasa, tarixga yozilmaydi', async () => {
      await service.update('contact', DEFAULT_CONTENT.contact);
      expect(await service.findVersions('contact')).toEqual([]);
    });

    it('avvalgi holatni qaytaradi, qaytarishni ham bekor qilsa bo‘ladi', async () => {
      await service.update('contact', contact('Bir'));
      await service.update('contact', contact('Ikki'));
      const [version] = await service.findVersions('contact');
      await service.restore('contact', version.id);
      expect(await title()).toBe('Bir');
      const [latest] = await service.findVersions('contact');
      expect(latest.data).toEqual(contact('Ikki'));
    });

    it('boshqa bo‘limning holatini qaytarib bo‘lmaydi', async () => {
      await service.update('contact', contact('Bir'));
      const [version] = await service.findVersions('contact');
      await expect(service.restore('hero', version.id)).rejects.toThrow(
        NotFoundException,
      );
    });

    it('30 ta oxirgi holat saqlanadi, boshqa bo‘limnikiga tegilmaydi', async () => {
      const hero = DEFAULT_CONTENT.hero;
      await service.update('hero', { ...hero, facts: [] });
      for (let i = 1; i <= 32; i++)
        await service.update('contact', contact(`Sarlavha ${i}`));
      const versions = await service.findVersions('contact');
      expect(versions).toHaveLength(30);
      expect(versions[0].data).toEqual(contact('Sarlavha 31'));
      expect(versions[29].data).toEqual(contact('Sarlavha 2'));
      expect(await service.findVersions('hero')).toHaveLength(1);
    });
  });

  it('lastChange eng oxirgi o‘zgarish vaqtini beradi', async () => {
    const sections = database.getRepository(ContentSection);
    await service.onModuleInit();
    await sections.updateAll({ updatedAt: new Date('2026-01-01T00:00:00Z') });
    const latest = new Date('2026-05-02T10:00:00Z');
    await sections.update(SECTIONS[2].key, { updatedAt: latest });
    expect(await service.lastChange()).toEqual(latest);
  });
});
