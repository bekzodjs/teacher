import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { Throttle, ThrottlerGuard } from '@nestjs/throttler';
import { AdminGuard } from './admin.guard.js';
import { CreateMessageDto, UpdateMessageDto } from './message.dto.js';
import { MessagesService } from './messages.service.js';

// ThrottlerGuard birinchi turadi: noto'g'ri tokenlar ham chegaraga kiradi.
@Controller('messages')
@UseGuards(ThrottlerGuard)
export class MessagesController {
  constructor(private readonly messages: MessagesService) {}

  @Post()
  @Throttle({ default: { ttl: 60_000, limit: 5 } })
  async create(@Body() body: CreateMessageDto) {
    await this.messages.create(body);
    return { ok: true };
  }

  @Get()
  @UseGuards(AdminGuard)
  findAll() {
    return this.messages.findAll();
  }

  @Patch(':id')
  @UseGuards(AdminGuard)
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateMessageDto,
  ) {
    return this.messages.setRead(id, body.isRead);
  }

  @Delete(':id')
  @HttpCode(204)
  @UseGuards(AdminGuard)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.messages.remove(id);
  }
}
