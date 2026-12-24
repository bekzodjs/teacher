import { ConflictException, UnauthorizedException } from '@nestjs/common';
import type { DataSource } from 'typeorm';
import { createTestDatabase } from '../../test/setup/test-database.js';
import { connect } from '../database/open-database.js';
import { AdminSession } from './admin-session.entity.js';
import { Admin } from './admin.entity.js';
import { AuthService } from './auth.service.js';

const DAY = 24 * 60 * 60 * 1000;

const test = await createTestDatabase();
afterAll(() => test.drop());

describe('AuthService', () => {
  let database: DataSource;
  let auth: AuthService;

  beforeEach(async () => {
    database = await connect(test.url);
    auth = new AuthService(
      database.getRepository(Admin),
      database.getRepository(AdminSession),
    );
  });
  afterEach(async () => {
    vi.useRealTimers();
    await database.destroy();
    await test.empty();
  });

  it('parol qo‘yilgach tayyor bo‘ladi va darrov kiritadi', async () => {
    expect(await auth.isReady()).toBe(false);
    const { token } = await auth.setUp('bekzod', 'uzun-parol');
    expect(await auth.isReady()).toBe(true);
    expect(await auth.isLoggedIn(token)).toBe(true);
  });

  it('bazada na parol, na token ochiq turmaydi', async () => {
    const { token } = await auth.setUp('bekzod', 'uzun-parol');
    const saved = JSON.stringify([
      await database.getRepository(Admin).find(),
      await database.getRepository(AdminSession).find(),
    ]);
    expect(saved).not.toContain('uzun-parol');
    expect(saved).not.toContain(token);
  });

  it('bir vaqtda ikki kishi qo‘ysa ham bittasi qoladi', async () => {
    const results = await Promise.allSettled([
      auth.setUp('bir', 'birinchi-parol'),
      auth.setUp('ikki', 'ikkinchi-parol'),
    ]);
    const failed = results.filter(({ status }) => status === 'rejected');
    expect(failed).toHaveLength(1);
    expect((failed[0] as PromiseRejectedResult).reason).toBeInstanceOf(
      ConflictException,
    );
    expect(await database.getRepository(Admin).count()).toBe(1);
  });

  it('baza xatosini "allaqachon qo‘yilgan" deb ko‘rsatmaydi', async () => {
    vi.spyOn(database.getRepository(Admin), 'insert').mockRejectedValue(
      new Error('disk to‘ldi'),
    );
    await expect(auth.setUp('bekzod', 'uzun-parol')).rejects.toThrow(
      'disk to‘ldi',
    );
  });

  it('faqat to‘g‘ri login va parol bilan kiritadi', async () => {
    await expect(auth.logIn('bekzod', 'uzun-parol')).rejects.toThrow(
      UnauthorizedException,
    );
    await auth.setUp('bekzod', 'uzun-parol');
    const { token } = await auth.logIn('bekzod', 'uzun-parol');
    expect(await auth.isLoggedIn(token)).toBe(true);
    for (const [login, password] of [
      ['bekzod', 'Uzun-parol'],
      ['bekzod', ''],
      ['boshqa', 'uzun-parol'],
    ])
      await expect(auth.logIn(login, password)).rejects.toThrow(
        UnauthorizedException,
      );
  });

  it('chiqish faqat shu oynani yopadi', async () => {
    const first = await auth.setUp('bekzod', 'uzun-parol');
    const second = await auth.logIn('bekzod', 'uzun-parol');
    await auth.logOut(first.token);
    expect(await auth.isLoggedIn(first.token)).toBe(false);
    expect(await auth.isLoggedIn(second.token)).toBe(true);
  });

  it('7 kundan keyin qayta kirish kerak, eskirgan yozuv o‘chadi', async () => {
    vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-12-23') });
    const { token } = await auth.setUp('bekzod', 'uzun-parol');
    vi.setSystemTime(Date.now() + 7 * DAY - 1000);
    expect(await auth.isLoggedIn(token)).toBe(true);
    vi.setSystemTime(Date.now() + 2000);
    expect(await auth.isLoggedIn(token)).toBe(false);
    await auth.logIn('bekzod', 'uzun-parol');
    expect(await database.getRepository(AdminSession).count()).toBe(1);
  });

  it('almashtirilsa, eski parol ham, eski oynalar ham ishlamaydi', async () => {
    const { token } = await auth.setUp('bekzod', 'uzun-parol');
    await auth.replace('yangi', 'yangi-parol');
    expect(await auth.isLoggedIn(token)).toBe(false);
    await expect(auth.logIn('bekzod', 'uzun-parol')).rejects.toThrow();
    expect(await auth.logIn('yangi', 'yangi-parol')).toHaveProperty('token');
  });
});
