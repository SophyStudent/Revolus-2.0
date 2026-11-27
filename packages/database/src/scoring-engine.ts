// Scoring Engine for Revolus
// Aggregates metric scores → category scores → module scores → overall score

export interface MetricScore {
  metricId: string;
  rawValue: number | boolean | string;
  normalizedScore: number; // 0-100
  weight: number;
  impactLevel: 'critical' | 'high' | 'medium' | 'low';
}

export interface CategoryScore {
  category: string;
  score: number; // 0-100
  weightedScore: number;
  metrics: MetricScore[];
}

export interface ModuleScore {
  module: string;
  score: number; // 0-100
  weightedScore: number;
  categories: CategoryScore[];
}

export interface AuditScore {
  overallScore: number; // 0-100
  modules: ModuleScore[];
}

/**
 * Normalize different metric types to 0-100 scale
 */
export function normalizeMetricValue(
  value: number | boolean | string,
  type: 'boolean' | 'score' | 'percentage' | 'numeric' | 'categorical',
  metricId: string
): number {
  switch (type) {
    case 'boolean':
      return value === true ? 100 : 0;

    case 'score':
    case 'percentage':
      return typeof value === 'number' ? Math.min(100, Math.max(0, value)) : 0;

    case 'numeric':
      // Numeric metrics need context-specific normalization
      // For now, we'll use a simple approach based on metric ID patterns
      return normalizeNumericMetric(value as number, metricId);

    case 'categorical':
      // Categorical metrics are informational, not scored
      return 0;

    default:
      return 0;
  }
}

/**
 * Normalize numeric metrics based on metric-specific thresholds
 */
function normalizeNumericMetric(value: number, metricId: string): number {
  // Performance metrics (lower is better)
  if (metricId.includes('_ttfb') || metricId.includes('_fcp') || metricId.includes('_tti')) {
    // TTFB: <200ms = 100, >1000ms = 0
    if (value <= 200) return 100;
    if (value >= 1000) return 0;
    return 100 - ((value - 200) / 800) * 100;
  }

  // Page size (lower is better)
  if (metricId.includes('_page_size') || metricId.includes('_payload')) {
    // <1MB = 100, >5MB = 0
    const mb = value / (1024 * 1024);
    if (mb <= 1) return 100;
    if (mb >= 5) return 0;
    return 100 - ((mb - 1) / 4) * 100;
  }

  // Request count (lower is better)
  if (metricId.includes('_requests') || metricId.includes('_request_count')) {
    // <50 = 100, >150 = 0
    if (value <= 50) return 100;
    if (value >= 150) return 0;
    return 100 - ((value - 50) / 100) * 100;
  }

  // Backlinks, followers, traffic (higher is better)
  if (
    metricId.includes('_backlinks') ||
    metricId.includes('_followers') ||
    metricId.includes('_traffic') ||
    metricId.includes('_citations') ||
    metricId.includes('_reviews')
  ) {
    // Logarithmic scale for growth metrics
    if (value <= 0) return 0;
    if (value >= 10000) return 100;
    return Math.min(100, (Math.log10(value + 1) / Math.log10(10001)) * 100);
  }

  // Broken links, errors (lower is better, 0 = perfect)
  if (metricId.includes('_broken') || metricId.includes('_errors') || metricId.includes('_gap')) {
    if (value === 0) return 100;
    if (value >= 50) return 0;
    return 100 - (value / 50) * 100;
  }

  // Default: assume higher is better, cap at 100
  return Math.min(100, value);
}

/**
 * Calculate weighted average score
 */
export function calculateWeightedAverage(
  items: Array<{ score: number; weight: number }>
): number {
  if (items.length === 0) return 0;

  const totalWeight = items.reduce((sum, item) => sum + item.weight, 0);
  if (totalWeight === 0) return 0;

  const weightedSum = items.reduce((sum, item) => sum + item.score * item.weight, 0);
  return weightedSum / totalWeight;
}

/**
 * Calculate category score from metrics
 */
export function calculateCategoryScore(metrics: MetricScore[]): CategoryScore {
  if (metrics.length === 0) {
    return {
      category: '',
      score: 0,
      weightedScore: 0,
      metrics: [],
    };
  }

  const score = calculateWeightedAverage(
    metrics.map(m => ({ score: m.normalizedScore, weight: m.weight }))
  );

  const categoryWeight = metrics.reduce((sum, m) => sum + m.weight, 0);

  return {
    category: metrics[0]?.metricId.split('_')[0] || '',
    score: Math.round(score),
    weightedScore: score * categoryWeight,
    metrics,
  };
}

/**
 * Calculate module score from categories
 */
export function calculateModuleScore(categories: CategoryScore[]): ModuleScore {
  if (categories.length === 0) {
    return {
      module: '',
      score: 0,
      weightedScore: 0,
      categories: [],
    };
  }

  const totalWeight = categories.reduce((sum, cat) => {
    return sum + cat.metrics.reduce((mSum, m) => mSum + m.weight, 0);
  }, 0);

  const score = calculateWeightedAverage(
    categories.map(c => ({
      score: c.score,
      weight: c.metrics.reduce((sum, m) => sum + m.weight, 0),
    }))
  );

  return {
    module: categories[0]?.category || '',
    score: Math.round(score),
    weightedScore: score * totalWeight,
    categories,
  };
}

/**
 * Calculate overall audit score from modules
 */
export function calculateOverallScore(modules: ModuleScore[]): number {
  if (modules.length === 0) return 0;

  const score = calculateWeightedAverage(
    modules.map(m => ({
      score: m.score,
      weight: m.categories.reduce(
        (sum, cat) => sum + cat.metrics.reduce((mSum, metric) => mSum + metric.weight, 0),
        0
      ),
    }))
  );

  return Math.round(score);
}

/**
 * Main scoring engine entry point
 */
export function calculateAuditScore(
  metricResults: Array<{
    metricId: string;
    value: number | boolean | string;
    type: 'boolean' | 'score' | 'percentage' | 'numeric' | 'categorical';
    weight: number;
    impactLevel: 'critical' | 'high' | 'medium' | 'low';
    module: string;
    category: string;
  }>
): AuditScore {
  // Step 1: Normalize all metric values
  const metricScores: MetricScore[] = metricResults.map(m => ({
    metricId: m.metricId,
    rawValue: m.value,
    normalizedScore: normalizeMetricValue(m.value, m.type, m.metricId),
    weight: m.weight,
    impactLevel: m.impactLevel,
  }));

  // Step 2: Group by module and category
  const moduleMap = new Map<string, Map<string, MetricScore[]>>();

  metricResults.forEach((m, index) => {
    if (!moduleMap.has(m.module)) {
      moduleMap.set(m.module, new Map());
    }
    const categoryMap = moduleMap.get(m.module)!;
    if (!categoryMap.has(m.category)) {
      categoryMap.set(m.category, []);
    }
    categoryMap.get(m.category)!.push(metricScores[index]);
  });

  // Step 3: Calculate category scores
  const modules: ModuleScore[] = [];

  moduleMap.forEach((categoryMap, moduleName) => {
    const categories: CategoryScore[] = [];

    categoryMap.forEach((metrics, categoryName) => {
      const categoryScore = calculateCategoryScore(metrics);
      categoryScore.category = categoryName;
      categories.push(categoryScore);
    });

    const moduleScore = calculateModuleScore(categories);
    moduleScore.module = moduleName;
    modules.push(moduleScore);
  });

  // Step 4: Calculate overall score
  const overallScore = calculateOverallScore(modules);

  return {
    overallScore,
    modules,
  };
}
