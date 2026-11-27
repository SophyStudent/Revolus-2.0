
const { PrismaClient } = require('@repo/database');
const prisma = new PrismaClient();

async function verify() {
    try {
        const projects = await prisma.project.findMany({
            include: { scans: true }
        });
        console.log(`Projects Found: ${projects.length}`);

        for (const p of projects) {
            console.log(`Project: ${p.domain} (${p.id})`);
            console.log(` - Scans: ${p.scans.length}`);
            p.scans.forEach(s => console.log(`   - Scan: ${s.id} [${s.status}]`));
        }

        if (projects.length === 0) {
            console.log("NO PROJECTS FOUND!");
        } else if (projects[0].scans.length === 0) {
            console.log("PROJECT HAS NO SCANS!");
        } else {
            console.log("DATA OK.");
        }
    } catch (e) {
        console.error(e);
    } finally {
        await prisma.$disconnect();
    }
}
verify();
