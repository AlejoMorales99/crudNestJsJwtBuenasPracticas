import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from './entities/usuario.entity';
import { CreateUserDto } from './dto/create-usuario.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
  constructor(@InjectRepository(Usuario) private usuarioRepository: Repository<Usuario>) { }

  async createUser(createUserDto: CreateUserDto): Promise<boolean> {
    try {

      const saltRounds = 10;
      const hashedPassword = await bcrypt.hash(createUserDto.password, saltRounds);

      const usuario = this.usuarioRepository.create({
        usuario: createUserDto.userName,
        password: hashedPassword,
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

  async getUsers(): Promise<boolean | Usuario[]> {

    try {
      return await this.usuarioRepository.find();
    } catch (error) {
      console.log(error)
      return false;
    }


  }


  async getUser(id: number): Promise<Usuario | false | null> {
    try {
      const usuario = await this.usuarioRepository.findOneBy({ id: id });
      return usuario;
    } catch (error) {
      console.log(error);
      return false;
    }
  }


   async deleteUser(id: number): Promise<Usuario | false | null> {
    try {
      const deleteUsuario = await this.usuarioRepository.findOneBy({ id: id });
      return deleteUsuario;
    } catch (error) {
      console.log(error);
      return false;
    }
  }


}