var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ContentVersion } from './content-version.entity.js';
import { ContentController } from './content.controller.js';
import { ContentSection } from './content.entity.js';
import { ContentService } from './content.service.js';
import { UploadsService } from './uploads.service.js';
let ContentModule = class ContentModule {
};
ContentModule = __decorate([
    Module({
        imports: [TypeOrmModule.forFeature([ContentSection, ContentVersion])],
        controllers: [ContentController],
        providers: [ContentService, UploadsService],
        exports: [ContentService],
    })
], ContentModule);
export { ContentModule };
//# sourceMappingURL=content.module.js.map