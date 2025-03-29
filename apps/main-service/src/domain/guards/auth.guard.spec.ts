import { ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../user/user.service';
import { IS_PUBLIC_KEY } from '@nnpp/decorators';
import { config } from '../../config';
import { AuthGuard } from './auth.guard';

describe('AuthGuard', () => {
  let authGuard: AuthGuard;
  let jwtService: JwtService;
  let reflector: Reflector;
  let userService: UserService;
  let mockContext: ExecutionContext;

  beforeEach(() => {
    jwtService = new JwtService({});
    reflector = new Reflector();
    userService = {
      findOrFailById: jest.fn(),
    } as unknown as UserService;

    authGuard = new AuthGuard(jwtService, reflector, userService);

    mockContext = {
      switchToHttp: jest.fn().mockReturnValue({
        getRequest: jest.fn(),
      }),
      getHandler: jest.fn(),
      getClass: jest.fn(),
    } as unknown as ExecutionContext;
  });

  it('should allow access if the route is public', async () => {
    jest.spyOn(reflector, 'getAllAndOverride').mockReturnValue(true);
    const result = await authGuard.canActivate(mockContext);
    expect(result).toBe(true);
  });

  it('should throw UnauthorizedException if no token is provided', async () => {
    jest.spyOn(reflector, 'getAllAndOverride').mockReturnValue(false);
    jest.spyOn(mockContext.switchToHttp(), 'getRequest').mockReturnValue({
      headers: {},
    });

    await expect(authGuard.canActivate(mockContext)).rejects.toThrow(
      new UnauthorizedException('Token is required'),
    );
  });

  it('should throw UnauthorizedException if the token is invalid', async () => {
    jest.spyOn(reflector, 'getAllAndOverride').mockReturnValue(false);
    jest.spyOn(mockContext.switchToHttp(), 'getRequest').mockReturnValue({
      headers: { authorization: 'Bearer invalidtoken' },
    });
    jest
      .spyOn(jwtService, 'verifyAsync')
      .mockRejectedValue(new Error('Invalid token'));

    await expect(authGuard.canActivate(mockContext)).rejects.toThrow(
      new UnauthorizedException('Token is invalid'),
    );
  });

  // it('should allow access if the token is valid and user exists', async () => {
  //   jest.spyOn(reflector, 'getAllAndOverride').mockReturnValue(false);
  //   jest.spyOn(mockContext.switchToHttp(), 'getRequest').mockReturnValue({
  //     headers: { authorization: 'Bearer validtoken' },
  //   });

  //   const mockPayload = { sub: 1 };
  //   const mockUser = { id: 1, name: 'Test User' };

  //   jest.spyOn(jwtService, 'verifyAsync').mockResolvedValue(mockPayload);
  //   jest.spyOn(userService, 'findOrFailById').mockResolvedValue(mockUser);

  //   const request = mockContext.switchToHttp().getRequest();
  //   await expect(authGuard.canActivate(mockContext)).resolves.toBe(true);
  //   expect(request.user).toEqual(mockUser);
  // });
});
