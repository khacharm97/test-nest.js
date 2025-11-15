import { Module, Global } from '@nestjs/common';
import { ConfigModule as NestConfigModule } from '@nestjs/config';
import { ConfigService } from './config.service';
import { ConfigValidationService } from './config-validation.service';
import * as Joi from 'joi';

@Global()
@Module({
  imports: [
    NestConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
      validationSchema: Joi.object({
        PORT: Joi.number().default(3000),
        NODE_ENV: Joi.string()
          .valid('development', 'production', 'test')
          .default('development'),
        MONGO_URI: Joi.string().default('mongodb://localhost:27017/test-nestjs'),
        TCP_AUTH_HOST: Joi.string().default('localhost'),
        TCP_AUTH_PORT: Joi.number().default(3001),
        JWT_SECRET: Joi.string().default('your-secret-key-change-in-production'),
        JWT_EXPIRES_IN: Joi.string().default('1d'),
      }),
      validationOptions: {
        allowUnknown: true,
        abortEarly: false,
      },
    }),
  ],
  providers: [ConfigService, ConfigValidationService],
  exports: [ConfigService, NestConfigModule],
})
export class ConfigModule {
  constructor(private readonly configValidationService: ConfigValidationService) {
    this.configValidationService.validate();
  }
}

