import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { BullModule } from '@nestjs/bullmq';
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

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
        }),
        DatabaseModule,
        BullModule.forRoot({
            connection: {
                host: process.env.REDIS_HOST || 'localhost',
                port: parseInt(process.env.REDIS_PORT || '6379'),
            },
            defaultJobOptions: {
                removeOnComplete: true,
                attempts: 3,
                backoff: {
                    type: 'exponential',
                    delay: 1000,
                }
            }
        }),
        QueueModule,
        ScannerModule,
        WorkerModule,
        ProjectModule,
        RecommendationModule,
        ScoringModule,
        NlpModule,
        SerperModule
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule { }
