import { Injectable, OnModuleInit } from '@nestjs/common';
import * as Joi from 'joi';

@Injectable()
export class ConfigValidationService implements OnModuleInit {
  private readonly validationSchema = Joi.object({
    PORT: Joi.number().default(3000),
    NODE_ENV: Joi.string()
      .valid('development', 'production', 'test')
      .default('development'),
    MONGO_URI: Joi.string().default('mongodb://localhost:27017/test-nestjs'),
    TCP_AUTH_HOST: Joi.string().default('localhost'),
    TCP_AUTH_PORT: Joi.number().default(3001),
    JWT_SECRET: Joi.string().default('your-secret-key-change-in-production'),
    JWT_EXPIRES_IN: Joi.string().default('1d'),
  });

  onModuleInit() {
    this.validate();
  }

  validate(): void {
    const { error, value } = this.validationSchema.validate(process.env, {
      allowUnknown: true,
      abortEarly: false,
    });

    if (error) {
      throw new Error(`Config validation error: ${error.message}`);
    }

    // Set validated values back to process.env
    Object.keys(value).forEach((key) => {
      if (process.env[key] === undefined) {
        process.env[key] = value[key];
      }
    });
  }
}

