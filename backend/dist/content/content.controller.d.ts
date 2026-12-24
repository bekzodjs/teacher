import { ContentService } from './content.service.js';
import { UploadsService } from './uploads.service.js';
export declare class ContentController {
    private readonly content;
    private readonly uploads;
    constructor(content: ContentService, uploads: UploadsService);
    findAll(): Promise<Record<string, unknown>>;
    schema(): import("./content.schema.js").Section[];
    update(key: string, body: Record<string, unknown>): Promise<Record<string, unknown>>;
    versions(key: string): Promise<import("./content-version.entity.js").ContentVersion[]>;
    restore(key: string, id: number): Promise<Record<string, unknown>>;
    upload(file?: {
        buffer: Buffer;
    }): Promise<{
        url: string;
    }>;
}
