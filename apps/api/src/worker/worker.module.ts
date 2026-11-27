import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { ScannerProcessor } from './scanner.processor';
import { ScanWorker } from './scan.worker';
import { ScannerService } from '../scanner/scanner.service';
import { ScannerModule } from '../scanner/scanner.module';
import { ConfigModule } from '@nestjs/config';
import { RecommendationModule } from '../recommendation/recommendation.module';
import { DatabaseModule } from '../common/database/database.module';
import { ScoringModule } from '../scoring/scoring.module';

@Module({
    imports: [
        BullModule.registerQueue({
            name: 'scanner',
        }),
        BullModule.registerQueue({
            name: 'scan',
        }),
        ScannerModule,
        ConfigModule,
        RecommendationModule,
        DatabaseModule,
        ScoringModule,
    ],
    providers: [ScannerProcessor, ScanWorker],
    exports: [ScanWorker],
})
export class WorkerModule { }
