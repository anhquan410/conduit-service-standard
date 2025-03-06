import { Body, Controller, Get, Post } from '@nestjs/common';
import { UserService } from './user.service';
import { RequestCreateUserDto } from './dto/create-user.dto';
import { ApiOperationDecorator, Public } from '@nnpp/decorators';
import { UserResponseWrapperDto } from './dto/user.response.dto';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Identity } from '@nnpp/decorators/identity.decorator';
import { User } from '@prisma/client';
import { RequestLoginDto } from './dto/login.dto';

@ApiBearerAuth()
@ApiTags('User')
@Controller()
export class UserController {
  constructor(private userService: UserService) {}

  @ApiOperationDecorator({
    operationId: 'createUser',
    summary: 'Create a new user',
    description: 'Create a new user',
    type: UserResponseWrapperDto,
  })
  @Public()
  @Post('/users')
  async createUser(@Body() data: RequestCreateUserDto) {
    const user = await this.userService.createUser(data.user);
    const token = await this.userService.generateJwt(user);

    return new UserResponseWrapperDto(user, token);
  }

  @ApiOperationDecorator({
    operationId: 'login',
    summary: 'Login',
    description: 'Login',
    type: UserResponseWrapperDto,
  })
  @Public()
  @Post('/users/login')
  async login(@Body() data: RequestLoginDto) {
    const user = await this.userService.login(data.user);
    const token = await this.userService.generateJwt(user);

    return new UserResponseWrapperDto(user, token);
  }

  @ApiOperationDecorator({
    operationId: 'getCurrentUser',
    summary: 'Get current user',
    description: 'Get current user',
    type: UserResponseWrapperDto,
  })
  @Get('/user')
  async getMe(@Identity() user: User) {
    const token = await this.userService.generateJwt(user);
    return new UserResponseWrapperDto(user, token);
  }
}
