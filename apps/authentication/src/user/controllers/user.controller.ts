import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { UserService } from '../services/user.service';
import { RegisterUserDto, LoginUserDto } from '@common/dto';
import { UserRto, LoginResponseRto } from '@common/rto';
import { MESSAGE_PATTERNS } from '@common/constants';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@config/config.service';

@Controller()
export class UserController {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  @MessagePattern(MESSAGE_PATTERNS.AUTH.REGISTER_USER)
  async register(@Payload() registerDto: RegisterUserDto): Promise<UserRto> {
    return this.userService.register(registerDto);
  }

  @MessagePattern(MESSAGE_PATTERNS.AUTH.GET_USERS)
  async getUsers(): Promise<UserRto[]> {
    return this.userService.findAll();
  }

  @MessagePattern(MESSAGE_PATTERNS.AUTH.LOGIN)
  async login(@Payload() loginDto: LoginUserDto): Promise<LoginResponseRto> {
    const user = await this.userService.validateUser(loginDto.email, loginDto.password);
    const payload = { email: user.email, sub: user.id };
    const accessToken = this.jwtService.sign(payload, {
      secret: this.configService.getJwtSecret(),
      expiresIn: this.configService.getJwtExpiresIn(),
    });

    return {
      accessToken,
      user,
    };
  }

  @MessagePattern(MESSAGE_PATTERNS.AUTH.HEALTH_CHECK)
  async healthCheck(): Promise<{ status: string }> {
    return { status: 'ok' };
  }
}

