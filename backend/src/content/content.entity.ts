import { Column, Entity, PrimaryColumn, UpdateDateColumn } from 'typeorm';

/** Saytning bitta bo'limi: "person", "certificates" va hokazo. */
@Entity('content')
export class ContentSection {
  @PrimaryColumn({ type: 'varchar', length: 40 })
  key: string;

  @Column({ type: 'json' })
  data: Record<string, unknown>;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt: Date;
}
