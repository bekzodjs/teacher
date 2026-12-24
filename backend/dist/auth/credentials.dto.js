var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';
export const MIN_PASSWORD = 8;
export const cleanLogin = (login) => login.trim().toLowerCase();
export class LoginDto {
    login;
    password;
}
__decorate([
    Transform(({ value }) => typeof value === 'string' ? cleanLogin(value) : value),
    IsString(),
    IsNotEmpty(),
    MaxLength(50),
    __metadata("design:type", String)
], LoginDto.prototype, "login", void 0);
__decorate([
    IsString(),
    MaxLength(200),
    __metadata("design:type", String)
], LoginDto.prototype, "password", void 0);
export class SetUpDto extends LoginDto {
}
__decorate([
    IsString(),
    MinLength(MIN_PASSWORD),
    MaxLength(200),
    __metadata("design:type", String)
], SetUpDto.prototype, "password", void 0);
//# sourceMappingURL=credentials.dto.js.map