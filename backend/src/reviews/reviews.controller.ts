import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Post,
  UseGuards,
} from '@nestjs/common';
import { Throttle, ThrottlerGuard } from '@nestjs/throttler';
import { AdminGuard } from '../messages/admin.guard.js';
import { CreateReviewDto } from './review.dto.js';
import { ReviewsService } from './reviews.service.js';

@Controller('reviews')
@UseGuards(ThrottlerGuard)
export class ReviewsController {
  constructor(private readonly reviews: ReviewsService) {}

  /** Bir sinf bitta Wi-Fi'dan birga yozishi mumkin, shuning uchun chegara xabarlarnikidan kengroq. */
  @Post()
  @Throttle({ default: { ttl: 60_000, limit: 20 } })
  async create(@Body() body: CreateReviewDto) {
    await this.reviews.create(body);
    return { ok: true };
  }

  @Get()
  @UseGuards(AdminGuard)
  findAll() {
    return this.reviews.findAll();
  }

  @Post(':id/approve')
  @UseGuards(AdminGuard)
  approve(@Param('id', ParseIntPipe) id: number) {
    return this.reviews.approve(id);
  }

  @Delete(':id')
  @HttpCode(204)
  @UseGuards(AdminGuard)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.reviews.remove(id);
  }
}
