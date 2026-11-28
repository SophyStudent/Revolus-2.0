import { Injectable, Inject } from '@nestjs/common';
import { Job } from 'bullmq';
import { BaseWorker } from './base.worker';
import { ConfigService } from '@nestjs/config';
import { RecommendationService } from '../recommendation/recommendation.service';
import { ScoringService } from '../scoring/scoring.service';
import { PRISMA_SERVICE } from '../common/database/database.module';
import { PrismaClient } from '@repo/database';
import { getRedisConnection } from '../common/redis/redis.config';

@Injectable()
export class ScanWorker extends BaseWorker {
  protected name = 'scan';

  constructor(
    private readonly configService: ConfigService,
    private readonly recommendationService: RecommendationService,
    private readonly scoringService: ScoringService,
    @Inject(PRISMA_SERVICE) private readonly prisma: PrismaClient
  ) {
    super(getRedisConnection(configService.get<string>('REDIS_URL')) as any, 'scan');
  }

  protected async processJob(job: Job): Promise<any> {
    console.log(`Processing scan job ${job.id} for URL: ${job.data.url}`);

    try {
      const scanId = job.data.scanId;
      const auditId = job.data.auditId;

      // Aggregate scores for the scan
      if (scanId) {
        const overallScore = await this.scoringService.aggregateScoresForScan(scanId);

        // Save audit score if auditId is provided
        if (auditId) {
          await this.scoringService.saveAuditScore(auditId, scanId, overallScore);
        }

        console.log(`Aggregated scores for scan ${scanId}: ${overallScore.score}`);
      }

      // Fetch all issues for this scan and generate recommendations
      if (scanId) {
        const issues = await this.prisma.issue.findMany({
          where: { scanId },
          include: { metric: true }
        });

        for (const issue of issues) {
          await this.recommendationService.generateRecommendationsForIssue(
            issue.id,
            issue.type,
            issue.severity,
            issue.metricValue
          );
        }

        console.log(`Generated ${issues.length} recommendations for scan ${scanId}`);
      }

      console.log(`Scan job ${job.id} completed.`);
      return { status: 'success', scannedUrl: job.data.url };
    } catch (error) {
      console.error(`Error processing scan job ${job.id}:`, error);
      throw error;
    }
  }
}

