import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../../entities/user.entity';
import { UsersService } from './user.service';
import { UsersController } from './user.controller';
import { AuditLog } from 'src/entities/audit-log.entity';
import { AuthModule } from '../auth/auth.module'; // Importar AuthModule

@Module({
  imports: [
    TypeOrmModule.forFeature([User, AuditLog]),
    AuthModule, // Añadir AuthModule a las importaciones
  ],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
