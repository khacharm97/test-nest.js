import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { UserRepository } from '../repositories/user.repository';
import { RegisterUserDto } from '@common/dto';
import { UserRto } from '@common/rto';
import { RpcException } from '@nestjs/microservices';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';

@Injectable()
export class UserService {
  constructor(
    private readonly userRepository: UserRepository,
    @Inject(CACHE_MANAGER) private readonly cacheManager: Cache,
  ) {}

  async register(registerDto: RegisterUserDto): Promise<UserRto> {
    const existingUser = await this.userRepository.findByEmail(registerDto.email);
    if (existingUser) {
      throw new RpcException({ statusCode: 400, message: 'User with this email already exists' });
    }

    const hashedPassword = await bcrypt.hash(registerDto.password, 10);
    const user = await this.userRepository.create({
      email: registerDto.email,
      password: hashedPassword,
      fullName: registerDto.fullName,
    });
    await this.cacheManager.del('users:all');
    return this.mapToRto(user);
  }

  async findAll(): Promise<UserRto[]> {
    const cacheKey = 'users:all';
    const cached = await this.cacheManager.get<UserRto[]>(cacheKey);
    if (cached) {
      return cached;
    }
    const users = await this.userRepository.findAll();
    const result = users.map((user) => this.mapToRto(user));
    await this.cacheManager.set(cacheKey, result, 10);
    return result;
  }

  async validateUser(email: string, password: string): Promise<UserRto> {
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return this.mapToRto(user);
  }

  async findById(id: string): Promise<UserRto | null> {
    const user = await this.userRepository.findById(id);
    return user ? this.mapToRto(user) : null;
  }

  private mapToRto(user: any): UserRto {
    return {
      id: user._id.toString(),
      email: user.email,
      fullName: user.fullName,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}

