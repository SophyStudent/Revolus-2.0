const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../apps/api/.env') });
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    console.log('Seeding database...');
    console.log('DB URL:', process.env.DATABASE_URL);

    const uniqueDomain = `test-history-${Date.now()}.com`;

    // Create Project
    const project = await prisma.project.create({
        data: {
            domain: uniqueDomain,
            userId: 'user123', // Dummy ID if User model not strictly enforced
        }
    });
    console.log(`Created Project: ${project.id}`);

    // Create Scan
    const scan = await prisma.scan.create({
        data: {
            projectId: project.id,
            url: 'https://revolus.com',
            type: 'audit',
            status: 'completed',
            startedAt: new Date(),
            completedAt: new Date(),
        }
    });
    console.log(`Created Scan: ${scan.id}`);

    // Create Result with OBJECT data (not stringified)
    // This verifies the schema expects Json/Any
    const visibilityData = {
        status: 'success',
        traffic: 15000,
        keywords: [
            { keyword: 'seo tool', pos: 1, vol: 5000 },
            { keyword: 'site audit', pos: 3, vol: 1200 }
        ]
    };

    await prisma.scanResult.create({
        data: {
            scanId: scan.id,
            category: 'visibility',
            data: visibilityData, // Passing OBJECT directly
            score: 100
        }
    });
    console.log('Created ScanResult with Object Data.');
}

main()
    .catch(e => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
