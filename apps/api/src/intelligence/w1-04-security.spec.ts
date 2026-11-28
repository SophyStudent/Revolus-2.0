import { BadRequestException, HttpException, HttpStatus } from '@nestjs/common';
import { validatePublicUrl } from '../common/security/ssrf.util';
import { Rfc7807ExceptionFilter } from '../common/filters/rfc7807-exception.filter';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe';
import { QuotaService } from '../common/quotas/quota.service';
import { batchAnalyzeKeywordsSchema } from './intelligence.schemas';

describe('W1-04 SSRF, Zod, RFC 7807 & Quota Security', () => {
  it('blocks loopback, RFC 1918, metadata, IPv6 private, and post-DNS rebinding targets', async () => {
    const blockedUrls = [
      'http://127.0.0.1',
      'http://localhost:3000',
      'http://169.254.169.254/latest/meta-data/',
      'http://10.0.0.1',
      'http://172.16.5.10',
      'http://192.168.1.1',
      'http://[::1]:8080',
      'http://[fc00::1]',
      'http://[::ffff:127.0.0.1]',
      'ftp://example.com',
    ];

    for (const url of blockedUrls) {
      await expect(validatePublicUrl(url)).rejects.toBeInstanceOf(BadRequestException);
    }

    // Post-DNS rebinding: hostname resolves to private 10.x address
    await expect(
      validatePublicUrl('https://evil-rebind.example.com', async () => [
        { address: '10.0.0.42', family: 4 },
      ])
    ).rejects.toBeInstanceOf(BadRequestException);

    // Public IP resolution succeeds
    const ok = await validatePublicUrl('https://example.com', async () => [
      { address: '93.184.216.34', family: 4 },
    ]);
    expect(ok.hostname).toBe('example.com');
  });

  it('validates payloads via ZodValidationPipe and formats RFC 7807 without stack traces', () => {
    const pipe = new ZodValidationPipe(batchAnalyzeKeywordsSchema);
    expect(() => pipe.transform({ domain: 'x' })).toThrow(BadRequestException);

    const filter = new Rfc7807ExceptionFilter();
    let capturedStatus = 0;
    let capturedBody: any = null;
    const host: any = {
      switchToHttp: () => ({
        getRequest: () => ({ url: '/api/v1/intelligence/keywords/batch-analyze', headers: {} }),
        getResponse: () => ({
          code: (status: number) => {
            capturedStatus = status;
            return {
              header: () => ({
                send: (body: any) => {
                  capturedBody = body;
                },
              }),
            };
          },
        }),
      }),
    };

    filter.catch(new Error('Internal DB secret trace'), host);
    expect(capturedStatus).toBe(500);
    expect(capturedBody.traceId).toMatch(/^req_/);
    expect(capturedBody.stack).toBeUndefined();
  });

  it('enforces usage_records monthly quota with HTTP 402 Payment Required', async () => {
    const mockPrisma: any = {
      usageRecord: {
        upsert: jest.fn().mockResolvedValue({ id: 'ur-1', keywordsTrackedUsed: 249 }),
        update: jest.fn(),
      },
    };
    const quota = new QuotaService(mockPrisma);

    await expect(
      quota.checkAndConsumeKeywordQuota('org-1', 'STARTER', 5, 0.02)
    ).rejects.toMatchObject({ status: HttpStatus.PAYMENT_REQUIRED });
  });
});
