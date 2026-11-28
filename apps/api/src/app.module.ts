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

function getRedisConnection() {
    if (process.env.REDIS_URL) {
        const parsed = new URL(process.env.REDIS_URL);
        return {
            host: parsed.hostname,
            port: parseInt(parsed.port || '6379', 10),
            username: parsed.username || undefined,
            password: parsed.password || undefined,
            tls: parsed.protocol === 'rediss:' ? {} : undefined,
        };
    }
    return {
        host: process.env.REDIS_HOST || 'localhost',
        port: parseInt(process.env.REDIS_PORT || '6379', 10),
        password: process.env.REDIS_PASSWORD || undefined,
    };
}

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
        BullModule.forRoot({
            connection: getRedisConnection(),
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
        SerperModule,
        EmailModule,
        AuthModule
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule { }
