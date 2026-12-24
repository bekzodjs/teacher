import type { ConfigService } from '@nestjs/config';
import { DataSource } from 'typeorm';
export declare const connect: (url: string) => Promise<DataSource>;
export declare function withPassword(url?: string, password?: string): string | undefined;
export declare function openDatabase(config: ConfigService): Promise<DataSource>;
