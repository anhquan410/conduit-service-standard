import {
  Injectable,
  Logger,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { DatabaseService } from '@nnpp/database';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from '@prisma/client';
import { JwtService } from '@nestjs/jwt';
import { config } from '../../config';
import { LoginDto } from './dto/login.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { NNPPPostmarkService } from '@nnpp/nnpp-postmark';
import { emailTemplateMapper } from '../../common/constant';

@Injectable()
export class UserService {
  private readonly logger: Logger;

  constructor(
    private readonly databaseService: DatabaseService,
    private readonly jwtService: JwtService,
    private readonly nnppPostmarkService: NNPPPostmarkService,
  ) {
    this.logger = new Logger(UserService.name);
  }

  async createUser(data: CreateUserDto) {
    const [foundUserByEmail, foundUserByUsername] = await Promise.all([
      this.findByEmail(data.email),
      this.findByUsername(data.username),
    ]);

    if (foundUserByEmail || foundUserByUsername) {
      throw new UnprocessableEntityException('User already exists');
    }

    const newUser = await this.databaseService.user.create({
      data: {
        email: data.email,
        username: data.username,
        password: data.password,
      },
    });

    try {
      await this.nnppPostmarkService.sendTemplateEmail(
        emailTemplateMapper.WELCOME_TEMPLATE,
        {
          username: newUser.username,
          login_url: 'https://conduit.social/login',
        },
        newUser.email,
        'van.pho@coachingworkspace.io',
      );

      this.logger.log(`[createUser] Email sent to ${newUser.email}`);
    } catch (error) {
      this.logger.error(
        `[createUser] Error sending email to ${newUser.email}`,
        error,
      );
      throw error;
    }

    return newUser;
  }

  async login(data: LoginDto) {
    const foundUser = await this.findByEmail(data.email);
    if (!foundUser) {
      throw new NotFoundException('User not found');
    }

    if (foundUser.password !== data.password) {
      throw new UnprocessableEntityException('Invalid password');
    }

    return foundUser;
  }

  async updateUserById(userId: number, data: UpdateUserDto) {
    const foundUser = await this.findById(userId);
    if (!foundUser) {
      this.logger.warn(`User not found: ${userId}`);
      throw new UnprocessableEntityException('User not found');
    }

    if (data.username) {
      const foundUserByUsername = await this.findByUsername(data.username);
      if (foundUserByUsername) {
        throw new UnprocessableEntityException('Username already exists');
      }
    }

    return this.databaseService.user.update({
      where: { id: userId },
      data: {
        username: data.username,
        password: data.password,
        bio: data.bio,
        image: data.image,
      },
    });
  }

  async findByEmail(email: string) {
    return await this.databaseService.user.findUnique({
      where: { email },
    });
  }

  async findByUsername(username: string) {
    return await this.databaseService.user.findUnique({
      where: { username },
    });
  }

  async findById(id: number) {
    return this.databaseService.user.findUnique({
      where: { id },
    });
  }

  async findOrFailById(id: number) {
    const user = await this.findById(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  generateJwt(user: User) {
    return this.jwtService.signAsync({
      iss: config.jwt.issuer,
      sub: user.id,
    });
  }
}
