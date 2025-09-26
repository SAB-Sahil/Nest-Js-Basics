import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';

import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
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
    return this.users.Service.findAll(role);
  }

  //  GET  /users/:id
  @Get(':id')
  findOne(@Param('id') id: string) {
    return { id };
  }

  //  POST /users
  @Post()
  createUser(@Body() user: {}) {
    return user;
  }

  //  PATCH  /users/:id
  @Patch(':id')
  updateUser(@Param('id') id: string, @Body() userUpdate: {}) {
    return { id, ...userUpdate };
  }

  //   DELETE /users/:id
  @Delete(':id')
  deleteUser(@Param('id') id: string) {
    return { id };
  }
}
