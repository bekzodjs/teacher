import { OnApplicationBootstrap, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DataSource } from 'typeorm';
export type BackupStatus = {
    folder: string;
    count: number;
    lastAt: Date | null;
};
export declare class BackupService implements OnApplicationBootstrap, OnModuleDestroy {
    private readonly config;
    private readonly database;
    private readonly logger;
    private timer;
    private automatic;
    private last;
    constructor(config: ConfigService, database: DataSource);
    onApplicationBootstrap(): void;
    onModuleDestroy(): Promise<void>;
    status(): Promise<BackupStatus>;
    create(): Promise<BackupStatus>;
    restore(file: string): Promise<void>;
    private backupIfOld;
    private copyAll;
    private names;
}
