import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity('admin_sessions')
export class AdminSession {
  /** Brauzerdagi tokenning hash'i: baza nusxasi bilan panelga kirib bo'lmaydi. */
  @PrimaryColumn({ type: 'varchar', length: 64 })
  tokenHash: string;

  @Column({ type: 'timestamptz' })
  expiresAt: Date;
}
