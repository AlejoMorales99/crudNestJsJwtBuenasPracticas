import { IsString, IsNotEmpty, IsEmail, IsNumber, Min, Max } from 'class-validator';

export class CreateUserDto {

  
  @IsString()
  @IsNotEmpty()
  userName: string;

  @IsString()
  @IsNotEmpty()
  password: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;


  @IsNumber()
  @Min(18)
  @Max(100)
  age: number;
}
