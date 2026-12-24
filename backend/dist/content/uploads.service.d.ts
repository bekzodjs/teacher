import { ConfigService } from '@nestjs/config';
export declare class UploadsService {
    private readonly config;
    constructor(config: ConfigService);
    save(file: Buffer | undefined): Promise<{
        url: string;
    }>;
}
