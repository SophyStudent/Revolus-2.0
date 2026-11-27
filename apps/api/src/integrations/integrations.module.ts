import { Module } from '@nestjs/common';
import { MetaService } from './meta.service';
import { AiApisService } from './ai-apis.service';
import { DataForSeoAdsService } from './dataforseo-ads.service';
import { GbpService } from './gbp.service';
import { YelpService } from './yelp.service';
import { CitationScraperService } from './citation-scraper.service';

@Module({
  providers: [MetaService, AiApisService, DataForSeoAdsService, GbpService, YelpService, CitationScraperService],
  exports: [MetaService, AiApisService, DataForSeoAdsService, GbpService, YelpService, CitationScraperService],
})
export class IntegrationsModule {}
