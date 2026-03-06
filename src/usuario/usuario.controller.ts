import { Controller, Get, Post, Body, HttpCode, InternalServerErrorException, NotFoundException, Param, ParseIntPipe, Delete } from '@nestjs/common';
import { UserService } from './usuario.service';
import { CreateUserDto } from './dto/create-usuario.dto';
import { Usuario } from './entities/usuario.entity';

@Controller('user/')

export class UserController {
  constructor(private readonly userService: UserService) { }

  @Post("createUser")
  @HttpCode(201)
  async createUser(@Body() createUserDto: CreateUserDto): Promise<string> {
    const result = await this.userService.createUser(createUserDto);
    if (result) {
      return "Se creo el usuario con exito"
    } else {
      throw new InternalServerErrorException('Error al crear el usuario');
    }

  }

  @HttpCode(200)
  @Get('getUsers')
  async getUsers(): Promise<Usuario[] | boolean> {

    const users = await this.userService.getUsers();
    if (!users) {
      throw new InternalServerErrorException('Error al obtener los usuarios');
    }
    return users;
  }



  @HttpCode(200)
  @Get('getUser/:id')
  async getUser(@Param('id', ParseIntPipe) id: number): Promise<Usuario | null | boolean> {

    const user = await this.userService.getUser(id);

    if (user === null) {
      throw new NotFoundException(`No existe un usuario con el ID ${id}`); // 👈 404
    }


    if (user === false) {
      throw new InternalServerErrorException('Error al obtener el usuario');
    }
    return user;
  }


  @HttpCode(200)
  @Delete('deleteUser/:id')
  async deleteUser(@Param('id', ParseIntPipe) id: number): Promise<Usuario | null | boolean> {

    const userDelete = await this.userService.getUser(id);

    if (userDelete === null) {
      throw new NotFoundException(`No existe un usuario con el ID ${id}`); // 👈 404
    }


    if (userDelete === false) {
      throw new InternalServerErrorException('Error al obtener el usuario');
    }
    return userDelete;
  }




}


