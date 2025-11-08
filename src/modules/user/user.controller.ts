import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Body,
  Delete,
  ParseIntPipe,
  UsePipes,
  ValidationPipe,
  UseGuards, // Importar UseGuards
} from '@nestjs/common';
import { UsersService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { DeactivateUserDto } from './dto/desactivate-user.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'; // Importar JwtAuthGuard
import { RolesGuard } from '../auth/guards/roles.guard'; // Importar RolesGuard
import { Roles } from '../auth/decorators/roles.decorator'; // Importar Roles decorator
import { UserRole } from '../../entities/user.entity'; // Importar UserRole enum

@UseGuards(JwtAuthGuard, RolesGuard) // Aplicar guards a nivel de controlador
@Roles(UserRole.ADMIN) // Requerir rol ADMIN para todas las rutas en este controlador
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  /**
   * Crear usuario
   * Ejemplo JSON:
   * {
   *   "nombre": "Carlos",
   *   "apellido": "Ramírez",
   *   "nombreUsuario": "carlosr",
   *   "email": "carlos@mail.com",
   *   "contraseña": "123456",
   *   "role": "user"
   * }
   */
  @Post()
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  async create(@Body() data: CreateUserDto) {
    return await this.usersService.create(data);
  }

  /**
   * Listar todos los usuarios
   */
  @Get()
  async findAll() {
    return await this.usersService.findAll();
  }

  /**
   * Obtener un usuario por ID
   */
  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return await this.usersService.findOne(id);
  }

  /**
   * Actualizar usuario
   * Ejemplo JSON:
   * {
   *   "apellido": "Ramírez Gómez",
   *   "motivo": "Corrección de apellido"
   * }
   */
  @Patch(':id')
  @UsePipes(new ValidationPipe({ whitelist: true }))
  async update(@Param('id', ParseIntPipe) id: number, @Body() data: UpdateUserDto) {
    return await this.usersService.update(id, data);
  }

  /**
   * Desactivar usuario (solo admin)
   * Ejemplo JSON:
   * {
   *   "motivo": "Inactividad prolongada"
   * }
   */
  @Delete(':id')
  @UsePipes(new ValidationPipe({ whitelist: true }))
  async deactivate(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: DeactivateUserDto,
  ) {
    return await this.usersService.deactivate(id, data.motivo);
  }
}
