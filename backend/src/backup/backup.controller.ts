import { Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';
import { AdminGuard } from '../messages/admin.guard.js';
import { BackupService } from './backup.service.js';

@Controller('backups')
@UseGuards(ThrottlerGuard, AdminGuard)
export class BackupController {
  constructor(private readonly backups: BackupService) {}

  @Get()
  status() {
    return this.backups.status();
  }

  @Post()
  create() {
    return this.backups.create();
  }
}
