import { Logger } from '@nestjs/common';
import { PrismaClient } from '@repo/database';

const logger = new Logger('PrismaResilience');

const TRANSIENT_PRISMA_CODES = new Set(['P1001', 'P1002', 'P1008', 'P1017', 'P2024']);
const TRANSIENT_MESSAGE_RE =
  /Can't reach database server|Server has closed the connection|Timed out fetching a new connection|Connection reset|ECONNRESET|ETIMEDOUT|EAI_AGAIN/i;

export function buildResilientDatabaseUrl(rawUrl?: string): string | undefined {
  if (!rawUrl) return rawUrl;
  try {
    const parsed = new URL(rawUrl);
    if (!parsed.protocol.startsWith('postgres')) {
      return rawUrl;
    }

    if (!parsed.searchParams.has('connect_timeout')) {
      parsed.searchParams.set('connect_timeout', '30');
    }
    if (!parsed.searchParams.has('pool_timeout')) {
      parsed.searchParams.set('pool_timeout', '30');
    }

    const host = parsed.hostname.toLowerCase();
    if (host.endsWith('.supabase.com') || host.endsWith('.supabase.co')) {
      if (!parsed.searchParams.has('sslmode')) {
        parsed.searchParams.set('sslmode', 'require');
      }
      if (!parsed.searchParams.has('connection_limit')) {
        parsed.searchParams.set('connection_limit', '5');
      }
      if (parsed.port === '6543' && !parsed.searchParams.has('pgbouncer')) {
        parsed.searchParams.set('pgbouncer', 'true');
      }
    }

    return parsed.toString();
  } catch {
    return rawUrl;
  }
}

export function isTransientPrismaConnectionError(error: unknown): boolean {
  if (!error || typeof error !== 'object') return false;
  const err = error as { code?: unknown; message?: unknown };
  if (typeof err.code === 'string' && TRANSIENT_PRISMA_CODES.has(err.code)) {
    return true;
  }
  return typeof err.message === 'string' && TRANSIENT_MESSAGE_RE.test(err.message);
}

export async function connectWithRetry(
  prisma: Pick<PrismaClient, '$connect'>,
  maxAttempts = 3
): Promise<boolean> {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      await prisma.$connect();
      return true;
    } catch (error) {
      if (attempt === maxAttempts || !isTransientPrismaConnectionError(error)) {
        const msg = error instanceof Error ? error.message : String(error);
        logger.warn(`Initial Prisma $connect failed (attempt ${attempt}/${maxAttempts}): ${msg}`);
        return false;
      }
      const delayMs = attempt * 500;
      logger.warn(`Transient Prisma $connect error (attempt ${attempt}/${maxAttempts}); retrying in ${delayMs}ms`);
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
  return false;
}

export function createResilientPrismaClient(options?: {
  databaseUrl?: string;
  nodeEnv?: string;
}): PrismaClient {
  const databaseUrl = buildResilientDatabaseUrl(options?.databaseUrl ?? process.env.DATABASE_URL);
  const nodeEnv = options?.nodeEnv ?? process.env.NODE_ENV;

  const baseClient = new PrismaClient({
    log: nodeEnv === 'development' ? ['query', 'error', 'warn'] : ['error'],
    ...(databaseUrl ? { datasources: { db: { url: databaseUrl } } } : {}),
  });

  const maxAttempts = 3;
  const extended = baseClient.$extends({
    name: 'transientConnectionRetry',
    query: {
      $allModels: {
        async $allOperations({ model, operation, args, query }) {
          for (let attempt = 1; attempt <= maxAttempts; attempt++) {
            try {
              return await query(args);
            } catch (error) {
              if (attempt === maxAttempts || !isTransientPrismaConnectionError(error)) {
                throw error;
              }
              const delayMs = attempt * 250;
              logger.warn(
                `Transient DB error on ${model ?? 'Prisma'}.${operation} (attempt ${attempt}/${maxAttempts}); reconnecting in ${delayMs}ms`
              );
              await new Promise((resolve) => setTimeout(resolve, delayMs));
              await baseClient.$connect().catch(() => undefined);
            }
          }
          return query(args);
        },
      },
    },
  });

  return extended as unknown as PrismaClient;
}
