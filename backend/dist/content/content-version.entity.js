var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';
let ContentVersion = class ContentVersion {
    id;
    key;
    data;
    replacedAt;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], ContentVersion.prototype, "id", void 0);
__decorate([
    Index(),
    Column({ type: 'varchar', length: 40 }),
    __metadata("design:type", String)
], ContentVersion.prototype, "key", void 0);
__decorate([
    Column({ type: 'json' }),
    __metadata("design:type", Object)
], ContentVersion.prototype, "data", void 0);
__decorate([
    Column({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], ContentVersion.prototype, "replacedAt", void 0);
ContentVersion = __decorate([
    Entity('content_versions')
], ContentVersion);
export { ContentVersion };
//# sourceMappingURL=content-version.entity.js.map