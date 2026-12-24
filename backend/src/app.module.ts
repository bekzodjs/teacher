import { mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminSession } from './auth/admin-session.entity.js';
import { Admin } from './auth/admin.entity.js';
import { AuthModule } from './auth/auth.module.js';
import { BackupModule } from './backup/backup.module.js';
import { ContentVersion } from './content/content-version.entity.js';
import { ContentSection } from './content/content.entity.js';
import { ContentModule } from './content/content.module.js';
import { Message } from './messages/message.entity.js';
import { MessagesModule } from './messages/messages.module.js';
import { PagesModule } from './pages/pages.module.js';
import { backendDir } from './paths.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: join(backendDir, '.env'),
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const setting = config.get<string>('DATABASE_FILE', 'data/sayt.db');
        const database =
          setting === ':memory:' ? setting : resolve(backendDir, setting);
        if (database !== ':memory:')
          mkdirSync(dirname(database), { recursive: true });
        return {
          type: 'better-sqlite3' as const,
          database,
          entities: [
            Admin,
            AdminSession,
            Message,
            ContentSection,
            ContentVersion,
          ],
          // Jadvallarni entity fayllariga qarab o'zi yaratadi. Loyiha kattalashsa, migratsiyaga o'ting.
          synchronize: true,
        };
      },
    }),
    ThrottlerModule.forRoot([{ ttl: 60_000, limit: 60 }]),
    AuthModule,
    ContentModule,
    BackupModule,
    MessagesModule,
    PagesModule,
  ],
})
export class AppModule {}
