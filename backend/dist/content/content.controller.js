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
import { Body, Controller, Get, Header, HttpCode, Param, ParseIntPipe, Post, Put, UploadedFile, UseGuards, UseInterceptors, } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ThrottlerGuard } from '@nestjs/throttler';
import { AdminGuard } from '../messages/admin.guard.js';
import { SECTIONS } from './content.schema.js';
import { ContentService } from './content.service.js';
import { UploadsService } from './uploads.service.js';
const MAX_FILE_SIZE = 10 * 1024 * 1024;
let ContentController = class ContentController {
    content;
    uploads;
    constructor(content, uploads) {
        this.content = content;
        this.uploads = uploads;
    }
    findAll() {
        return this.content.findAll();
    }
    schema() {
        return SECTIONS;
    }
    update(key, body) {
        return this.content.update(key, body);
    }
    versions(key) {
        return this.content.findVersions(key);
    }
    restore(key, id) {
        return this.content.restore(key, id);
    }
    upload(file) {
        return this.uploads.save(file?.buffer);
    }
};
__decorate([
    Get('content'),
    Header('Cache-Control', 'no-cache'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ContentController.prototype, "findAll", null);
__decorate([
    Get('content/schema'),
    UseGuards(ThrottlerGuard, AdminGuard),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ContentController.prototype, "schema", null);
__decorate([
    Put('content/:key'),
    UseGuards(ThrottlerGuard, AdminGuard),
    __param(0, Param('key')),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], ContentController.prototype, "update", null);
__decorate([
    Get('content/:key/versions'),
    UseGuards(ThrottlerGuard, AdminGuard),
    __param(0, Param('key')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ContentController.prototype, "versions", null);
__decorate([
    Post('content/:key/versions/:id/restore'),
    HttpCode(200),
    UseGuards(ThrottlerGuard, AdminGuard),
    __param(0, Param('key')),
    __param(1, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number]),
    __metadata("design:returntype", void 0)
], ContentController.prototype, "restore", null);
__decorate([
    Post('uploads'),
    UseGuards(ThrottlerGuard, AdminGuard),
    UseInterceptors(FileInterceptor('file', { limits: { fileSize: MAX_FILE_SIZE, files: 1 } })),
    __param(0, UploadedFile()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ContentController.prototype, "upload", null);
ContentController = __decorate([
    Controller(),
    __metadata("design:paramtypes", [ContentService,
        UploadsService])
], ContentController);
export { ContentController };
//# sourceMappingURL=content.controller.js.map