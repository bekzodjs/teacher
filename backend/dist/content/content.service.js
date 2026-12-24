var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var ContentService_1;
import { isDeepStrictEqual } from 'node:util';
import { BadRequestException, Injectable, Logger, NotFoundException, } from '@nestjs/common';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { ContentVersion } from './content-version.entity.js';
import { ContentSection } from './content.entity.js';
import { SECTIONS } from './content.schema.js';
import { DEFAULT_CONTENT } from './default-content.js';
import { addVue, hasOldSubjects, moveOutOfCertificates, upgradeSection, upgradeTexts, } from './upgrade-content.js';
import { cleanFields } from './validate-content.js';
const KEEP_VERSIONS = 30;
const VUE_ADDED = 'vue-added';
let ContentService = ContentService_1 = class ContentService {
    sections;
    versions;
    database;
    logger = new Logger(ContentService_1.name);
    lastRead;
    constructor(sections, versions, database) {
        this.sections = sections;
        this.versions = versions;
        this.database = database;
    }
    async onModuleInit() {
        const saved = new Set((await this.sections.find()).map(({ key }) => key));
        await this.sections.save(SECTIONS.filter(({ key }) => !saved.has(key)).map(({ key }) => this.sections.create({ key, data: DEFAULT_CONTENT[key] })));
        const all = Object.fromEntries((await this.sections.find()).map(({ key, data }) => [key, data]));
        const isOld = hasOldSubjects(all.subjects);
        const isVueAdded = saved.has(VUE_ADDED) || saved.has('reviews');
        for (const [key, data] of Object.entries(moveOutOfCertificates(all))) {
            const upgraded = upgradeSection(key, isOld ? upgradeTexts(key, data) : data);
            await this.replace(key, key === 'subjects' && !isVueAdded ? addVue(upgraded) : upgraded);
        }
        if (!isVueAdded)
            await this.sections.save({ key: VUE_ADDED, data: {} });
    }
    async findAll() {
        try {
            this.lastRead = await this.sections.find();
        }
        catch (error) {
            if (!this.lastRead)
                throw error;
            this.logger.error(`Baza javob bermadi: ${String(error)}`);
        }
        const saved = this.lastRead;
        return Object.fromEntries(saved
            .filter(({ key }) => key in DEFAULT_CONTENT)
            .map(({ key, data }) => [key, { ...DEFAULT_CONTENT[key], ...data }]));
    }
    async lastChange() {
        if (!this.lastRead)
            await this.findAll();
        const times = this.lastRead.map(({ updatedAt }) => updatedAt.getTime());
        return new Date(Math.max(...times));
    }
    async update(key, input) {
        const section = SECTIONS.find((item) => item.key === key);
        if (!section)
            throw new NotFoundException('Bunday bo‘lim yo‘q');
        const errors = {};
        const data = cleanFields(section.fields, input, errors);
        if (Object.keys(errors).length)
            throw new BadRequestException({
                message: 'Maydonlarda xato bor',
                errors,
            });
        await this.replace(key, data);
        return data;
    }
    findVersions(key) {
        return this.versions.find({ where: { key }, order: { id: 'DESC' } });
    }
    async restore(key, id) {
        const version = await this.versions.findOneBy({ id, key });
        if (!version)
            throw new NotFoundException('Bunday holat topilmadi');
        const data = upgradeSection(key, version.data);
        return this.update(key, { ...DEFAULT_CONTENT[key], ...data });
    }
    async replace(key, data) {
        const current = await this.sections.findOneBy({ key });
        if (isDeepStrictEqual(current?.data, data))
            return;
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
                await manager.delete(ContentVersion, old.map(({ id }) => id));
        });
    }
};
ContentService = ContentService_1 = __decorate([
    Injectable(),
    __param(0, InjectRepository(ContentSection)),
    __param(1, InjectRepository(ContentVersion)),
    __param(2, InjectDataSource()),
    __metadata("design:paramtypes", [Repository,
        Repository,
        DataSource])
], ContentService);
export { ContentService };
//# sourceMappingURL=content.service.js.map