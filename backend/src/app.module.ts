import { join } from 'node:path';
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module.js';
import { BackupModule } from './backup/backup.module.js';
import { ContentModule } from './content/content.module.js';
import { openDatabase } from './database/open-database.js';
import { MessagesModule } from './messages/messages.module.js';
import { PagesModule } from './pages/pages.module.js';
import { backendDir } from './paths.js';
import { ReviewsModule } from './reviews/reviews.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: join(backendDir, '.env'),
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      // Baza sozlamalari openDatabase ichida: u tayyor ulanishni qaytaradi.
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        config,
        retryAttempts: 3,
      }),
      dataSourceFactory: (options) =>
        openDatabase((options as unknown as { config: ConfigService }).config),
    }),
    ThrottlerModule.forRoot([{ ttl: 60_000, limit: 60 }]),
    AuthModule,
    ContentModule,
    BackupModule,
    MessagesModule,
    ReviewsModule,
    PagesModule,
  ],
})
export class AppModule {}
