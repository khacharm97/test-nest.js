import { Module } from '@nestjs/common';
import { ConfigModule } from '@config/config.module';
import { DatabaseModule } from '@core/database';
import { LoggingModule } from '@core/logging';
import { UserModule } from './user/user.module';

@Module({
  imports: [ConfigModule, DatabaseModule, LoggingModule, UserModule],
})
export class AppModule {}

