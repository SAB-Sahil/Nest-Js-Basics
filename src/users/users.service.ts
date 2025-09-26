import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { NotFoundException } from '@nestjs/common';

@Injectable()
export class UsersService {
  private users = [
    {
      id: 1,
      name: 'Sahil Borkar',
      email: 'sahil.borkar@example.com',
      role: 'admin',
    },
    {
      id: 2,
      name: 'Priya Sharma',
      email: 'priya.sharma@example.com',
      role: 'user',
    },
    {
      id: 3,
      name: 'Aman Verma',
      email: 'aman.verma@example.com',
      role: 'editor',
    },
    {
      id: 4,
      name: 'Ravi Patel',
      email: 'ravi.patel@example.com',
      role: 'moderator',
    },
    {
      id: 5,
      name: 'Neha Singh',
      email: 'neha.singh@example.com',
      role: 'user',
    },
  ];

  findAll(role?: 'INTERN' | 'ADMIN' | 'USER' | 'ENGINEER') {
    if (role) {
      const rolesArray =  this.users.filter((user) => user.role === role);

      if(rolesArray.length === 0){
        throw new NotFoundException(`No users with role ${role} found`);
      }
      return rolesArray;
    }
    return this.users;
  }

  findOne(id: Number) {
    const user = this.users.find((user) => user.id === id);
    if(!user){
      throw new NotFoundException(`User with id ${id} not found`);
    }
    return user;
  }

  createUser(user: CreateUserDto) {
    const userByHighestId = [...this.users].sort(
      (a, b) => Number(b.id) - Number(a.id),
    );
    const newUser = {
      id: userByHighestId[0].id + 1,
      ...user,
    };

    this.users.push(newUser);
    return newUser;
  }

  updateUser(id: number, updatedUser: UpdateUserDto) {
    this.users = this.users.map((user) => {
      if (user.id === id) {
        return { ...user, ...updatedUser };
      }
      return user;
    });

    return this.findOne(id);
  }

  deleteUser(id: Number) {
    const removedUser = this.findOne(id);
    this.users = this.users.filter((user) => user.id !== id);
    return removedUser;
  }
}
