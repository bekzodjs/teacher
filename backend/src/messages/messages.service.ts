import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateMessageDto } from './message.dto.js';
import { Message } from './message.entity.js';
import { TelegramService } from './telegram.service.js';

@Injectable()
export class MessagesService {
  constructor(
    @InjectRepository(Message) private readonly messages: Repository<Message>,
    private readonly telegram: TelegramService,
  ) {}

  async create({ website, ...data }: CreateMessageDto): Promise<void> {
    if (website) return;
    const message = await this.messages.save(this.messages.create(data));
    // Xabar bazada saqlandi, shuning uchun mehmon Telegram javobini kutmaydi.
    void this.telegram.notify(message);
  }

  findAll(): Promise<Message[]> {
    return this.messages.find({ order: { id: 'DESC' } });
  }

  async setRead(id: number, isRead: boolean): Promise<Message> {
    const message = await this.messages.findOneBy({ id });
    if (!message) throw new NotFoundException('Xabar topilmadi');
    message.isRead = isRead;
    return this.messages.save(message);
  }

  async remove(id: number): Promise<void> {
    const { affected } = await this.messages.delete(id);
    if (!affected) throw new NotFoundException('Xabar topilmadi');
  }
}
