import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ThrottlerModule, ThrottlerModuleOptions } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerGuard } from '@nestjs/throttler';

import { SubmissionModule } from './submission/submission.module';
import { CheckStatusModule } from './status/status.module';
import { DatabaseModule, RedisModule } from '@app/common';
import { RequestMiddleware } from './api-gateway.middleware';
import { GlobalRateLimitGuard } from './guards/global-rate-limit.guard';

import * as Joi from 'joi';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: Joi.object({
        API_GTAEWAY_PORT: Joi.number().required(),
        REDIS_URL: Joi.string().required(),
        REDIS_TTL: Joi.number().required(),
        // THROTTLE_TTL: Joi.number().default(60),
        // THROTTLE_LIMIT: Joi.number().default(10),
      }),
    }),

  //   ThrottlerModule.forRootAsync({
  //     imports: [ConfigModule],
  //     inject: [ConfigService],
  //      useFactory: (configService: ConfigService) => ({
  //   ttl: configService.get<number>('THROTTLE_TTL') || 60,
  //   limit: configService.get<number>('THROTTLE_LIMIT') || 10,
  // }),
    // }),

    SubmissionModule,
    CheckStatusModule,
    DatabaseModule,
    RedisModule.register(),
  ],
  providers: [
    RequestMiddleware,
    // {
    //   provide: APP_GUARD,
    //   useClass: GlobalRateLimitGuard,

    // },
  ],
})
export class ApiGatewayModule {}
