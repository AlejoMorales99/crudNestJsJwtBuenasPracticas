import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from './entities/usuario.entity';
import { CreateUserDto } from './dto/create-usuario.dto';

@Injectable()
export class UserService {
  constructor(@InjectRepository(Usuario) private usuarioRepository: Repository<Usuario>) {}

  async createUser(createUserDto: CreateUserDto): Promise<boolean> {
    try {
      const usuario = this.usuarioRepository.create({
        usuario: createUserDto.userName,
        password: createUserDto.password,
        correo: createUserDto.email,
        edad: createUserDto.age,
      });
      await this.usuarioRepository.save(usuario);
      return true;
    } catch (error) {
      console.error(error);
      return false;
    }
  }

  async getUsers() : Promise<boolean | Usuario[]>   {

    try {
      return await this.usuarioRepository.find();
    } catch (error) {
      console.log(error)
      return false;
    }

    
  }
}