import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ContentVersion } from './content-version.entity.js';
import { ContentController } from './content.controller.js';
import { ContentSection } from './content.entity.js';
import { ContentService } from './content.service.js';
import { UploadsService } from './uploads.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([ContentSection, ContentVersion])],
  controllers: [ContentController],
  providers: [ContentService, UploadsService],
  exports: [ContentService],
})
export class ContentModule {}
