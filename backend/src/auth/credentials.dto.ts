import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export const MIN_PASSWORD = 8;

/** Loginda katta-kichik harf farq qilmaydi: telefon birinchi harfni o'zi kattalashtiradi. */
export const cleanLogin = (login: string) => login.trim().toLowerCase();

export class LoginDto {
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? cleanLogin(value) : value,
  )
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  login: string;

  @IsString()
  @MaxLength(200)
  password: string;
}

export class SetUpDto extends LoginDto {
  // class-validator qayta yozilgan maydonda ota klassning tekshiruvlarini hisobga olmaydi.
  @IsString()
  @MinLength(MIN_PASSWORD)
  @MaxLength(200)
  declare password: string;
}
