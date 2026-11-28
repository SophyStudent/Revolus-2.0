import { createHmac } from 'crypto';
import { BadRequestException, ForbiddenException, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { normalizeClerkRole, WRITE_ROLES } from './roles';
import { ClerkAuthGuard } from './clerk-auth.guard';
import { ClerkWebhookController } from './clerk-webhook.controller';

jest.mock('@clerk/backend', () => ({
  verifyToken: jest.fn(),
  createClerkClient: jest.fn(() => null),
}));

import { verifyToken } from '@clerk/backend';

describe('W1-02 Auth, RBAC & Clerk Webhook Security', () => {
  const origSecret = process.env.CLERK_SECRET_KEY;
  const origWebhookSecret = process.env.CLERK_WEBHOOK_SECRET;
  const rawKeyBytes = Buffer.from('test-signing-key-32-bytes-long!!');

  beforeEach(() => {
    process.env.CLERK_SECRET_KEY = 'sk_test_mock_secret';
    process.env.CLERK_WEBHOOK_SECRET = 'whsec_' + rawKeyBytes.toString('base64');
  });

  afterAll(() => {
    process.env.CLERK_SECRET_KEY = origSecret;
    process.env.CLERK_WEBHOOK_SECRET = origWebhookSecret;
  });

  it('normalizes Clerk roles with least-privilege CLIENT_VIEWER default', () => {
    expect(normalizeClerkRole('org:super_admin')).toBe('SUPER_ADMIN');
    expect(normalizeClerkRole('org:admin')).toBe('AGENCY_ADMIN');
    expect(normalizeClerkRole('org:seo_lead')).toBe('SEO_LEAD');
    expect(normalizeClerkRole('org:developer')).toBe('DEVELOPER');
    expect(normalizeClerkRole('org:member')).toBe('CLIENT_VIEWER');
    expect(normalizeClerkRole(undefined)).toBe('CLIENT_VIEWER');
  });

  it('rejects requests without Bearer token with 401', async () => {
    const reflector = { getAllAndOverride: jest.fn().mockReturnValue(false) } as unknown as Reflector;
    const authSync = { resolveAuthContext: jest.fn() } as any;
    const guard = new ClerkAuthGuard(reflector, authSync);

    const ctx: any = {
      getHandler: () => ({}),
      getClass: () => ({}),
      switchToHttp: () => ({ getRequest: () => ({ headers: {} }) }),
    };

    await expect(guard.canActivate(ctx)).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it('blocks CLIENT_VIEWER with 403 on write routes', async () => {
    (verifyToken as jest.Mock).mockResolvedValue({ sub: 'user_1', org_id: 'org_1', org_role: 'org:member' });

    const reflector = {
      getAllAndOverride: jest
        .fn()
        .mockReturnValueOnce(false)
        .mockReturnValueOnce(WRITE_ROLES),
    } as unknown as Reflector;

    const authSync = {
      resolveAuthContext: jest.fn().mockResolvedValue({
        clerkUserId: 'user_1',
        role: 'CLIENT_VIEWER',
      }),
    } as any;

    const guard = new ClerkAuthGuard(reflector, authSync);
    const req: any = { headers: { authorization: 'Bearer valid_jwt' } };
    const ctx: any = {
      getHandler: () => ({}),
      getClass: () => ({}),
      switchToHttp: () => ({ getRequest: () => req }),
    };

    await expect(guard.canActivate(ctx)).rejects.toBeInstanceOf(ForbiddenException);
  });

  it('rejects tampered or stale Clerk webhooks and accepts valid Svix signatures', async () => {
    const authSync = { upsertUser: jest.fn().mockResolvedValue({ id: 'u1' }) } as any;
    const controller = new ClerkWebhookController(authSync);

    await expect(
      controller.handleWebhook({ rawBody: '{}' }, 'msg_1', '12345', 'v1,invalid')
    ).rejects.toBeInstanceOf(BadRequestException);

    const payload = JSON.stringify({
      type: 'user.created',
      data: {
        id: 'user_123',
        first_name: 'Ada',
        last_name: 'Lovelace',
        primary_email_address_id: 'em_1',
        email_addresses: [{ id: 'em_1', email_address: 'ada@revolus.com' }],
      },
    });
    const msgId = 'msg_valid_1';
    const tsSec = Math.floor(Date.now() / 1000).toString();
    const sigB64 = createHmac('sha256', rawKeyBytes)
      .update(`${msgId}.${tsSec}.${payload}`)
      .digest('base64');

    const res = await controller.handleWebhook({ rawBody: payload }, msgId, tsSec, `v1,${sigB64}`);
    expect(res).toEqual({ received: true, type: 'user.created' });
    expect(authSync.upsertUser).toHaveBeenCalledWith({
      clerkUserId: 'user_123',
      email: 'ada@revolus.com',
      fullName: 'Ada Lovelace',
      sendWelcomeIfNew: true,
    });
  });
});
