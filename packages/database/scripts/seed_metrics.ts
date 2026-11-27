import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

function slugify(text: string) {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/(^_|_$)/g, '');
}

async function seedMetrics() {
    console.log('Starting metric seeding...');
    const mdPath = path.join(__dirname, '..', '..', '..', 'seo_metrics_list.md');
    const content = fs.readFileSync(mdPath, 'utf8');

    const onsiteMatch = content.match(/## 🟢 Onsite SEO \(\d+ Metrics\)([\s\S]*?)## 🟡 Onpage SEO/);
    const onpageMatch = content.match(/## 🟡 Onpage SEO \(\d+ Metrics\)([\s\S]*)$/);

    const metricsToInsert = [];

    // Parse Onsite
    if (onsiteMatch) {
        const lines = onsiteMatch[1].trim().split('\n');
        for (const line of lines) {
            if (line.startsWith('|') && !line.includes('---') && !line.includes('| No. |')) {
                const parts = line.split('|').map(p => p.trim());
                if (parts.length >= 5) {
                    const category = parts[2];
                    const name = parts[3];
                    const dataSource = parts[4];
                    const metricId = `onsite_${slugify(category)}_${slugify(name)}`;

                    metricsToInsert.push({
                        metricId,
                        type: 'Onsite',
                        category,
                        subcategory: null,
                        name,
                        description: `A metric for evaluating ${name} within the ${category} category.`,
                        dataSource,
                        weight: 1.0
                    });
                }
            }
        }
    }

    // Parse Onpage
    if (onpageMatch) {
        const lines = onpageMatch[1].trim().split('\n');
        for (const line of lines) {
            if (line.startsWith('|') && !line.includes('---') && !line.includes('| No. |')) {
                const parts = line.split('|').map(p => p.trim());
                if (parts.length >= 6) {
                    // | No. | Category | Subcategory | Metric | Data Source |
                    const category = parts[2].replace(/^\d+️⃣\s*/, ''); // Remove emoji numbers
                    const subcategory = parts[3];
                    const name = parts[4];
                    const dataSource = parts[5];
                    const metricId = `onpage_${slugify(category)}_${slugify(subcategory)}_${slugify(name)}`;

                    metricsToInsert.push({
                        metricId,
                        type: 'Onpage',
                        category,
                        subcategory,
                        name,
                        description: `An Onpage metric for evaluating ${name} within ${subcategory}.`,
                        dataSource,
                        weight: 1.0
                    });
                }
            }
        }
    }

    console.log(`Found ${metricsToInsert.length} metrics to insert.`);

    // Clear existing
    await prisma.metricDefinition.deleteMany({});

    // Insert new
    for (const metric of metricsToInsert) {
        try {
            await prisma.metricDefinition.create({
                data: metric
            });
        } catch (e) {
            // Some names might produce duplicate IDs if we truncate them, handle gracefully
            const uniqueId = metric.metricId + '_' + Math.floor(Math.random() * 1000);
            metric.metricId = uniqueId;
            await prisma.metricDefinition.create({
                data: metric
            });
        }
    }

    console.log('Seeding complete!');
    await prisma.$disconnect();
}

seedMetrics().catch(e => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
});
