import { Global, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminSession } from './admin-session.entity.js';
import { Admin } from './admin.entity.js';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';

// Global: AdminGuard hamma modulda ishlatiladi va unga AuthService kerak.
@Global()
@Module({
  imports: [TypeOrmModule.forFeature([Admin, AdminSession])],
  controllers: [AuthController],
  providers: [AuthService],
  exports: [AuthService],
})
export class AuthModule {}
