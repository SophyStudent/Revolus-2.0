import { Controller, Get, Param, Patch, Body } from '@nestjs/common';
import { RecommendationService } from './recommendation.service';
import { Recommendation } from '@repo/database';

@Controller('recommendations')
export class RecommendationController {
  constructor(private readonly recommendationService: RecommendationService) {}

  @Get('issue/:issueId')
  async getRecommendationsForIssue(@Param('issueId') issueId: string) {
    return this.recommendationService.getRecommendationsForIssue(issueId);
  }

  @Get('scan/:scanId')
  async getRecommendationsForScan(@Param('scanId') scanId: string): Promise<Recommendation[]> {
    return this.recommendationService.getRecommendationsForScan(scanId);
  }

  @Get('scan/:scanId/priority/:priority')
  async getRecommendationsByPriority(
    @Param('scanId') scanId: string,
    @Param('priority') priority: string
  ): Promise<Recommendation[]> {
    return this.recommendationService.getRecommendationsByPriority(scanId, priority);
  }

  @Patch(':id/status')
  async updateRecommendationStatus(
    @Param('id') id: string,
    @Body('status') status: 'pending' | 'in_progress' | 'completed' | 'dismissed'
  ) {
    return this.recommendationService.updateRecommendationStatus(id, status);
  }
}
