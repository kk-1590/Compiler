import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { ApiGatewayModule } from './api-gateway.module';
import { ConfigService } from '@nestjs/config';
import { LoggerService } from '@app/common';
import * as compression from 'compression';
import { ThrottlerGuard } from '@nestjs/throttler';

async function bootstrap() {
  const app = await NestFactory.create(ApiGatewayModule, {
    logger: new LoggerService().createLogger('api-gateway'),
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
    }),
  );

  // 👇 Global Rate Limit Guard
  // app.useGlobalGuards(new ThrottlerGuard());

  app.use(compression());

  const configService = app.get(ConfigService);
  await app.listen(configService.get('API_GTAEWAY_PORT'));
}
bootstrap();
