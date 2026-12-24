import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ContentService } from '../content/content.service.js';
import { NewReview } from './new-review.entity.js';
import { CreateReviewDto } from './review.dto.js';

/** O'quvchi bir tilda yozadi. Tarjimasini admin qo'shadi, ungacha hamma tilda shu matn chiqadi. */
const untranslated = (uz: string) => ({ uz, ru: '', en: '' });

@Injectable()
export class ReviewsService {
  constructor(
    @InjectRepository(NewReview)
    private readonly reviews: Repository<NewReview>,
    private readonly content: ContentService,
  ) {}

  async create(review: CreateReviewDto): Promise<void> {
    if (review.website) return;
    const { name, start, result, text, contact } = review;
    await this.reviews.save(
      this.reviews.create({ name, start, result, text, contact }),
    );
  }

  findAll(): Promise<NewReview[]> {
    return this.reviews.find({ order: { id: 'DESC' } });
  }

  /** Fikrni saytga chiqaradi va bo'limning yangi holatini qaytaradi. */
  async approve(id: number): Promise<Record<string, unknown>> {
    const review = await this.reviews.findOneBy({ id });
    if (!review) throw new NotFoundException('Fikr topilmadi');
    const { reviews } = (await this.content.findAll()) as {
      reviews: { items: unknown[] };
    };
    const saved = await this.content.update('reviews', {
      ...reviews,
      items: [
        ...reviews.items,
        {
          name: review.name,
          about: untranslated(''),
          start: untranslated(review.start),
          result: untranslated(review.result),
          text: untranslated(review.text),
          image: '',
        },
      ],
    });
    await this.reviews.delete(id);
    return saved;
  }

  async remove(id: number): Promise<void> {
    const { affected } = await this.reviews.delete(id);
    if (!affected) throw new NotFoundException('Fikr topilmadi');
  }
}
