import { Injectable, Inject } from '@nestjs/common';
import { PrismaClient, type MetricDefinition } from '@repo/database';
import { PRISMA_SERVICE } from './common/database/database.module';

@Injectable()
export class AppService {
    constructor(@Inject(PRISMA_SERVICE) private readonly prisma: PrismaClient) {}

    getHello(): string {
        return 'Hello from Revolus API!';
    }

    async getMetrics(): Promise<MetricDefinition[]> {
        return await this.prisma.metricDefinition.findMany({
            orderBy: {
                id: 'asc'
            }
        });
    }
}

