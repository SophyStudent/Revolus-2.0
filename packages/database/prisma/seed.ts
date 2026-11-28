import { PrismaClient } from '@prisma/client';
import * as dotenv from 'dotenv';
import { existsSync } from 'fs';
import { resolve } from 'path';

for (const envPath of [resolve(__dirname, '../../../.env'), resolve(__dirname, '../.env')]) {
  if (existsSync(envPath)) {
    dotenv.config({ path: envPath });
    break;
  }
}
import { onsiteMetrics } from './seed-data/metrics-onsite';
import { onsiteMetricsBatch2 } from './seed-data/metrics-onsite-2';
import { onsiteMetricsBatch3 } from './seed-data/metrics-onsite-3';
import { onsiteMetricsBatch4 } from './seed-data/metrics-onsite-4';
import { onsiteMetricsBatch5 } from './seed-data/metrics-onsite-5';
import { onsiteMetricsBatch6 } from './seed-data/metrics-onsite-6';
import { onpageMetricsMaster } from './seed-data/metrics-onpage-master';
import { socialMetricsBatch1 } from './seed-data/metrics-social-1';
import { socialMetricsBatch2 } from './seed-data/metrics-social-2';
import { socialMetricsBatch3 } from './seed-data/metrics-social-3';
import { socialMetricsBatch4 } from './seed-data/metrics-social-4';
import { socialMetricsBatch5 } from './seed-data/metrics-social-5';
import { aiVisibilityMetricsBatch1 } from './seed-data/metrics-ai-1';
import { aiVisibilityMetricsBatch2 } from './seed-data/metrics-ai-2';
import { aiVisibilityMetricsBatch3 } from './seed-data/metrics-ai-3';
import { aiVisibilityMetricsBatch4 } from './seed-data/metrics-ai-4';
import { paidTrafficMetricsBatch1 } from './seed-data/metrics-paid-1';
import { paidTrafficMetricsBatch2 } from './seed-data/metrics-paid-2';
import { paidTrafficMetricsBatch3 } from './seed-data/metrics-paid-3';
import { competitionMetricsBatch1 } from './seed-data/metrics-competition-1';
import { competitionMetricsBatch2 } from './seed-data/metrics-competition-2';
import { competitionMetricsBatch3 } from './seed-data/metrics-competition-3';
import { competitionMetricsBatch4 } from './seed-data/metrics-competition-4';
import { localMetricsBatch1 } from './seed-data/metrics-local-1';
import { localMetricsBatch2 } from './seed-data/metrics-local-2';
import { localMetricsBatch3 } from './seed-data/metrics-local-3';
import { localMetricsBatch4 } from './seed-data/metrics-local-4';
import { localMetricsBatch5 } from './seed-data/metrics-local-5';

const prisma = new PrismaClient();

function mapModuleToStudio(moduleName: string): string {
  switch (moduleName) {
    case 'competition':
    case 'paid_traffic':
    case 'paid':
      return 'STUDIO_1';
    case 'onsite':
    case 'onpage':
    case 'local':
      return 'STUDIO_2';
    case 'social':
    case 'ai_visibility':
      return 'STUDIO_4';
    default:
      return 'STUDIO_2';
  }
}

function inferDataSource(moduleName: string, metricId: string): string {
  if (moduleName === 'competition' || moduleName === 'paid_traffic' || moduleName === 'paid') {
    return metricId.includes('ad') ? 'DataForSEO Ads / Serper' : 'DataForSEO / OpenPageRank';
  }
  if (moduleName === 'onsite') return 'Playwright / PSI / Cheerio';
  if (moduleName === 'onpage') return 'Python textstat / Google NLP / TextRazor';
  if (moduleName === 'local') return 'GBP / Yelp / Citation Scraper / EXIF';
  if (moduleName === 'social') return 'HTML OG Crawler / Meta Graph API';
  if (moduleName === 'ai_visibility') return 'Perplexity / OpenAI / Gemini / AIO';
  return 'Revolus Engine';
}

async function main() {
  const allMetrics = [
    ...onsiteMetrics,
    ...onsiteMetricsBatch2,
    ...onsiteMetricsBatch3,
    ...onsiteMetricsBatch4,
    ...onsiteMetricsBatch5,
    ...onsiteMetricsBatch6,
    ...onpageMetricsMaster,
    ...socialMetricsBatch1,
    ...socialMetricsBatch2,
    ...socialMetricsBatch3,
    ...socialMetricsBatch4,
    ...socialMetricsBatch5,
    ...aiVisibilityMetricsBatch1,
    ...aiVisibilityMetricsBatch2,
    ...aiVisibilityMetricsBatch3,
    ...aiVisibilityMetricsBatch4,
    ...paidTrafficMetricsBatch1,
    ...paidTrafficMetricsBatch2,
    ...paidTrafficMetricsBatch3,
    ...competitionMetricsBatch1,
    ...competitionMetricsBatch2,
    ...competitionMetricsBatch3,
    ...competitionMetricsBatch4,
    ...localMetricsBatch1,
    ...localMetricsBatch2,
    ...localMetricsBatch3,
    ...localMetricsBatch4,
    ...localMetricsBatch5,
  ];

  const uniqueMetrics = Array.from(
    new Map(allMetrics.map((metric) => [metric.metricId, metric])).values()
  );

  console.log(`Seeding ${uniqueMetrics.length} unique metrics into metric_definitions and Metric...`);

  for (const metric of uniqueMetrics) {
    const studio = mapModuleToStudio(metric.module);
    const dataSource = inferDataSource(metric.module, metric.metricId);

    await prisma.metricDefinition.upsert({
      where: { metricKey: metric.metricId },
      update: {
        studio,
        module: metric.module,
        category: metric.category,
        subcategory: metric.subCategory ?? null,
        name: metric.name,
        valueType: metric.type,
        dataSource,
        weight: metric.weight ?? 1.0,
        impactLevel: metric.impactLevel ?? null,
        description: metric.description ?? null,
        whyItMatters: metric.whyItMatters ?? null,
      },
      create: {
        metricKey: metric.metricId,
        studio,
        module: metric.module,
        category: metric.category,
        subcategory: metric.subCategory ?? null,
        name: metric.name,
        valueType: metric.type,
        dataSource,
        weight: metric.weight ?? 1.0,
        impactLevel: metric.impactLevel ?? null,
        description: metric.description ?? null,
        whyItMatters: metric.whyItMatters ?? null,
      },
    });

    await prisma.metric.upsert({
      where: { metricId: metric.metricId },
      update: {},
      create: {
        metricId: metric.metricId,
        name: metric.name,
        module: metric.module,
        category: metric.category,
        subCategory: metric.subCategory,
        type: metric.type,
        weight: metric.weight,
        impactLevel: metric.impactLevel,
        description: metric.description,
        whyItMatters: metric.whyItMatters,
        status: 'pending',
      },
    });
  }

  console.log(`Seeding completed. ${uniqueMetrics.length} metric definitions seeded.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
