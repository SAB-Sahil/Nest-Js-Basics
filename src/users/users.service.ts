import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  private users = [
    {
      id: '1',
      name: 'Sahil Borkar',
      email: 'sahil.borkar@example.com',
      role: 'admin',
    },
    {
      id: '2',
      name: 'Priya Sharma',
      email: 'priya.sharma@example.com',
      role: 'user',
    },
    {
      id: '3',
      name: 'Aman Verma',
      email: 'aman.verma@example.com',
      role: 'editor',
    },
    {
      id: '4',
      name: 'Ravi Patel',
      email: 'ravi.patel@example.com',
      role: 'moderator',
    },
    {
      id: '5',
      name: 'Neha Singh',
      email: 'neha.singh@example.com',
      role: 'user',
    },
  ];

  findAll(role?: 'INTERN' | 'ADMIN' | 'USER' | 'ENGINEER') {
    if (role) {
      return this.users.filter((user) => user.role === role);
    }
    return this.users;
  }

  
}
