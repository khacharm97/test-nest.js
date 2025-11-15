import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AppModule } from './app.module';
import { ConfigService } from '@config/config.service';
import { LoggerService } from '@core/logging';

async function bootstrap() {
  const microservice = await NestFactory.createMicroservice<MicroserviceOptions>(AppModule, {
    transport: Transport.TCP,
    options: {
      host: process.env.TCP_AUTH_HOST || 'localhost',
      port: parseInt(process.env.TCP_AUTH_PORT || '3001', 10),
    },
  });

  const configService = microservice.get(ConfigService);
  const logger = microservice.get(LoggerService);
  logger.setContext('Authentication');

  await microservice.listen();
  logger.log(
    `Authentication microservice is listening on ${configService.getTcpAuthHost()}:${configService.getTcpAuthPort()}`,
  );
}

bootstrap();

