import { Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
import Redis from 'ioredis';
import { getRedisConnection } from '../redis/redis.config';

export const SEVENTY_TWO_HOURS_SECONDS = 72 * 3600;

@Injectable()
export class RedisCacheService implements OnModuleDestroy {
  private readonly logger = new Logger(RedisCacheService.name);
  private readonly client: Redis | null;
  private hits = 0;
  private misses = 0;

  constructor() {
    const conn = getRedisConnection();
    this.client = new Redis({
      ...(conn as any),
      lazyConnect: true,
      maxRetriesPerRequest: 2,
    });
    this.client.on('error', (err) => {
      this.logger.warn(`Redis cache connection warning: ${err.message}`);
    });
  }

  async onModuleDestroy() {
    if (this.client) {
      await this.client.quit().catch(() => undefined);
    }
  }

  async getOrSet<T>(
    key: string,
    ttlSeconds: number,
    fetcher: () => Promise<T>
  ): Promise<{ value: T; cacheHit: boolean }> {
    if (this.client) {
      try {
        const cached = await this.client.get(key);
        if (cached) {
          this.hits += 1;
          return { value: JSON.parse(cached) as T, cacheHit: true };
        }
      } catch (err: any) {
        this.logger.warn(`Redis GET failed for ${key}: ${err.message}`);
      }
    }

    this.misses += 1;
    const fresh = await fetcher();

    if (this.client) {
      try {
        await this.client.set(key, JSON.stringify(fresh), 'EX', ttlSeconds);
      } catch (err: any) {
        this.logger.warn(`Redis SET failed for ${key}: ${err.message}`);
      }
    }

    return { value: fresh, cacheHit: false };
  }

  getStats() {
    const total = this.hits + this.misses;
    return {
      hits: this.hits,
      misses: this.misses,
      hitRate: total > 0 ? Number(((this.hits / total) * 100).toFixed(1)) : 0,
    };
  }
}
