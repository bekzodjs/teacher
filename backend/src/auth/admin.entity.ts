import { Column, Entity, PrimaryColumn } from 'typeorm';

/** Admin panelga kiradigan yagona odam. Jadvalda bitta qator turadi, id doim 1. */
@Entity('admin')
export class Admin {
  @PrimaryColumn({ type: 'int' })
  id: number;

  @Column({ type: 'varchar', length: 50 })
  login: string;

  /** "tuz:hash". Parolning o'zi hech qayerda saqlanmaydi. */
  @Column({ type: 'varchar', length: 200 })
  passwordHash: string;
}
