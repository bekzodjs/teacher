import { Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

/** Bo'limning avvalgi holati. Har saqlashda o'zgarishdan oldingi ma'lumot shu yerga tushadi. */
@Entity('content_versions')
export class ContentVersion {
  @PrimaryGeneratedColumn()
  id: number;

  @Index()
  @Column({ type: 'varchar', length: 40 })
  key: string;

  @Column({ type: 'simple-json' })
  data: Record<string, unknown>;

  /** Shu holat yangisiga almashtirilgan vaqt. */
  @Column({ type: 'datetime' })
  replacedAt: Date;
}
