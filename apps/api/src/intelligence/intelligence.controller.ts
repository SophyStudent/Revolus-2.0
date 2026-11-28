import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { AuthContext, CurrentAuth, Public, Roles } from '../auth/auth.decorators';
import { WRITE_ROLES } from '../auth/roles';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe';
import {
  addOutreachProspectsSchema,
  addStrategySchema,
  adsAndLinksSchema,
  batchAnalyzeKeywordsSchema,
  competitorsOverlapSchema,
  freeAuditSchema,
  freeAuditUnlockSchema,
} from './intelligence.schemas';
import { IntelligenceService } from './intelligence.service';

@Controller('api/v1/public')
export class PublicAuditController {
  constructor(private readonly intelligence: IntelligenceService) {}

  @Public()
  @Post('free-audit')
  async runFreeAudit(@Body(new ZodValidationPipe(freeAuditSchema)) body: { url: string }) {
    const data = await this.intelligence.runFreeAudit(body.url);
    return { success: true, data };
  }

  @Public()
  @Post('free-audit/unlock')
  async unlockFreeAudit(@Body(new ZodValidationPipe(freeAuditUnlockSchema)) body: { url: string; email: string }) {
    const audit = await this.intelligence.runFreeAudit(body.url);
    return {
      success: true,
      data: {
        unlockedFor: body.email,
        audit,
      },
    };
  }
}

@Controller('api/v1/intelligence')
export class IntelligenceController {
  constructor(private readonly intelligence: IntelligenceService) {}

  @Get('overview')
  async getOverview(@CurrentAuth() auth: AuthContext): Promise<{ success: boolean; data: any }> {
    const data = await this.intelligence.getOverview(auth);
    return { success: true, data };
  }

  @Post('keywords/batch-analyze')
  @Roles(...WRITE_ROLES)
  async batchAnalyzeKeywords(
    @CurrentAuth() auth: AuthContext,
    @Body(new ZodValidationPipe(batchAnalyzeKeywordsSchema)) body: any
  ) {
    const data = await this.intelligence.batchAnalyzeKeywords(auth, body);
    return { success: true, data };
  }

  @Get('serp/:keyword/top100')
  async getSerpTop100(@Param('keyword') keyword: string, @Query('location') location?: string) {
    const data = await this.intelligence.getSerpTop100(decodeURIComponent(keyword), location || 'US');
    return { success: true, data };
  }

  @Post('competitors/overlap')
  @Roles(...WRITE_ROLES)
  async competitorsOverlap(
    @CurrentAuth() auth: AuthContext,
    @Body(new ZodValidationPipe(competitorsOverlapSchema)) body: any
  ) {
    const data = await this.intelligence.analyzeCompetitorsOverlap(auth, body);
    return { success: true, data };
  }

  @Post('ads-and-links')
  @Roles(...WRITE_ROLES)
  async adsAndLinks(
    @CurrentAuth() auth: AuthContext,
    @Body(new ZodValidationPipe(adsAndLinksSchema)) body: any
  ) {
    const data = await this.intelligence.getAdsAndLinks(auth, body);
    return { success: true, data };
  }

  @Post('strategy')
  @Roles(...WRITE_ROLES)
  async addStrategy(
    @CurrentAuth() auth: AuthContext,
    @Body(new ZodValidationPipe(addStrategySchema)) body: any
  ) {
    const data = await this.intelligence.addKeywordsToStrategy(auth, body);
    return { success: true, data };
  }

  @Post('outreach-prospects')
  @Roles(...WRITE_ROLES)
  async addOutreachProspects(
    @CurrentAuth() auth: AuthContext,
    @Body(new ZodValidationPipe(addOutreachProspectsSchema)) body: any
  ) {
    const data = await this.intelligence.addOutreachProspects(auth, body);
    return { success: true, data };
  }

  @Post('refresh-async')
  @Roles(...WRITE_ROLES)
  async enqueueRefresh(@CurrentAuth() auth: AuthContext, @Body() body: { domain: string }) {
    const data = await this.intelligence.enqueueBackgroundRefresh(auth, body.domain);
    return { success: true, data };
  }
}
