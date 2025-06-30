// global-rate-limit.guard.ts
import {
  Injectable,
  CanActivate,
  ExecutionContext,
} from '@nestjs/common';
import { RateLimiterRedis } from 'rate-limiter-flexible';
import Redis from 'ioredis';
import { HttpException, HttpStatus } from '@nestjs/common';


// Create Redis client (adjust host/port if needed)


const redisClient = new Redis({
  host: 'redis',      // 👈 MUST match the docker-compose service name
  port: 6379,
});


const rateLimiter = new RateLimiterRedis({
  storeClient: redisClient,
  keyPrefix: 'global_rate_limit',
  points: 700,     // Max 700 requests
  duration: 1,     // Per second
});

@Injectable()
export class GlobalRateLimitGuard implements CanActivate {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    try {
      await rateLimiter.consume('global'); // shared global key
      return true;
    } catch {
      throw new HttpException('Rate limit exceeded: Max 700 RPS', HttpStatus.TOO_MANY_REQUESTS);

    }
  }
}
