import { Injectable, Logger, Inject } from '@nestjs/common';
import { PRISMA_SERVICE } from '../common/database/database.module';
import { PrismaClient } from '@repo/database';

export interface MetricScore {
    metricId: string;
    value: number;
    normalizedScore: number; // 0-100
}

export interface SubcategoryScore {
    subcategoryName: string;
    score: number; // 0-100
    weight: number;
    metrics: MetricScore[];
}

export interface CategoryScore {
    categoryName: string;
    score: number; // 0-100
    weight: number;
    subcategories: SubcategoryScore[];
}

export interface ModuleScore {
    moduleName: string;
    score: number; // 0-100
    weight: number;
    categories: CategoryScore[];
}

export interface OverallScore {
    score: number; // 0-100
    modules: ModuleScore[];
}

@Injectable()
export class ScoringService {
    private readonly logger = new Logger(ScoringService.name);

    constructor(@Inject(PRISMA_SERVICE) private readonly prisma: PrismaClient) {}

    /**
     * Normalize a metric value to 0-100 scale
     * Assumes metric.value is already 0-100 from scanner methods
     */
    normalizeMetricScore(value: number): number {
        return Math.max(0, Math.min(100, value));
    }

    /**
     * Calculate subcategory score as weighted average of metrics
     */
    calculateSubcategoryScore(metrics: MetricScore[]): number {
        if (metrics.length === 0) return 0;

        const totalScore = metrics.reduce((sum, m) => sum + m.normalizedScore, 0);
        return Math.round(totalScore / metrics.length);
    }

    /**
     * Calculate category score as weighted average of subcategories
     */
    calculateCategoryScore(subcategories: SubcategoryScore[]): number {
        if (subcategories.length === 0) return 0;

        const totalWeight = subcategories.reduce((sum, s) => sum + s.weight, 0);
        if (totalWeight === 0) return 0;

        const weightedSum = subcategories.reduce((sum, s) => sum + (s.score * s.weight), 0);
        return Math.round(weightedSum / totalWeight);
    }

    /**
     * Calculate module score as weighted average of categories
     */
    calculateModuleScore(categories: CategoryScore[]): number {
        if (categories.length === 0) return 0;

        const totalWeight = categories.reduce((sum, c) => sum + c.weight, 0);
        if (totalWeight === 0) return 0;

        const weightedSum = categories.reduce((sum, c) => sum + (c.score * c.weight), 0);
        return Math.round(weightedSum / totalWeight);
    }

    /**
     * Calculate overall score as weighted average of modules
     */
    calculateOverallScore(modules: ModuleScore[]): number {
        if (modules.length === 0) return 0;

        const totalWeight = modules.reduce((sum, m) => sum + m.weight, 0);
        if (totalWeight === 0) return 0;

        const weightedSum = modules.reduce((sum, m) => sum + (m.score * m.weight), 0);
        return Math.round(weightedSum / totalWeight);
    }

    /**
     * Aggregate scores for a scan
     * Fetches all ScanResult records for the scan and calculates hierarchical scores
     */
    async aggregateScoresForScan(scanId: string): Promise<OverallScore> {
        this.logger.log(`Aggregating scores for scan: ${scanId}`);

        // Fetch all scan results with their associated metrics
        const scanResults = await this.prisma.scanResult.findMany({
            where: { scanId },
            include: {
                metric: true
            }
        });

        if (scanResults.length === 0) {
            this.logger.warn(`No scan results found for scan: ${scanId}`);
            return { score: 0, modules: [] };
        }

        // Group by module → category → subcategory → metric
        const moduleMap = new Map<string, {
            moduleName: string;
            weight: number;
            categories: Map<string, {
                categoryName: string;
                weight: number;
                subcategories: Map<string, {
                    subcategoryName: string;
                    weight: number;
                    metrics: MetricScore[];
                }>;
            }>;
        }>();

        for (const result of scanResults) {
            if (!result.metric) continue;

            const metric = result.metric;

            // Extract module, category, subcategory from metric fields
            const moduleName = metric.module;
            const categoryName = metric.category;
            const subcategoryName = metric.subCategory;

            if (!moduleName || !categoryName || !subcategoryName) continue;

            // Initialize module
            if (!moduleMap.has(metric.id)) {
                // Use a composite key for module since we don't have a separate module model
                const moduleKey = `module_${moduleName}`;
                if (!moduleMap.has(moduleKey)) {
                    moduleMap.set(moduleKey, {
                        moduleName: moduleName,
                        weight: 100, // Default weight - could be made configurable
                        categories: new Map()
                    });
                }
            }

            const moduleData = moduleMap.get(`module_${moduleName}`)!;

            // Initialize category
            const categoryKey = `category_${moduleName}_${categoryName}`;
            if (!moduleData.categories.has(categoryKey)) {
                moduleData.categories.set(categoryKey, {
                    categoryName: categoryName,
                    weight: 100, // Default weight
                    subcategories: new Map()
                });
            }

            const categoryData = moduleData.categories.get(categoryKey)!;

            // Initialize subcategory
            const subcategoryKey = `subcategory_${moduleName}_${categoryName}_${subcategoryName}`;
            if (!categoryData.subcategories.has(subcategoryKey)) {
                categoryData.subcategories.set(subcategoryKey, {
                    subcategoryName: subcategoryName,
                    weight: 100, // Default weight
                    metrics: []
                });
            }

            const subcategoryData = categoryData.subcategories.get(subcategoryKey)!;

            // Add metric score
            subcategoryData.metrics.push({
                metricId: metric.id,
                value: result.score,
                normalizedScore: this.normalizeMetricScore(result.score)
            });
        }

        // Calculate scores bottom-up
        const modules: ModuleScore[] = [];

        for (const [moduleId, moduleData] of moduleMap.entries()) {
            const categories: CategoryScore[] = [];

            for (const [categoryId, categoryData] of moduleData.categories.entries()) {
                const subcategories: SubcategoryScore[] = [];

                for (const [subcategoryId, subcategoryData] of categoryData.subcategories.entries()) {
                    const subcategoryScore = this.calculateSubcategoryScore(subcategoryData.metrics);
                    subcategories.push({
                        subcategoryName: subcategoryData.subcategoryName,
                        score: subcategoryScore,
                        weight: subcategoryData.weight,
                        metrics: subcategoryData.metrics
                    });
                }

                const categoryScore = this.calculateCategoryScore(subcategories);
                categories.push({
                    categoryName: categoryData.categoryName,
                    score: categoryScore,
                    weight: categoryData.weight,
                    subcategories
                });
            }

            const moduleScore = this.calculateModuleScore(categories);
            modules.push({
                moduleName: moduleData.moduleName,
                score: moduleScore,
                weight: moduleData.weight,
                categories
            });
        }

        const overallScore = this.calculateOverallScore(modules);

        this.logger.log(`Overall score for scan ${scanId}: ${overallScore}`);

        return {
            score: overallScore,
            modules
        };
    }

    /**
     * Save aggregated scores to AuditScore table
     */
    async saveAuditScore(auditId: string, scanId: string, overallScore: OverallScore): Promise<void> {
        this.logger.log(`Saving audit score for audit: ${auditId}`);

        await this.prisma.auditScore.create({
            data: {
                auditId,
                scanId,
                overallScore: overallScore.score,
                createdAt: new Date()
            }
        });

        this.logger.log(`Audit score saved for audit: ${auditId}`);
    }
}
