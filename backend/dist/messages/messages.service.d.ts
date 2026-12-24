import { Repository } from 'typeorm';
import { CreateMessageDto } from './message.dto.js';
import { Message } from './message.entity.js';
export declare class MessagesService {
    private readonly messages;
    constructor(messages: Repository<Message>);
    create({ website, ...data }: CreateMessageDto): Promise<void>;
    findAll(): Promise<Message[]>;
    setRead(id: number, isRead: boolean): Promise<Message>;
    remove(id: number): Promise<void>;
}
