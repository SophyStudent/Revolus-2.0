import { Global, Module, OnModuleInit, OnModuleDestroy, Inject } from '@nestjs/common';
import { PrismaClient } from '@repo/database';
import { connectWithRetry, createResilientPrismaClient } from './prisma-resilience.util';

export const PRISMA_SERVICE = 'PRISMA_SERVICE';

@Global()
@Module({
    providers: [
        {
            provide: PRISMA_SERVICE,
            useFactory: () => createResilientPrismaClient(),
        },
    ],
    exports: [PRISMA_SERVICE],
})
export class DatabaseModule implements OnModuleInit, OnModuleDestroy {
    constructor(@Inject(PRISMA_SERVICE) private prisma: PrismaClient) {}

    async onModuleInit() {
        await connectWithRetry(this.prisma);
    }

    async onModuleDestroy() {
        await this.prisma.$disconnect();
    }
}
