import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { ScannerController } from './scanner.controller';
import { ScannerService } from './scanner.service';
import { NlpScannerService } from './nlp-scanner.service';
import { SocialScannerService } from './social-scanner.service';
import { AiVisibilityScannerService } from './ai-visibility-scanner.service';
import { PaidTrafficScannerService } from './paid-traffic-scanner.service';
import { CompetitionScannerService } from './competition-scanner.service';
import { LocalScannerService } from './local-scanner.service';
import { DataForSeoService } from '../common/services/dataforseo.service';
import { PlaywrightService } from './playwright.service';
import { NlpModule } from '../nlp/nlp.module';
import { SerperModule } from '../serper/serper.module';
import { IntegrationsModule } from '../integrations/integrations.module';
import { ExifController } from './exif.controller';
import { ExifService } from './exif.service';

@Module({
    imports: [
        BullModule.registerQueue({
            name: 'scanner',
        }),
        NlpModule,
        SerperModule,
        IntegrationsModule,
    ],
    controllers: [ScannerController, ExifController],
    providers: [ScannerService, NlpScannerService, SocialScannerService, AiVisibilityScannerService, PaidTrafficScannerService, CompetitionScannerService, LocalScannerService, DataForSeoService, PlaywrightService, ExifService],
    exports: [ScannerService, NlpScannerService, SocialScannerService, AiVisibilityScannerService, PaidTrafficScannerService, CompetitionScannerService, LocalScannerService, PlaywrightService, ExifService],
})
export class ScannerModule { }
