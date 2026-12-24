import { ConfigService } from '@nestjs/config';
export declare const backendDir: string;
export declare const siteDir: string;
export declare const siteRenderer: string;
export declare const uploadsDir: (config: ConfigService) => string;
export declare const backupDir: (config: ConfigService) => string;
export declare const imageCacheDir: (config: ConfigService) => string;
