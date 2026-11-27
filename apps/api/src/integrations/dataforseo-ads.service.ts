import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';

interface DataForSEOAdsKeyword {
  keyword: string;
  cpc: number;
  competition: number;
  search_volume: number;
  monthly_searches?: Array<{ year: number; month: number; search_volume: number }>;
}

interface DataForSEOAdsCampaign {
  domain: string;
  estimated_monthly_clicks: number;
  estimated_monthly_cost: number;
  keywords_count: number;
  ads_count: number;
  top_keywords: DataForSEOAdsKeyword[];
}

interface CompetitorAdsData {
  domain: string;
  estimated_spend: number;
  keywords_count: number;
  top_keywords: string[];
  ad_themes: string[];
}

interface PaidTrafficData {
  // Keyword Coverage
  paid_keyword_count: number;
  organic_keyword_count: number;
  paid_organic_overlap_percentage: number;
  paid_only_keywords: number;
  organic_only_keywords: number;
  top_paid_keywords: Array<{ keyword: string; cpc: number; volume: number }>;

  // CPC & Efficiency
  avg_cpc_estimate: number;
  high_cpc_keyword_count: number;
  low_cpc_opportunity_count: number;
  competitor_ad_spend_estimate: number;
  domain_ad_spend_estimate: number;

  // Competitor Strategy
  competitor_paid_keyword_count: number;
  shared_paid_keywords: number;
  competitor_exclusive_keywords: number;
  top_competitor_by_ad_spend: string | null;
  competitor_ad_copy_themes: string[];

  // SERP Features
  shopping_ads_detected: boolean;
  local_service_ads_detected: boolean;
  pmax_campaigns_detected: boolean;
  paid_serp_coverage_score: number;
  impression_share_estimate: number;
}

@Injectable()
export class DataForSeoAdsService {
  private readonly logger = new Logger(DataForSeoAdsService.name);
  private readonly apiUrl = 'https://api.dataforseo.com/v3';
  private readonly login = process.env.DATAFORSEO_LOGIN;
  private readonly password = process.env.DATAFORSEO_PASSWORD;

  constructor() {
    if (!this.login || !this.password) {
      this.logger.warn('DataForSEO credentials not configured. Paid Traffic module will return dummy data.');
    }
  }

  private getAuthHeader() {
    const credentials = Buffer.from(`${this.login}:${this.password}`).toString('base64');
    return `Basic ${credentials}`;
  }

  /**
   * Get paid keyword data for a domain
   */
  async getPaidKeywordsForDomain(domain: string, location: string = 'United States'): Promise<DataForSEOAdsKeyword[]> {
    if (!this.login || !this.password) {
      this.logger.warn('DataForSEO not configured - returning empty paid keywords');
      return [];
    }

    try {
      const response = await axios.post(
        `${this.apiUrl}/keywords_data/google_ads/keywords_for_site/live`,
        [
          {
            target: domain,
            location_name: location,
            language_name: 'English',
            include_seed_keyword: true,
            include_serp_info: true,
            limit: 100,
          },
        ],
        {
          headers: {
            Authorization: this.getAuthHeader(),
            'Content-Type': 'application/json',
          },
        },
      );

      if (response.data?.tasks?.[0]?.result?.[0]?.items) {
        return response.data.tasks[0].result[0].items.map((item: any) => ({
          keyword: item.keyword,
          cpc: item.cpc || 0,
          competition: item.competition || 0,
          search_volume: item.search_volume || 0,
          monthly_searches: item.monthly_searches || [],
        }));
      }

      return [];
    } catch (error) {
      this.logger.error(`Failed to fetch paid keywords for domain ${domain}:`, error.message);
      return [];
    }
  }

  /**
   * Get competitor ad intelligence
   */
  async getCompetitorAdsData(domain: string, location: string = 'United States'): Promise<CompetitorAdsData | null> {
    if (!this.login || !this.password) {
      this.logger.warn('DataForSEO not configured - returning null competitor data');
      return null;
    }

    try {
      const response = await axios.post(
        `${this.apiUrl}/keywords_data/google_ads/ad_traffic_by_keywords/live`,
        [
          {
            keywords: [domain],
            location_name: location,
            language_name: 'English',
          },
        ],
        {
          headers: {
            Authorization: this.getAuthHeader(),
            'Content-Type': 'application/json',
          },
        },
      );

      if (response.data?.tasks?.[0]?.result?.[0]) {
        const result = response.data.tasks[0].result[0];
        return {
          domain,
          estimated_spend: result.monthly_cost || 0,
          keywords_count: result.keywords_count || 0,
          top_keywords: result.top_keywords?.map((k: any) => k.keyword) || [],
          ad_themes: this.extractAdThemes(result.ads || []),
        };
      }

      return null;
    } catch (error) {
      this.logger.error(`Failed to fetch competitor ad data for ${domain}:`, error.message);
      return null;
    }
  }

  /**
   * Get CPC estimates for keywords
   */
  async getCPCEstimates(keywords: string[], location: string = 'United States'): Promise<Map<string, number>> {
    if (!this.login || !this.password) {
      return new Map();
    }

    try {
      const response = await axios.post(
        `${this.apiUrl}/keywords_data/google_ads/search_volume/live`,
        [
          {
            keywords,
            location_name: location,
            language_name: 'English',
          },
        ],
        {
          headers: {
            Authorization: this.getAuthHeader(),
            'Content-Type': 'application/json',
          },
        },
      );

      const cpcMap = new Map<string, number>();
      if (response.data?.tasks?.[0]?.result?.[0]?.items) {
        response.data.tasks[0].result[0].items.forEach((item: any) => {
          cpcMap.set(item.keyword, item.cpc || 0);
        });
      }

      return cpcMap;
    } catch (error) {
      this.logger.error('Failed to fetch CPC estimates:', error.message);
      return new Map();
    }
  }

  /**
   * Comprehensive paid traffic analysis
   */
  async analyzePaidTraffic(
    domain: string,
    organicKeywords: string[] = [],
    competitorDomains: string[] = [],
  ): Promise<PaidTrafficData> {
    this.logger.log(`Starting paid traffic analysis for ${domain}`);

    // Get paid keywords for domain
    const paidKeywords = await this.getPaidKeywordsForDomain(domain);
    const paidKeywordSet = new Set(paidKeywords.map((k) => k.keyword.toLowerCase()));
    const organicKeywordSet = new Set(organicKeywords.map((k) => k.toLowerCase()));

    // Calculate keyword coverage
    const paidOnlyKeywords = [...paidKeywordSet].filter((k) => !organicKeywordSet.has(k)).length;
    const organicOnlyKeywords = [...organicKeywordSet].filter((k) => !paidKeywordSet.has(k)).length;
    const overlapCount = [...paidKeywordSet].filter((k) => organicKeywordSet.has(k)).length;
    const overlapPercentage = paidKeywordSet.size > 0 ? (overlapCount / paidKeywordSet.size) * 100 : 0;

    // CPC analysis
    const avgCpc = paidKeywords.length > 0 ? paidKeywords.reduce((sum, k) => sum + k.cpc, 0) / paidKeywords.length : 0;
    const highCpcCount = paidKeywords.filter((k) => k.cpc > 5).length;
    const lowCpcOpportunities = paidKeywords.filter((k) => k.cpc < 1 && k.search_volume > 100).length;

    // Get top paid keywords
    const topPaidKeywords = paidKeywords
      .sort((a, b) => b.search_volume * b.cpc - a.search_volume * a.cpc)
      .slice(0, 10)
      .map((k) => ({
        keyword: k.keyword,
        cpc: k.cpc,
        volume: k.search_volume,
      }));

    // Competitor analysis
    let competitorData: CompetitorAdsData[] = [];
    if (competitorDomains.length > 0) {
      const competitorPromises = competitorDomains.slice(0, 3).map((cd) => this.getCompetitorAdsData(cd));
      const results = await Promise.all(competitorPromises);
      competitorData = results.filter((r) => r !== null) as CompetitorAdsData[];
    }

    const topCompetitor =
      competitorData.length > 0
        ? competitorData.reduce((max, c) => (c.estimated_spend > max.estimated_spend ? c : max))
        : null;

    const competitorPaidKeywords = new Set(competitorData.flatMap((c) => c.top_keywords.map((k) => k.toLowerCase())));
    const sharedPaidKeywords = [...paidKeywordSet].filter((k) => competitorPaidKeywords.has(k)).length;
    const competitorExclusiveKeywords = [...competitorPaidKeywords].filter((k) => !paidKeywordSet.has(k)).length;

    // Ad themes from competitors
    const allAdThemes = competitorData.flatMap((c) => c.ad_themes);
    const uniqueThemes = [...new Set(allAdThemes)];

    // SERP features (placeholder - would need serper.dev integration)
    const shoppingAdsDetected = false;
    const localServiceAdsDetected = false;
    const pmaxCampaignsDetected = false;

    // Paid SERP coverage score (0-100)
    const paidSerpCoverageScore = Math.min(100, (paidKeywords.length / 50) * 100);

    // Impression share estimate (based on keyword coverage)
    const impressionShareEstimate = Math.min(100, (paidKeywords.length / 100) * 100);

    return {
      paid_keyword_count: paidKeywords.length,
      organic_keyword_count: organicKeywords.length,
      paid_organic_overlap_percentage: Math.round(overlapPercentage * 10) / 10,
      paid_only_keywords: paidOnlyKeywords,
      organic_only_keywords: organicOnlyKeywords,
      top_paid_keywords: topPaidKeywords,

      avg_cpc_estimate: Math.round(avgCpc * 100) / 100,
      high_cpc_keyword_count: highCpcCount,
      low_cpc_opportunity_count: lowCpcOpportunities,
      competitor_ad_spend_estimate: topCompetitor?.estimated_spend || 0,
      domain_ad_spend_estimate: paidKeywords.reduce((sum, k) => sum + k.cpc * k.search_volume * 0.01, 0),

      competitor_paid_keyword_count: competitorPaidKeywords.size,
      shared_paid_keywords: sharedPaidKeywords,
      competitor_exclusive_keywords: competitorExclusiveKeywords,
      top_competitor_by_ad_spend: topCompetitor?.domain || null,
      competitor_ad_copy_themes: uniqueThemes.slice(0, 5),

      shopping_ads_detected: shoppingAdsDetected,
      local_service_ads_detected: localServiceAdsDetected,
      pmax_campaigns_detected: pmaxCampaignsDetected,
      paid_serp_coverage_score: Math.round(paidSerpCoverageScore),
      impression_share_estimate: Math.round(impressionShareEstimate),
    };
  }

  /**
   * Extract ad copy themes using simple pattern matching
   */
  private extractAdThemes(ads: any[]): string[] {
    if (!ads || ads.length === 0) return [];

    const themes = new Set<string>();
    const commonThemes = ['discount', 'free shipping', 'sale', 'limited time', 'best price', 'quality', 'trusted', 'expert'];

    ads.forEach((ad) => {
      const text = `${ad.title || ''} ${ad.description || ''}`.toLowerCase();
      commonThemes.forEach((theme) => {
        if (text.includes(theme)) {
          themes.add(theme);
        }
      });
    });

    return Array.from(themes);
  }
}
