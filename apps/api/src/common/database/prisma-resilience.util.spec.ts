import {
  buildResilientDatabaseUrl,
  isTransientPrismaConnectionError,
} from './prisma-resilience.util';

describe('prisma-resilience.util', () => {
  it('adds Supabase timeout, SSL, and pool defaults when omitted', () => {
    const url = buildResilientDatabaseUrl(
      'postgresql://postgres.ref:secret@aws-1-eu-west-1.pooler.supabase.com:5432/postgres'
    );
    expect(url).toBeDefined();
    const parsed = new URL(url!);
    expect(parsed.searchParams.get('connect_timeout')).toBe('30');
    expect(parsed.searchParams.get('pool_timeout')).toBe('30');
    expect(parsed.searchParams.get('sslmode')).toBe('require');
    expect(parsed.searchParams.get('connection_limit')).toBe('5');
    expect(parsed.searchParams.get('pgbouncer')).toBeNull();
  });

  it('adds pgbouncer=true automatically for Supabase port 6543 while respecting explicit overrides', () => {
    const url = buildResilientDatabaseUrl(
      'postgresql://postgres.ref:secret@aws-1-eu-west-1.pooler.supabase.com:6543/postgres?connection_limit=8'
    );
    const parsed = new URL(url!);
    expect(parsed.searchParams.get('pgbouncer')).toBe('true');
    expect(parsed.searchParams.get('connection_limit')).toBe('8');
    expect(parsed.searchParams.get('connect_timeout')).toBe('30');
  });

  it('detects transient Prisma connectivity errors and ignores constraint errors', () => {
    expect(isTransientPrismaConnectionError({ code: 'P1001', message: 'db down' })).toBe(true);
    expect(isTransientPrismaConnectionError({ code: 'P1017', message: 'closed' })).toBe(true);
    expect(
      isTransientPrismaConnectionError(
        new Error("Can't reach database server at aws-1-eu-west-1.pooler.supabase.com:5432")
      )
    ).toBe(true);
    expect(isTransientPrismaConnectionError({ code: 'P2002', message: 'Unique constraint' })).toBe(false);
  });
});
