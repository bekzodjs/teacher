import { Module } from '@nestjs/common';
import { ContentModule } from '../content/content.module.js';
import { PagesController } from './pages.controller.js';
import { SiteRenderer } from './site-renderer.js';

@Module({
  imports: [ContentModule],
  controllers: [PagesController],
  providers: [SiteRenderer],
})
export class PagesModule {}
