import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { BullModule } from '@nestjs/bullmq';
import { resolve } from 'path';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ScannerModule } from './scanner/scanner.module';
import { WorkerModule } from './worker/worker.module';
import { DatabaseModule } from './common/database/database.module';
import { ProjectModule } from './project/project.module';
import { QueueModule } from './queue/queue.module';
import { RecommendationModule } from './recommendation/recommendation.module';
import { ScoringModule } from './scoring/scoring.module';
import { NlpModule } from './nlp/nlp.module';
import { SerperModule } from './serper/serper.module';
import { EmailModule } from './email/email.module';
import { AuthModule } from './auth/auth.module';
import { IntelligenceModule } from './intelligence/intelligence.module';
import { WorkspaceModule } from './workspace/workspace.module';
import { getRedisConnection } from './common/redis/redis.config';

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
            envFilePath: [
                resolve(__dirname, '../../../.env'),
                resolve(process.cwd(), '../../.env'),
                resolve(process.cwd(), '.env'),
            ],
        }),
        DatabaseModule,
        BullModule.forRootAsync({
            useFactory: () => ({
                connection: getRedisConnection(),
                defaultJobOptions: {
                    removeOnComplete: true,
                    attempts: 3,
                    backoff: {
                        type: 'exponential',
                        delay: 1000,
                    },
                },
            }),
        }),
        QueueModule,
        ScannerModule,
        WorkerModule,
        ProjectModule,
        RecommendationModule,
        ScoringModule,
        NlpModule,
        SerperModule,
        EmailModule,
        AuthModule,
        IntelligenceModule,
        WorkspaceModule,
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule { }
