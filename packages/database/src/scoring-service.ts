import { PrismaClient } from '@prisma/client';
import { calculateAuditScore } from './scoring-engine';

const prisma = new PrismaClient();

/**
 * Service to calculate and store audit scores
 */
export class ScoringService {
  /**
   * Calculate scores for an audit and store in database
   */
  async calculateAndStoreAuditScore(auditId: string): Promise<void> {
    // Fetch all metrics for this audit
    const metrics = await prisma.metric.findMany({
      where: { auditId },
    });

    if (metrics.length === 0) {
      throw new Error(`No metrics found for audit ${auditId}`);
    }

    // Prepare metric results for scoring engine
    const metricResults = metrics
      .filter(m => m.weight !== null)
      .map(m => ({
        metricId: m.metricId,
        value: m.value as number | boolean | string,
        type: m.type as 'boolean' | 'score' | 'percentage' | 'numeric' | 'categorical',
        weight: m.weight!,
        impactLevel: m.impactLevel as 'critical' | 'high' | 'medium' | 'low',
        module: m.module,
        category: m.category,
      }));

    // Calculate scores
    const auditScore = calculateAuditScore(metricResults);

    // Extract module scores
    const onsiteModule = auditScore.modules.find(m => m.module === 'onsite');
    const onpageModule = auditScore.modules.find(m => m.module === 'onpage');
    const socialModule = auditScore.modules.find(m => m.module === 'social');
    const aiVisibilityModule = auditScore.modules.find(m => m.module === 'ai_visibility');
    const paidModule = auditScore.modules.find(m => m.module === 'paid_traffic');
    const competitionModule = auditScore.modules.find(m => m.module === 'competition');
    const localModule = auditScore.modules.find(m => m.module === 'local');

    // Count issues by severity (using the severity field from Issue table)
    const allIssues = await prisma.issue.findMany({
      where: { auditId },
      select: { severity: true },
    });

    const criticalIssues = allIssues.filter(i => i.severity === 'critical').length;
    const highIssues = allIssues.filter(i => i.severity === 'high').length;
    const mediumIssues = allIssues.filter(i => i.severity === 'medium').length;
    const lowIssues = allIssues.filter(i => i.severity === 'low').length;

    // Count recommendations by status
    const allRecommendations = await prisma.recommendation.findMany({
      where: { auditId },
      select: { status: true },
    });

    const pendingRecommendations = allRecommendations.filter(r => r.status === 'pending').length;
    const appliedRecommendations = allRecommendations.filter(r => r.status === 'applied').length;
    const dismissedRecommendations = allRecommendations.filter(r => r.status === 'dismissed').length;

    // Store overall score
    await prisma.auditScore.upsert({
      where: { auditId },
      update: {
        overallScore: auditScore.overallScore,
        onsiteScore: onsiteModule?.score || 0,
        onpageScore: onpageModule?.score || 0,
        socialScore: socialModule?.score || 0,
        aiVisibilityScore: aiVisibilityModule?.score || 0,
        paidScore: paidModule?.score || 0,
        competitionScore: competitionModule?.score || 0,
        localScore: localModule?.score || 0,
        criticalIssues,
        highIssues,
        mediumIssues,
        lowIssues,
        pendingRecommendations,
        appliedRecommendations,
        dismissedRecommendations,
        updatedAt: new Date(),
      },
      create: {
        auditId,
        overallScore: auditScore.overallScore,
        onsiteScore: onsiteModule?.score || 0,
        onpageScore: onpageModule?.score || 0,
        socialScore: socialModule?.score || 0,
        aiVisibilityScore: aiVisibilityModule?.score || 0,
        paidScore: paidModule?.score || 0,
        competitionScore: competitionModule?.score || 0,
        localScore: localModule?.score || 0,
        criticalIssues,
        highIssues,
        mediumIssues,
        lowIssues,
        pendingRecommendations,
        appliedRecommendations,
        dismissedRecommendations,
      },
    });
  }

  /**
   * Get audit score by audit ID
   */
  async getAuditScore(auditId: string) {
    return await prisma.auditScore.findUnique({
      where: { auditId },
    });
  }

  /**
   * Recalculate scores for all audits (maintenance operation)
   */
  async recalculateAllScores(): Promise<void> {
    const audits = await prisma.audit.findMany({
      select: { id: true },
    });

    for (const audit of audits) {
      try {
        await this.calculateAndStoreAuditScore(audit.id);
      } catch (error) {
        console.error(`Failed to calculate score for audit ${audit.id}:`, error);
      }
    }
  }
}

export const scoringService = new ScoringService();
