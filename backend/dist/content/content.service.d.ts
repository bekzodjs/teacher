import { OnModuleInit } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { ContentVersion } from './content-version.entity.js';
import { ContentSection } from './content.entity.js';
export declare class ContentService implements OnModuleInit {
    private readonly sections;
    private readonly versions;
    private readonly database;
    private readonly logger;
    private lastRead;
    constructor(sections: Repository<ContentSection>, versions: Repository<ContentVersion>, database: DataSource);
    onModuleInit(): Promise<void>;
    findAll(): Promise<Record<string, unknown>>;
    lastChange(): Promise<Date>;
    update(key: string, input: unknown): Promise<Record<string, unknown>>;
    findVersions(key: string): Promise<ContentVersion[]>;
    restore(key: string, id: number): Promise<Record<string, unknown>>;
    private replace;
}
