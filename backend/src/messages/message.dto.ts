import { Transform } from 'class-transformer';
import {
  IsBoolean,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

const Trim = () =>
  Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  );

export class CreateMessageDto {
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;

  @Trim()
  @IsOptional()
  @IsString()
  @MaxLength(150)
  organization?: string;

  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  contact: string;

  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  subject: string;

  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(3000)
  text: string;

  /** Odamga ko'rinmaydigan maydon. To'ldirilgan bo'lsa, xabarni bot yuborgan. */
  @IsOptional()
  @IsString()
  website?: string;
}

export class UpdateMessageDto {
  @IsBoolean()
  isRead: boolean;
}
