import { CreateMessageDto, UpdateMessageDto } from './message.dto.js';
import { MessagesService } from './messages.service.js';
export declare class MessagesController {
    private readonly messages;
    constructor(messages: MessagesService);
    create(body: CreateMessageDto): Promise<{
        ok: boolean;
    }>;
    findAll(): Promise<import("./message.entity.js").Message[]>;
    update(id: number, body: UpdateMessageDto): Promise<import("./message.entity.js").Message>;
    remove(id: number): Promise<void>;
}
