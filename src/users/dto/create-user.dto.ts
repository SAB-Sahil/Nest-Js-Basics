import { IsEmail, IsEnum, IsNotEmpty, IsString } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;

  @IsEnum(['INTERN', 'ADMIN', 'USER', 'ENGINEER'], {
    message: 'Valid roles are INTERN , ADMIN , USER , ENGINEER',
  })
  role: 'INTERN' | 'ADMIN' | 'USER' | 'ENGINEER';
}
