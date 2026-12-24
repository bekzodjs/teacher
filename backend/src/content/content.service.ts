import { isDeepStrictEqual } from 'node:util';
import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
  OnModuleInit,
} from '@nestjs/common';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { ContentVersion } from './content-version.entity.js';
import { ContentSection } from './content.entity.js';
import { SECTIONS } from './content.schema.js';
import { DEFAULT_CONTENT } from './default-content.js';
import {
  addVue,
  hasOldSubjects,
  moveOutOfCertificates,
  upgradeSection,
  upgradeTexts,
} from './upgrade-content.js';
import { cleanFields, type Errors } from './validate-content.js';

/** Har bo'limning shuncha oxirgi holati saqlanadi, eskilari o'chadi. */
const KEEP_VERSIONS = 30;
/** Bo'lim emas, bir martalik ish bajarilganining belgisi. Saytga va panelga chiqmaydi. */
const VUE_ADDED = 'vue-added';

@Injectable()
export class ContentService implements OnModuleInit {
  private readonly logger = new Logger(ContentService.name);
  private lastRead: ContentSection[] | undefined;

  constructor(
    @InjectRepository(ContentSection)
    private readonly sections: Repository<ContentSection>,
    @InjectRepository(ContentVersion)
    private readonly versions: Repository<ContentVersion>,
    @InjectDataSource() private readonly database: DataSource,
  ) {}

  /** Bazada yo'q bo'limlarni boshlang'ich ma'lumot bilan to'ldiradi, borlariga tegmaydi.
   * Avvalgi versiyada saqlangan bo'limlarni yangi ko'rinishga moslaydi, eskisi tarixda qoladi. */
  async onModuleInit() {
    const saved = new Set((await this.sections.find()).map(({ key }) => key));
    await this.sections.save(
      SECTIONS.filter(({ key }) => !saved.has(key)).map(({ key }) =>
        this.sections.create({ key, data: DEFAULT_CONTENT[key] }),
      ),
    );
    const all = Object.fromEntries(
      (await this.sections.find()).map(({ key, data }) => [key, data]),
    );
    // Matnlar faqat bir marta, fanlar yangilanganda almashadi.
    const isOld = hasOldSubjects(all.subjects);
    // Vue.js faqat bir marta qo'shiladi. Avvalgi versiya buni 'reviews' yozuvi bilan belgilagan.
    const isVueAdded = saved.has(VUE_ADDED) || saved.has('reviews');
    for (const [key, data] of Object.entries(moveOutOfCertificates(all))) {
      const upgraded = upgradeSection(
        key,
        isOld ? upgradeTexts(key, data) : data,
      );
      await this.replace(
        key,
        key === 'subjects' && !isVueAdded ? addVue(upgraded) : upgraded,
      );
    }
    if (!isVueAdded) await this.sections.save({ key: VUE_ADDED, data: {} });
  }

  /** Baza bir muddat javob bermasa, sayt o'chib qolmaydi: oxirgi o'qilgan ma'lumot ko'rsatiladi. */
  async findAll(): Promise<Record<string, unknown>> {
    try {
      this.lastRead = await this.sections.find();
    } catch (error) {
      if (!this.lastRead) throw error;
      this.logger.error(`Baza javob bermadi: ${String(error)}`);
    }
    const saved = this.lastRead;
    // Keyinchalik sxemaga maydon qo'shilsa, eski yozuvda u boshlang'ich qiymat bilan chiqadi.
    return Object.fromEntries(
      saved
        .filter(({ key }) => key in DEFAULT_CONTENT)
        .map(({ key, data }) => [key, { ...DEFAULT_CONTENT[key], ...data }]),
    );
  }

  /** Oxirgi o'qilgan ma'lumotning vaqti: baza javob bermaganda ham ma'lum. */
  async lastChange(): Promise<Date> {
    if (!this.lastRead) await this.findAll();
    const times = this.lastRead!.map(({ updatedAt }) => updatedAt.getTime());
    return new Date(Math.max(...times));
  }

  async update(key: string, input: unknown): Promise<Record<string, unknown>> {
    const section = SECTIONS.find((item) => item.key === key);
    if (!section) throw new NotFoundException('Bunday bo‘lim yo‘q');
    const errors: Errors = {};
    const data = cleanFields(section.fields, input, errors);
    if (Object.keys(errors).length)
      throw new BadRequestException({
        message: 'Maydonlarda xato bor',
        errors,
      });
    await this.replace(key, data);
    return data;
  }

  findVersions(key: string): Promise<ContentVersion[]> {
    return this.versions.find({ where: { key }, order: { id: 'DESC' } });
  }

  /** Avvalgi holatni qaytaradi. Hozirgisi ham tarixga tushadi, shuning uchun buni ham bekor qilsa bo'ladi. */
  async restore(key: string, id: number): Promise<Record<string, unknown>> {
    const version = await this.versions.findOneBy({ id, key });
    if (!version) throw new NotFoundException('Bunday holat topilmadi');
    const data = upgradeSection(key, version.data);
    return this.update(key, { ...DEFAULT_CONTENT[key], ...data });
  }

  private async replace(key: string, data: Record<string, unknown>) {
    const current = await this.sections.findOneBy({ key });
    if (isDeepStrictEqual(current?.data, data)) return;
    // Tarix va yangi ma'lumot birga yoziladi: biri yozilmasa, ikkinchisi ham yozilmaydi.
    await this.database.transaction(async (manager) => {
      if (current)
        await manager.save(ContentVersion, {
          key,
          data: current.data,
          replacedAt: new Date(),
        });
      await manager.save(ContentSection, { key, data });
      const old = await manager.find(ContentVersion, {
        select: { id: true },
        where: { key },
        order: { id: 'DESC' },
        skip: KEEP_VERSIONS,
        take: 100,
      });
      if (old.length)
        await manager.delete(
          ContentVersion,
          old.map(({ id }) => id),
        );
    });
  }
}
