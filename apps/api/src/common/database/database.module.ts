import { Global, Module, OnModuleInit, OnModuleDestroy, Inject } from '@nestjs/common';
import { PrismaClient } from '@repo/database';

export const PRISMA_SERVICE = 'PRISMA_SERVICE';

@Global()
@Module({
    providers: [
        {
            provide: PRISMA_SERVICE,
            useFactory: () => {
                return new PrismaClient({
                    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
                });
            },
        },
    ],
    exports: [PRISMA_SERVICE],
})
export class DatabaseModule implements OnModuleInit, OnModuleDestroy {
    constructor(@Inject(PRISMA_SERVICE) private prisma: PrismaClient) {}

    async onModuleInit() {
        await this.prisma.$connect();
    }

    async onModuleDestroy() {
        await this.prisma.$disconnect();
    }
}
