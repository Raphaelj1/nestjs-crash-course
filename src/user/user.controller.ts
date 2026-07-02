import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Query, UseGuards } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserService } from './user.service';
import { RoleGuard } from 'src/guards/role.guard';

@Controller('user')
export class UserController {
  constructor (private readonly userService: UserService) {}


  @Get()
  getUsers(@Query('name') name: string): unknown {
    return this.userService.findAllUsers(name);
  }

  @Get(':id') // GET /user/:id
  getUserById(@Param('id', ParseIntPipe) id: number): unknown {
    return this.userService.findById(id);
  }

  @Post() // POST /user
  createUser(@Body() createUserDto: CreateUserDto) {
    return {data: createUserDto, message: 'User created successfully'}
  }

  @Put(':id') // PUT /user/:id
  updateUser(@Param('id', ParseIntPipe) id: number, @Body() updateUserDto: UpdateUserDto): unknown {
    return this.userService.updateUser(id, updateUserDto)
  }

  @Delete(':id') // DELETE /user/:id
  @UseGuards(RoleGuard)
  deleteUser(@Param('id', ParseIntPipe) id: number): unknown {
    return this.userService.deleteUser(id)
  }
}
