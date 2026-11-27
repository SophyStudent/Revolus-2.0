import { PrismaClient } from '@prisma/client';
import { detectIssues } from './issue-detection-engine';

const prisma = new PrismaClient();

/**
 * Generate priority from severity
 */
function getPriorityFromSeverity(severity: string): string {
  const priorityMap: Record<string, string> = {
    critical: '1',
    high: '2',
    medium: '3',
    low: '4',
  };
  return priorityMap[severity] || '5';
}

/**
 * Service to detect and store issues
 */
export class IssueService {
  /**
   * Detect and store issues for an audit
   */
  async detectAndStoreIssues(auditId: string): Promise<void> {
    // Fetch all metric results for this audit
    const metrics = await prisma.metric.findMany({
      where: { auditId },
    });

    if (metrics.length === 0) {
      throw new Error(`No metrics found for audit ${auditId}`);
    }

    // Detect issues
    const issues = detectIssues(metrics.map(m => ({
      metricId: m.metricId,
      value: m.value as number | boolean | string,
      module: m.module,
      category: m.category,
    })));

    // Clear existing issues for this audit
    await prisma.issue.deleteMany({
      where: { auditId },
    });

    // Store detected issues
    for (const issue of issues) {
      // Find the metric to get its ID
      const metric = metrics.find(m => m.metricId === issue.metricId);
      if (!metric) continue;

      await prisma.issue.create({
        data: {
          issueId: `${auditId}_${issue.metricId}_${Date.now()}`,
          auditId,
          metricId: metric.id,
          title: issue.title,
          description: issue.description,
          impact: issue.impact,
          severity: issue.severity,
          priority: getPriorityFromSeverity(issue.severity),
          module: issue.module,
          category: issue.category,
          subCategory: metric.subCategory || 'General',
          status: 'open',
          currentValue: issue.value as any,
        },
      });
    }
  }

  /**
   * Get issues by audit ID
   */
  async getIssues(auditId: string) {
    return await prisma.issue.findMany({
      where: { auditId },
      orderBy: { priority: 'asc' },
    });
  }

  /**
   * Get issues by severity
   */
  async getIssuesBySeverity(auditId: string, severity: string) {
    return await prisma.issue.findMany({
      where: { auditId, severity },
      orderBy: { priority: 'asc' },
    });
  }

  /**
   * Get issue count by severity
   */
  async getIssueCountBySeverity(auditId: string) {
    const issues = await prisma.issue.findMany({
      where: { auditId },
      select: { severity: true },
    });

    return {
      critical: issues.filter(i => i.severity === 'critical').length,
      high: issues.filter(i => i.severity === 'high').length,
      medium: issues.filter(i => i.severity === 'medium').length,
      low: issues.filter(i => i.severity === 'low').length,
    };
  }
}

export const issueService = new IssueService();
