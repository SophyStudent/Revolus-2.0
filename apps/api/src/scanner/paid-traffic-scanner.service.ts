import { Injectable, Logger, Inject } from '@nestjs/common';
import { DataForSeoAdsService } from '../integrations/dataforseo-ads.service';
import { PRISMA_SERVICE } from '../common/database/database.module';
import { PrismaClient } from '@repo/database';
import * as cheerio from 'cheerio';
import axios from 'axios';

export interface PaidTrafficMetrics {
  // Category 1: Organic vs. Paid Coverage (6 metrics)
  paid_coverage_keywords_paid_keyword_count: number;
  paid_coverage_keywords_organic_keyword_count: number;
  paid_coverage_keywords_paid_organic_overlap: number;
  paid_coverage_keywords_paid_only_keywords: number;
  paid_coverage_keywords_organic_only_keywords: number;
  paid_coverage_keywords_top_paid_keywords: any[];

  // Category 2: Ad Intelligence - Ad Copy Analysis (6 metrics)
  paid_ads_copy_ad_copy_detected: boolean;
  paid_ads_copy_ad_headline_quality: number;
  paid_ads_copy_usp_in_ad_copy: boolean;
  paid_ads_copy_ad_extensions_used: boolean;
  paid_ads_copy_cta_clarity_score: number;
  paid_ads_copy_competitor_ad_copy_gap: string;

  // Category 2: Ad Intelligence - Landing Page Quality (4 metrics)
  paid_ads_landing_landing_page_relevance: number;
  paid_ads_landing_landing_page_speed: number;
  paid_ads_landing_landing_page_mobile_score: number;
  paid_ads_landing_landing_page_conversion_elements: boolean;

  // Category 3: Cost & Efficiency Metrics (5 metrics)
  paid_efficiency_cpc_avg_cpc_estimate: number;
  paid_efficiency_cpc_high_cpc_keyword_count: number;
  paid_efficiency_cpc_low_cpc_opportunity_count: number;
  paid_efficiency_cpc_competitor_ad_spend_estimate: number;
  paid_efficiency_cpc_domain_ad_spend_estimate: number;

  // Category 4: Competitor Paid Strategy (5 metrics)
  paid_competitor_ads_competitor_paid_keyword_count: number;
  paid_competitor_ads_shared_paid_keywords: number;
  paid_competitor_ads_competitor_exclusive_keywords: number;
  paid_competitor_ads_top_competitor_by_ad_spend: string | null;
  paid_competitor_ads_competitor_ad_copy_themes: string[];

  // Category 5: SERP Feature Coverage (5 metrics)
  paid_serp_shopping_ads_detected: boolean;
  paid_serp_local_service_ads_detected: boolean;
  paid_serp_pmax_campaigns_detected: boolean;
  paid_serp_paid_serp_coverage_score: number;
  paid_serp_impression_share_estimate: number;
}

@Injectable()
export class PaidTrafficScannerService {
  private readonly logger = new Logger(PaidTrafficScannerService.name);

  constructor(
    private readonly dataForSeoAdsService: DataForSeoAdsService,
    @Inject(PRISMA_SERVICE) private readonly prisma: PrismaClient,
  ) {}

  /**
   * Get PageSpeed metrics for landing page
   */
  private async getPageSpeedMetrics(url: string): Promise<{ speed: number; mobileScore: number }> {
    try {
      const apiKey = process.env.PAGESPEED_API_KEY;
      if (!apiKey || apiKey === 'your_pagespeed_api_key_here') {
        return { speed: 0, mobileScore: 0 };
      }

      // Desktop speed
      const desktopResponse = await axios.get(
        `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(url)}&key=${apiKey}&strategy=desktop&category=performance`,
        { timeout: 30000 }
      );
      const desktopScore = Math.round((desktopResponse.data?.lighthouseResult?.categories?.performance?.score || 0) * 100);

      // Mobile score
      const mobileResponse = await axios.get(
        `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(url)}&key=${apiKey}&strategy=mobile&category=performance`,
        { timeout: 30000 }
      );
      const mobileScore = Math.round((mobileResponse.data?.lighthouseResult?.categories?.performance?.score || 0) * 100);

      return { speed: desktopScore, mobileScore };
    } catch (error) {
      this.logger.warn('Could not get PageSpeed metrics:', error.message);
      return { speed: 0, mobileScore: 0 };
    }
  }

  /**
   * Main method: Scan paid traffic metrics for a domain
   */
  async scanPaidTraffic(url: string, scanId: string): Promise<PaidTrafficMetrics> {
    this.logger.log(`Starting paid traffic scan for ${url}`);

    const domain = this.extractDomain(url);

    // Step 1: Get organic keywords (from existing scan data if available)
    const organicKeywords = await this.getOrganicKeywords(domain, scanId);

    // Step 2: Get competitor domains (from existing scan data if available)
    const competitorDomains = await this.getCompetitorDomains(domain, scanId);

    // Step 3: Analyze paid traffic via DataForSEO
    const paidData = await this.dataForSeoAdsService.analyzePaidTraffic(domain, organicKeywords, competitorDomains);

    // Step 4: Analyze ad copy quality (using SERP data)
    const adCopyMetrics = await this.analyzeAdCopyQuality(domain);

    // Step 5: Analyze landing page quality
    const landingPageMetrics = await this.analyzeLandingPageQuality(url);

    // Step 6: Detect SERP features
    const serpFeatures = await this.detectSERPFeatures(domain);

    // Combine all metrics
    const metrics: PaidTrafficMetrics = {
      // Category 1: Keyword Coverage
      paid_coverage_keywords_paid_keyword_count: paidData.paid_keyword_count,
      paid_coverage_keywords_organic_keyword_count: paidData.organic_keyword_count,
      paid_coverage_keywords_paid_organic_overlap: paidData.paid_organic_overlap_percentage,
      paid_coverage_keywords_paid_only_keywords: paidData.paid_only_keywords,
      paid_coverage_keywords_organic_only_keywords: paidData.organic_only_keywords,
      paid_coverage_keywords_top_paid_keywords: paidData.top_paid_keywords,

      // Category 2: Ad Copy Analysis
      paid_ads_copy_ad_copy_detected: adCopyMetrics.ad_copy_detected,
      paid_ads_copy_ad_headline_quality: adCopyMetrics.headline_quality,
      paid_ads_copy_usp_in_ad_copy: adCopyMetrics.usp_present,
      paid_ads_copy_ad_extensions_used: adCopyMetrics.extensions_used,
      paid_ads_copy_cta_clarity_score: adCopyMetrics.cta_clarity,
      paid_ads_copy_competitor_ad_copy_gap: adCopyMetrics.competitor_gap,

      // Category 2: Landing Page Quality
      paid_ads_landing_landing_page_relevance: landingPageMetrics.relevance,
      paid_ads_landing_landing_page_speed: landingPageMetrics.speed,
      paid_ads_landing_landing_page_mobile_score: landingPageMetrics.mobile_score,
      paid_ads_landing_landing_page_conversion_elements: landingPageMetrics.conversion_elements,

      // Category 3: Cost & Efficiency
      paid_efficiency_cpc_avg_cpc_estimate: paidData.avg_cpc_estimate,
      paid_efficiency_cpc_high_cpc_keyword_count: paidData.high_cpc_keyword_count,
      paid_efficiency_cpc_low_cpc_opportunity_count: paidData.low_cpc_opportunity_count,
      paid_efficiency_cpc_competitor_ad_spend_estimate: paidData.competitor_ad_spend_estimate,
      paid_efficiency_cpc_domain_ad_spend_estimate: paidData.domain_ad_spend_estimate,

      // Category 4: Competitor Strategy
      paid_competitor_ads_competitor_paid_keyword_count: paidData.competitor_paid_keyword_count,
      paid_competitor_ads_shared_paid_keywords: paidData.shared_paid_keywords,
      paid_competitor_ads_competitor_exclusive_keywords: paidData.competitor_exclusive_keywords,
      paid_competitor_ads_top_competitor_by_ad_spend: paidData.top_competitor_by_ad_spend,
      paid_competitor_ads_competitor_ad_copy_themes: paidData.competitor_ad_copy_themes,

      // Category 5: SERP Features
      paid_serp_shopping_ads_detected: serpFeatures.shopping_ads,
      paid_serp_local_service_ads_detected: serpFeatures.local_service_ads,
      paid_serp_pmax_campaigns_detected: serpFeatures.pmax_campaigns,
      paid_serp_paid_serp_coverage_score: paidData.paid_serp_coverage_score,
      paid_serp_impression_share_estimate: paidData.impression_share_estimate,
    };

    this.logger.log(`Paid traffic scan completed for ${url}`);
    return metrics;
  }

  /**
   * Get organic keywords from previous scans
   */
  private async getOrganicKeywords(domain: string, scanId: string): Promise<string[]> {
    try {
      // Try to get from onpage metrics in the same scan
      const metrics = await this.prisma.metric.findMany({
        where: {
          scanId,
          module: 'onpage',
          OR: [
            { metricId: { contains: 'target_keyword' } },
            { metricId: { contains: 'keyword_density' } },
          ],
        },
        select: { value: true },
      });

      const keywords: string[] = [];
      metrics.forEach((m) => {
        if (typeof m.value === 'string') {
          keywords.push(m.value);
        } else if (Array.isArray(m.value)) {
          keywords.push(...m.value.filter((v: any) => typeof v === 'string'));
        }
      });

      return [...new Set(keywords)].slice(0, 50);
    } catch (error) {
      this.logger.warn('Could not fetch organic keywords:', error.message);
      return [];
    }
  }

  /**
   * Get competitor domains from previous scans
   */
  private async getCompetitorDomains(domain: string, scanId: string): Promise<string[]> {
    try {
      const scan = await this.prisma.scan.findUnique({
        where: { id: scanId },
        include: { project: { include: { competitors: true } } },
      });

      if (scan?.project?.competitors) {
        return scan.project.competitors.map((c) => c.domain);
      }

      return [];
    } catch (error) {
      this.logger.warn('Could not fetch competitors:', error.message);
      return [];
    }
  }

  /**
   * Analyze ad copy quality via serper.dev
   */
  private async analyzeAdCopyQuality(domain: string): Promise<{
    ad_copy_detected: boolean;
    headline_quality: number;
    usp_present: boolean;
    extensions_used: boolean;
    cta_clarity: number;
    competitor_gap: string;
  }> {
    try {
      const serperApiKey = process.env.SERPER_API_KEY;
      if (!serperApiKey) {
        return this.getDefaultAdCopyMetrics();
      }

      const response = await axios.post(
        'https://google.serper.dev/search',
        {
          q: `site:${domain}`,
          gl: 'us',
          hl: 'en',
          num: 10,
        },
        {
          headers: {
            'X-API-KEY': serperApiKey,
            'Content-Type': 'application/json',
          },
        },
      );

      const ads = response.data?.ads || [];
      const adCopyDetected = ads.length > 0;

      // Analyze first ad if available
      if (ads.length > 0) {
        const firstAd = ads[0];
        const headline = firstAd.title || '';
        const description = firstAd.description || '';

        // Headline quality (0-100): length, clarity, power words
        const headlineQuality = this.scoreHeadline(headline);

        // USP detection
        const uspPresent = this.detectUSP(headline + ' ' + description);

        // Extensions detection
        const extensionsUsed = firstAd.sitelinks?.length > 0 || false;

        // CTA clarity
        const ctaClarity = this.scoreCTA(description);

        return {
          ad_copy_detected: adCopyDetected,
          headline_quality: headlineQuality,
          usp_present: uspPresent,
          extensions_used: extensionsUsed,
          cta_clarity: ctaClarity,
          competitor_gap: 'Competitor analysis available via DataForSEO',
        };
      }

      return this.getDefaultAdCopyMetrics();
    } catch (error) {
      this.logger.warn('Could not analyze ad copy:', error.message);
      return this.getDefaultAdCopyMetrics();
    }
  }

  /**
   * Analyze landing page quality
   */
  private async analyzeLandingPageQuality(url: string): Promise<{
    relevance: number;
    speed: number;
    mobile_score: number;
    conversion_elements: boolean;
  }> {
    try {
      // Fetch HTML
      const response = await axios.get(url, { timeout: 10000 });
      const html = response.data;
      const $ = cheerio.load(html);

      // Check conversion elements: CTA buttons, forms, trust signals
      const hasForm = $('form').length > 0;
      const hasCTA = $('button, a[href*="contact"], a[href*="buy"], a[href*="signup"]').length > 0;
      const hasTrustSignals = $('img[alt*="trust"], img[alt*="secure"], img[alt*="verified"]').length > 0;
      const conversionElements = hasForm && hasCTA;

      // Calculate relevance based on content structure
      const hasH1 = $('h1').length > 0;
      const hasMeta = $('meta[name="description"]').length > 0;
      const hasImages = $('img').length > 5;
      const hasNav = $('nav').length > 0;

      let relevance = 30; // Base score
      if (hasH1) relevance += 20;
      if (hasMeta) relevance += 20;
      if (hasImages) relevance += 15;
      if (hasNav) relevance += 15;

      // Get real PageSpeed metrics
      const pageSpeedMetrics = await this.getPageSpeedMetrics(url);

      return {
        relevance,
        speed: pageSpeedMetrics.speed,
        mobile_score: pageSpeedMetrics.mobileScore,
        conversion_elements: conversionElements,
      };
    } catch (error) {
      this.logger.warn('Could not analyze landing page:', error.message);
      return {
        relevance: 0,
        speed: 0,
        mobile_score: 0,
        conversion_elements: false,
      };
    }
  }

  /**
   * Detect SERP features via serper.dev
   */
  private async detectSERPFeatures(domain: string): Promise<{
    shopping_ads: boolean;
    local_service_ads: boolean;
    pmax_campaigns: boolean;
  }> {
    try {
      const serperApiKey = process.env.SERPER_API_KEY;
      if (!serperApiKey) {
        return { shopping_ads: false, local_service_ads: false, pmax_campaigns: false };
      }

      const response = await axios.post(
        'https://google.serper.dev/search',
        {
          q: domain,
          gl: 'us',
          hl: 'en',
          num: 10,
        },
        {
          headers: {
            'X-API-KEY': serperApiKey,
            'Content-Type': 'application/json',
          },
        },
      );

      const shoppingAds = response.data?.shopping?.length > 0 || false;
      const localServiceAds = response.data?.localServices?.length > 0 || false;
      const pmaxCampaigns = false; // Placeholder - difficult to detect without ad account access

      return {
        shopping_ads: shoppingAds,
        local_service_ads: localServiceAds,
        pmax_campaigns: pmaxCampaigns,
      };
    } catch (error) {
      this.logger.warn('Could not detect SERP features:', error.message);
      return { shopping_ads: false, local_service_ads: false, pmax_campaigns: false };
    }
  }

  // Helper methods
  private extractDomain(url: string): string {
    try {
      const urlObj = new URL(url);
      return urlObj.hostname.replace('www.', '');
    } catch {
      return url.replace('www.', '');
    }
  }

  private scoreHeadline(headline: string): number {
    let score = 50; // Base score

    // Length check (30-60 chars is ideal)
    if (headline.length >= 30 && headline.length <= 60) score += 20;
    else if (headline.length > 60) score -= 10;

    // Power words
    const powerWords = ['best', 'top', 'free', 'guaranteed', 'proven', 'easy', 'fast', 'save', 'new'];
    const hasPowerWord = powerWords.some((word) => headline.toLowerCase().includes(word));
    if (hasPowerWord) score += 15;

    // Numbers
    if (/\d+/.test(headline)) score += 15;

    return Math.min(100, Math.max(0, score));
  }

  private detectUSP(text: string): boolean {
    const uspIndicators = [
      'only',
      'exclusive',
      'unique',
      'guaranteed',
      'certified',
      'award-winning',
      'trusted by',
      'since',
      '#1',
      'leader',
    ];
    return uspIndicators.some((indicator) => text.toLowerCase().includes(indicator));
  }

  private scoreCTA(text: string): number {
    let score = 50;

    const ctaWords = ['buy', 'shop', 'order', 'get', 'start', 'try', 'learn', 'contact', 'call', 'sign up'];
    const hasCTA = ctaWords.some((word) => text.toLowerCase().includes(word));
    if (hasCTA) score += 30;

    // Urgency
    const urgencyWords = ['now', 'today', 'limited', 'hurry', 'soon'];
    const hasUrgency = urgencyWords.some((word) => text.toLowerCase().includes(word));
    if (hasUrgency) score += 20;

    return Math.min(100, Math.max(0, score));
  }

  private getDefaultAdCopyMetrics() {
    return {
      ad_copy_detected: false,
      headline_quality: 0,
      usp_present: false,
      extensions_used: false,
      cta_clarity: 0,
      competitor_gap: 'No ad copy detected',
    };
  }
}
