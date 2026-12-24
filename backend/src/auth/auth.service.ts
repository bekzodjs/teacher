import {
  createHash,
  randomBytes,
  scrypt as scryptCallback,
  timingSafeEqual,
} from 'node:crypto';
import { promisify } from 'node:util';
import {
  ConflictException,
  Injectable,
  Logger,
  OnApplicationBootstrap,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { LessThan, MoreThan, Repository } from 'typeorm';
import { AdminSession } from './admin-session.entity.js';
import { Admin } from './admin.entity.js';
import { cleanLogin, MIN_PASSWORD } from './credentials.dto.js';

const scrypt = promisify<string, string, number, Buffer>(scryptCallback);
const ADMIN_ID = 1;
const SESSION_TIME = 7 * 24 * 60 * 60 * 1000;

const hashToken = (token: string) =>
  createHash('sha256').update(token).digest('hex');

async function hashPassword(password: string) {
  const salt = randomBytes(16).toString('hex');
  return `${salt}:${(await scrypt(password, salt, 64)).toString('hex')}`;
}

async function isPassword(password: string, saved: string) {
  const [salt, hash] = saved.split(':');
  return timingSafeEqual(
    await scrypt(password, salt, 64),
    Buffer.from(hash, 'hex'),
  );
}

/** Login topilmaganda ham parol tekshiriladi: javob vaqtidan loginni bilib bo'lmaydi. */
const NOBODY = await hashPassword(randomBytes(16).toString('hex'));

@Injectable()
export class AuthService implements OnApplicationBootstrap {
  constructor(
    @InjectRepository(Admin) private readonly admins: Repository<Admin>,
    @InjectRepository(AdminSession)
    private readonly sessions: Repository<AdminSession>,
  ) {}

  /** Terminali yo'q hosting uchun: birinchi login va parol ADMIN_LOGIN, ADMIN_PASSWORD dan olinadi.
   * Parol qo'yilgan bo'lsa, tegmaydi. */
  async onApplicationBootstrap() {
    const { ADMIN_LOGIN: login, ADMIN_PASSWORD: password } = process.env;
    if (!login || !password || (await this.isReady())) return;
    if (password.length < MIN_PASSWORD || password.length > 200) {
      new Logger('Admin').error(
        `ADMIN_PASSWORD kamida ${MIN_PASSWORD} ta belgi bo'lsin`,
      );
      return;
    }
    await this.replace(cleanLogin(login), password);
  }

  /** Login va parol qo'yilganmi? */
  isReady() {
    return this.admins.existsBy({ id: ADMIN_ID });
  }

  /** Birinchi login va parol. Bor bo'lsa, almashtirmaydi. */
  async setUp(login: string, password: string) {
    const passwordHash = await hashPassword(password);
    try {
      await this.admins.insert({ id: ADMIN_ID, login, passwordHash });
    } catch (error) {
      if (await this.isReady())
        throw new ConflictException("Login va parol allaqachon qo'yilgan");
      throw error;
    }
    return this.openSession();
  }

  /** Login va parolni almashtiradi va hamma ochiq oynalardan chiqaradi. */
  async replace(login: string, password: string) {
    const passwordHash = await hashPassword(password);
    await this.admins.save({ id: ADMIN_ID, login, passwordHash });
    await this.sessions.clear();
  }

  async logIn(login: string, password: string) {
    const admin = await this.admins.findOneBy({ id: ADMIN_ID, login });
    const correct = await isPassword(password, admin?.passwordHash ?? NOBODY);
    if (!admin || !correct)
      throw new UnauthorizedException("Login yoki parol noto'g'ri");
    return this.openSession();
  }

  async logOut(token: string) {
    await this.sessions.delete({ tokenHash: hashToken(token) });
  }

  isLoggedIn(token: string) {
    return this.sessions.existsBy({
      tokenHash: hashToken(token),
      expiresAt: MoreThan(new Date()),
    });
  }

  private async openSession() {
    const token = randomBytes(32).toString('hex');
    await this.sessions.delete({ expiresAt: LessThan(new Date()) });
    await this.sessions.insert({
      tokenHash: hashToken(token),
      expiresAt: new Date(Date.now() + SESSION_TIME),
    });
    return { token };
  }
}
