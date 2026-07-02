import { Injectable, NotFoundException } from '@nestjs/common';
import { LoggerService } from './user.logger';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

interface User {
  id: number;
  name: string;
  email: string;
}

@Injectable()
export class UserService {
  private nextId = 3; 

  constructor(private readonly logger: LoggerService) {}
  
  private users: User[] = [
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Doe', email: 'jane@example.com' },
  ];

  findAllUsers(name: string = '') {
    this.logger.log('Finding all users');

    return this.users.filter((user) => 
      user.name.toLowerCase().includes(name.toLowerCase())
    );
  }

  findById(id: number) {
    this.logger.log(`Finding user by id: ${id}`);

    const user = this.users.find((user) => user.id === id);
    
    if (!user) {
      throw new NotFoundException('User not found')
    }

    return user;
  }

  createUser(dto: CreateUserDto) {
    this.logger.log('Creating user');

    const newUser: User = { id: this.nextId++, ...dto };
    this.users.push(newUser);

    this.logger.log(`All users: ${JSON.stringify(this.users)}`);
    
    return newUser;
  }

  updateUser(id: number, dto: UpdateUserDto) {
    this.logger.log(`Updating user: ${id}`);

    const index = this.users.findIndex((user) => user.id === id);
    if (index === -1) return null;

    this.users[index] = { ...this.users[index], ...dto };

    return this.users[index];
  }

  deleteUser(id: number) {
    this.logger.log(`Deleting user: ${id}`);

    const index = this.users.findIndex((user) => user.id === id);
    
    if (index === -1) {
      this.logger.log(`User with ID ${id} not found`);
      return null;
    }

    this.logger.log(`Found index to delete: ${index}`);

    const [deleted] = this.users.splice(index, 1);
    
    this.logger.log(`All users: ${JSON.stringify(this.users)}`);

    return deleted;
  }
}
