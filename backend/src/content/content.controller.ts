import {
  Body,
  Controller,
  Get,
  Header,
  HttpCode,
  Param,
  ParseIntPipe,
  Post,
  Put,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ThrottlerGuard } from '@nestjs/throttler';
import { AdminGuard } from '../messages/admin.guard.js';
import { SECTIONS } from './content.schema.js';
import { ContentService } from './content.service.js';
import { UploadsService } from './uploads.service.js';

const MAX_FILE_SIZE = 10 * 1024 * 1024;

@Controller()
export class ContentController {
  constructor(
    private readonly content: ContentService,
    private readonly uploads: UploadsService,
  ) {}

  @Get('content')
  @Header('Cache-Control', 'no-cache')
  findAll() {
    return this.content.findAll();
  }

  @Get('content/schema')
  @UseGuards(ThrottlerGuard, AdminGuard)
  schema() {
    return SECTIONS;
  }

  @Put('content/:key')
  @UseGuards(ThrottlerGuard, AdminGuard)
  update(@Param('key') key: string, @Body() body: Record<string, unknown>) {
    return this.content.update(key, body);
  }

  @Get('content/:key/versions')
  @UseGuards(ThrottlerGuard, AdminGuard)
  versions(@Param('key') key: string) {
    return this.content.findVersions(key);
  }

  @Post('content/:key/versions/:id/restore')
  @HttpCode(200)
  @UseGuards(ThrottlerGuard, AdminGuard)
  restore(@Param('key') key: string, @Param('id', ParseIntPipe) id: number) {
    return this.content.restore(key, id);
  }

  @Post('uploads')
  @UseGuards(ThrottlerGuard, AdminGuard)
  @UseInterceptors(
    FileInterceptor('file', { limits: { fileSize: MAX_FILE_SIZE, files: 1 } }),
  )
  upload(@UploadedFile() file?: { buffer: Buffer }) {
    return this.uploads.save(file?.buffer);
  }
}
