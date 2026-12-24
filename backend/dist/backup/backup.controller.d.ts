import { BackupService } from './backup.service.js';
export declare class BackupController {
    private readonly backups;
    constructor(backups: BackupService);
    status(): Promise<import("./backup.service.js").BackupStatus>;
    create(): Promise<import("./backup.service.js").BackupStatus>;
}
