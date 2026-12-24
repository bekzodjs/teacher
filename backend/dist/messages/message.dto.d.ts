export declare class CreateMessageDto {
    name: string;
    organization?: string;
    contact: string;
    subject: string;
    text: string;
    website?: string;
}
export declare class UpdateMessageDto {
    isRead: boolean;
}
