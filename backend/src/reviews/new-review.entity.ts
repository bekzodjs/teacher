import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

/** O'quvchi yuborgan, admin hali ko'rib chiqmagan fikr. Tasdiqlangach, "reviews" bo'limiga o'tadi. */
@Entity('new_reviews')
export class NewReview {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 60 })
  name: string;

  @Column({ type: 'varchar', length: 60, default: '' })
  start: string;

  @Column({ type: 'varchar', length: 60, default: '' })
  result: string;

  @Column({ type: 'text' })
  text: string;

  /** Faqat admin ko'radi: fikr kimdan kelganini shu orqali tekshiradi. */
  @Column({ type: 'varchar', length: 100, default: '' })
  contact: string;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt: Date;
}
