import { Module } from '@nestjs/common';
import { HealthController } from './controllers/health.controller';
import { HealthService } from './services/health.service';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ConfigService } from '@config/config.service';
import { ConfigModule } from '@config/config.module';
import { DatabaseModule } from '@core/database';

@Module({
  imports: [
    ClientsModule.registerAsync([
      {
        name: 'AUTH_SERVICE',
        imports: [ConfigModule],
        useFactory: (configService: ConfigService) => ({
          transport: Transport.TCP,
          options: {
            host: configService.getTcpAuthHost(),
            port: configService.getTcpAuthPort(),
          },
        }),
        inject: [ConfigService],
      },
    ]),
    DatabaseModule,
  ],
  controllers: [HealthController],
  providers: [HealthService],
})
export class HealthModule {}

