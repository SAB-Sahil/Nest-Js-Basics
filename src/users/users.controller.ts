import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  ParseIntPipe,
  ValidationPipe
} from '@nestjs/common';

import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}
  /* 
        GET  /users
        POST /users
        GET  /users/:id
        PATCH  /users/:id
        DELETE /users/:id
    */

  //  GET  /users

  //   @Get()
  //   findAll() {
  //     return [];
  //   }

  //   For query
  // /users?role=value
  @Get()
  findAll(@Query('role') role?: 'INTERN' | 'ADMIN' | 'USER' | 'ENGINEER') {
    return this.usersService.findAll(role);
  }

  //  GET  /users/:id
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    // return this.usersService.findOne(Number(id));
    // OR
    return this.usersService.findOne(id);
  }

  //  POST /users
  @Post()
  createUser(
    @Body(ValidationPipe)
    user: CreateUserDto,
  ) {
    return this.usersService.createUser(user);
  }

  //  PATCH  /users/:id
  @Patch(':id')
  updateUser(
    @Param('id', ParseIntPipe) id: number,
    @Body(ValidationPipe)
    userUpdate: UpdateUserDto,
  ) {
    return this.usersService.updateUser(id, userUpdate);
  }

  //   DELETE /users/:id
  @Delete(':id')
  deleteUser(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.deleteUser(id);
  }
}
