import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { RedisCacheService } from '../common/cache/redis-cache.service';
import { QuotaService } from '../common/quotas/quota.service';
import { DataForSeoService } from '../common/services/dataforseo.service';
import { IntegrationsModule } from '../integrations/integrations.module';
import { ScannerModule } from '../scanner/scanner.module';
import { SerperModule } from '../serper/serper.module';
import { IntelligenceController, PublicAuditController } from './intelligence.controller';
import { IntelligenceProcessor } from './intelligence.processor';
import { IntelligenceService } from './intelligence.service';

@Module({
  imports: [
    BullModule.registerQueue({ name: 'intelligence' }),
    ScannerModule,
    SerperModule,
    IntegrationsModule,
  ],
  controllers: [IntelligenceController, PublicAuditController],
  providers: [
    IntelligenceService,
    IntelligenceProcessor,
    RedisCacheService,
    QuotaService,
    DataForSeoService,
  ],
  exports: [IntelligenceService, RedisCacheService, QuotaService],
})
export class IntelligenceModule {}
