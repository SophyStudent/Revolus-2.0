import { Injectable, Inject } from '@nestjs/common';
import { PRISMA_SERVICE } from '../common/database/database.module';
import { PrismaClient } from '@repo/database';

@Injectable()
export class ProjectService {
    constructor(@Inject(PRISMA_SERVICE) private prisma: PrismaClient) { }

    async createProject(domain: string, name?: string) {
        // Simple normalization
        let cleanDomain = domain;
        try {
            const url = new URL(domain.startsWith('http') ? domain : `https://${domain}`);
            cleanDomain = url.hostname;
        } catch { }

        // TODO: Replace with real auth user
        let user = await this.prisma.user.findFirst();
        if (!user) {
            user = await this.prisma.user.create({
                data: {
                    email: 'admin@revolus.com',
                    name: 'Admin User'
                }
            });
        }

        return this.prisma.project.create({
            data: {
                domain: cleanDomain,
                name: name || cleanDomain,
                userId: user.id
            }
        });
    }

    async getProjects() {
        console.log("DEBUG: Starting getProjects...");
        try {
            const projects = await this.prisma.project.findMany({
                orderBy: { createdAt: 'desc' },
                include: {
                    scans: {
                        take: 1,
                        orderBy: { startedAt: 'desc' }
                    }
                }
            });
            console.log(`DEBUG: Found ${projects.length} projects`);
            return projects;
        } catch (error) {
            console.error("DEBUG: Error in getProjects details:", error instanceof Error ? error.message : String(error));
            throw error;
        }
    }

    async getProject(id: string) {
        return this.prisma.project.findUnique({
            where: { id },
            include: {
                scans: {
                    orderBy: { startedAt: 'desc' },
                    take: 10
                }
            }
        });
    }

    async deleteProject(id: string) {
        // Since we don't have cascade delete in the schema, we handle it manually
        // 1. Delete all ScanResults for scans belonging to this project
        await this.prisma.scanResult.deleteMany({
            where: {
                scan: {
                    projectId: id
                }
            }
        });

        // 2. Delete all Scans for this project
        await this.prisma.scan.deleteMany({
            where: {
                projectId: id
            }
        });

        // 3. Delete the project itself
        return this.prisma.project.delete({
            where: { id }
        });
    }
}
