import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Message } from './message.entity.js';

/** Yangi xabarni Telegram bot orqali yuboradi. .env da token bo'lmasa, hech narsa qilmaydi. */
@Injectable()
export class TelegramService {
  private readonly logger = new Logger(TelegramService.name);

  constructor(private readonly config: ConfigService) {}

  async notify(message: Message): Promise<void> {
    const token = this.config.get<string>('TELEGRAM_BOT_TOKEN');
    const chatId = this.config.get<string>('TELEGRAM_CHAT_ID');
    if (!token || !chatId) return;

    const text = [
      `Saytdan yangi xabar: ${message.subject}`,
      `Ism: ${message.name}`,
      ...(message.organization ? [`Tashkilot: ${message.organization}`] : []),
      `Aloqa: ${message.contact}`,
      '',
      message.text,
    ].join('\n');

    try {
      const response = await fetch(
        `https://api.telegram.org/bot${token}/sendMessage`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ chat_id: chatId, text }),
          signal: AbortSignal.timeout(10_000),
        },
      );
      if (!response.ok)
        this.logger.error(`Telegram ${response.status} qaytardi`);
    } catch (error) {
      // Xato matnida token bo'lishi mumkin, shuning uchun faqat turini yozamiz.
      this.logger.error(
        `Telegramga yuborilmadi: ${error instanceof Error ? error.name : 'xato'}`,
      );
    }
  }
}
