import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { PrismaClient } from '@repo/database';
import { PRISMA_SERVICE } from '../database/database.module';

export const PLAN_LIMITS: Record<
  string,
  { keywordsPerMonth: number; crawledPagesPerMonth: number; aiCreditsPerMonth: number }
> = {
  STARTER: { keywordsPerMonth: 250, crawledPagesPerMonth: 5000, aiCreditsPerMonth: 100 },
  AGENCY: { keywordsPerMonth: 2000, crawledPagesPerMonth: 50000, aiCreditsPerMonth: 1000 },
  ENTERPRISE: { keywordsPerMonth: 50000, crawledPagesPerMonth: 500000, aiCreditsPerMonth: 25000 },
};

@Injectable()
export class QuotaService {
  constructor(@Inject(PRISMA_SERVICE) private readonly prisma: PrismaClient) {}

  private currentBillingPeriod(): string {
    return new Date().toISOString().slice(0, 7);
  }

  async checkAndConsumeKeywordQuota(
    organizationId: string,
    planTier: string,
    units: number,
    estimatedCogsUsd: number
  ): Promise<void> {
    const period = this.currentBillingPeriod();
    const limits = PLAN_LIMITS[planTier] || PLAN_LIMITS.STARTER;

    const record = await this.prisma.usageRecord.upsert({
      where: {
        organizationId_billingPeriod: { organizationId, billingPeriod: period },
      },
      update: {},
      create: {
        organizationId,
        billingPeriod: period,
      },
    });

    if (record.keywordsTrackedUsed + units > limits.keywordsPerMonth) {
      throw new HttpException(
        `Monthly keyword intelligence quota (${limits.keywordsPerMonth}) exceeded for ${planTier} plan. Upgrade to unlock higher limits.`,
        HttpStatus.PAYMENT_REQUIRED
      );
    }

    await this.prisma.usageRecord.update({
      where: { id: record.id },
      data: {
        keywordsTrackedUsed: { increment: units },
        apiCogsUsd: { increment: estimatedCogsUsd },
      },
    });
  }
}
