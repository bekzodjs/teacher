var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { randomUUID } from 'node:crypto';
import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { BadRequestException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { uploadsDir } from '../paths.js';
function extensionOf(file) {
    const start = file.toString('latin1', 0, 12);
    if (start.startsWith('\xff\xd8\xff'))
        return 'jpg';
    if (start.startsWith('\x89PNG'))
        return 'png';
    if (start.startsWith('RIFF') && start.endsWith('WEBP'))
        return 'webp';
    if (start.startsWith('%PDF-'))
        return 'pdf';
}
let UploadsService = class UploadsService {
    config;
    constructor(config) {
        this.config = config;
    }
    async save(file) {
        const extension = file && extensionOf(file);
        if (!extension)
            throw new BadRequestException('Faqat JPG, PNG, WebP yoki PDF yuklang');
        const name = `${randomUUID()}.${extension}`;
        await writeFile(join(uploadsDir(this.config), name), file);
        return { url: `/uploads/${name}` };
    }
};
UploadsService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [ConfigService])
], UploadsService);
export { UploadsService };
//# sourceMappingURL=uploads.service.js.map