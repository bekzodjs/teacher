import {
  Equals,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';
import { Trim } from '../trim.js';

/** Uzunliklar content.schema.ts dagi "reviews" maydonlaridan oshmaydi, aks holda fikrni tasdiqlab bo'lmaydi. */
export class CreateReviewDto {
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(60)
  name: string;

  @Trim()
  @IsOptional()
  @IsString()
  @MaxLength(60)
  start?: string;

  @Trim()
  @IsOptional()
  @IsString()
  @MaxLength(60)
  result?: string;

  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(1000)
  text: string;

  @Trim()
  @IsOptional()
  @IsString()
  @MaxLength(100)
  contact?: string;

  /** Ism va fikr saytda chiqishiga rozilik. Busiz fikr qabul qilinmaydi. */
  @Equals(true)
  agreed: boolean;

  /** Odamga ko'rinmaydigan maydon. To'ldirilgan bo'lsa, fikrni bot yuborgan. */
  @IsOptional()
  @IsString()
  website?: string;
}
