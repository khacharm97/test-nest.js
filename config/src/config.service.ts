import { Injectable } from '@nestjs/common';
import { ConfigService as NestConfigService } from '@nestjs/config';
import { IConfig } from './config.interface';

@Injectable()
export class ConfigService {
  private readonly config: IConfig;

  constructor(private readonly nestConfigService: NestConfigService) {
    this.config = {
      port: this.nestConfigService.get<number>('PORT', 3000),
      nodeEnv: this.nestConfigService.get<string>('NODE_ENV', 'development'),
      mongo: {
        uri: this.nestConfigService.get<string>(
          'MONGO_URI',
          'mongodb://localhost:27017/test-nestjs',
        ),
      },
      tcp: {
        auth: {
          host: this.nestConfigService.get<string>('TCP_AUTH_HOST', 'localhost'),
          port: this.nestConfigService.get<number>('TCP_AUTH_PORT', 3001),
        },
      },
      jwt: {
        secret: this.nestConfigService.get<string>(
          'JWT_SECRET',
          'your-secret-key-change-in-production',
        ),
        expiresIn: this.nestConfigService.get<string>('JWT_EXPIRES_IN', '1d'),
      },
    };
  }

  get(): IConfig {
    return this.config;
  }

  getPort(): number {
    return this.config.port;
  }

  getNodeEnv(): string {
    return this.config.nodeEnv;
  }

  getMongoUri(): string {
    return this.config.mongo.uri;
  }

  getTcpAuthHost(): string {
    return this.config.tcp.auth.host;
  }

  getTcpAuthPort(): number {
    return this.config.tcp.auth.port;
  }

  getJwtSecret(): string {
    return this.config.jwt.secret;
  }

  getJwtExpiresIn(): string {
    return this.config.jwt.expiresIn;
  }
}

