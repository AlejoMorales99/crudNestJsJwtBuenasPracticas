import { CanActivate, ExecutionContext, Injectable, UnauthorizedException, } from '@nestjs/common';
import { Observable } from 'rxjs';
import { CreateUserDto } from 'src/usuario/dto/create-usuario.dto';


@Injectable()
export class AutentificacionGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {


    const request = context.switchToHttp().getRequest();
    const body: CreateUserDto = request.body;
   
    if (body === null || body === undefined || body.password === "") {
      throw new UnauthorizedException('Credenciales no proporcionadas');
      
    }


    if(body.password == "alejandro123"){
      return true;
     
    }else{
      return false;
      
    }

    
  }
}
