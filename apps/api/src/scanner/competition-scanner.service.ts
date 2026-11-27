import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';
import { DataForSeoService } from '../common/services/dataforseo.service';

interface CompetitorProfile {
  domain: string;
  domain_rating: number;
  referring_domains: number;
  backlinks: number;
  organic_traffic_estimate: number;
  organic_keywords: number;
  page_authority_avg: number;
}

interface KeywordGapData {
  missing_keywords: string[];
  shared_keywords: string[];
  exclusive_keywords: string[];
  competitor_avg_position: number;
  ranking_wins: number;
  ranking_losses: number;
  win_rate: number;
}

interface BacklinkGapData {
  competitor_unique_domains: string[];
  gap_score: number;
  top_opportunities: string[];
  competitor_new_links_rate: number;
}

interface CompetitionAnalysisResult {
  // Competitor Identification
  serp_competitors_detected: number;
  direct_competitors_count: number;
  indirect_competitors_count: number;
  competitor_domain_list: string[];

  // Authority Benchmarking
  competitor_avg_domain_rating: number;
  authority_gap_score: number;
  competitor_page_authority_avg: number;
  referring_domains_gap: number;
  total_backlinks_gap: number;

  // Keyword Gap
  missing_keywords_count: number;
  shared_keywords_count: number;
  exclusive_keywords_count: number;
  top_opportunity_keywords: string[];
  keyword_gap_score: number;
  competitor_position_avg: number;

  // Ranking Comparison
  head_to_head_ranking_wins: number;
  head_to_head_ranking_losses: number;
  ranking_win_rate: number;
  serp_visibility_score: number;

  // Content Gap
  topics_competitors_cover: number;
  content_depth_comparison: number;
  content_format_variety: string[];
  competitor_top_pages: string[];
  pillar_content_gap: boolean;
  content_freshness_comparison: number;

  // Backlink Gap
  linking_domains_competitors_have: number;
  backlink_gap_score: number;
  top_link_opportunities: string[];
  competitor_new_links_rate: number;
  anchor_text_strategy_comparison: string;

  // Traffic Share
  organic_traffic_share: number;
  competitor_traffic_estimate: number;
  traffic_growth_comparison: number;
  top_traffic_pages_comparison: string[];

  // SERP Features
  featured_snippet_wins: number;
  featured_snippet_losses: number;
  paa_presence: number;
  local_pack_competition: boolean;
  serp_feature_coverage_score: number;
}

@Injectable()
export class CompetitionScannerService {
  private readonly logger = new Logger(CompetitionScannerService.name);
  private readonly serperApiKey = process.env.SERPER_API_KEY;

  constructor(private readonly dataForSeoService: DataForSeoService) {}

  /**
   * Main competition analysis entry point
   */
  async analyzeCompetition(
    domain: string,
    targetKeywords: string[] = [],
    manualCompetitors: string[] = []
  ): Promise<CompetitionAnalysisResult> {
    this.logger.log(`Starting competition analysis for ${domain}`);

    // Step 1: Discover competitors
    const competitors = await this.discoverCompetitors(domain, targetKeywords, manualCompetitors);

    // Step 2: Get authority metrics for competitors
    const competitorProfiles = await this.getCompetitorProfiles(competitors);

    // Step 3: Keyword gap analysis
    const keywordGap = await this.analyzeKeywordGap(domain, competitors, targetKeywords);

    // Step 4: Backlink gap analysis
    const backlinkGap = await this.analyzeBacklinkGap(domain, competitors);

    // Step 5: Content gap analysis
    const contentGap = await this.analyzeContentGap(domain, competitors);

    // Step 6: Traffic share estimation
    const trafficShare = await this.estimateTrafficShare(domain, competitorProfiles);

    // Step 7: SERP feature competition
    const serpFeatures = await this.analyzeSerpFeatures(domain, competitors, targetKeywords);

    // Calculate authority benchmarks
    const avgDomainRating = this.calculateAverage(competitorProfiles.map(c => c.domain_rating));
    const avgPageAuthority = this.calculateAverage(competitorProfiles.map(c => c.page_authority_avg));
    const avgReferringDomains = this.calculateAverage(competitorProfiles.map(c => c.referring_domains));
    const avgBacklinks = this.calculateAverage(competitorProfiles.map(c => c.backlinks));

    // Get own domain metrics
    const ownMetrics = await this.dataForSeoService.getDomainMetrics(domain);

    return {
      // Competitor Identification
      serp_competitors_detected: competitors.length,
      direct_competitors_count: manualCompetitors.length,
      indirect_competitors_count: competitors.length - manualCompetitors.length,
      competitor_domain_list: competitors.slice(0, 10),

      // Authority Benchmarking
      competitor_avg_domain_rating: Math.round(avgDomainRating * 10) / 10,
      authority_gap_score: this.calculateAuthorityGap(ownMetrics.domain_rank, avgDomainRating),
      competitor_page_authority_avg: Math.round(avgPageAuthority * 10) / 10,
      referring_domains_gap: Math.round(avgReferringDomains - ownMetrics.referring_domains),
      total_backlinks_gap: Math.round(avgBacklinks - ownMetrics.backlinks),

      // Keyword Gap
      missing_keywords_count: keywordGap.missing_keywords.length,
      shared_keywords_count: keywordGap.shared_keywords.length,
      exclusive_keywords_count: keywordGap.exclusive_keywords.length,
      top_opportunity_keywords: keywordGap.missing_keywords.slice(0, 10),
      keyword_gap_score: this.calculateKeywordGapScore(keywordGap),
      competitor_position_avg: Math.round(keywordGap.competitor_avg_position * 10) / 10,

      // Ranking Comparison
      head_to_head_ranking_wins: keywordGap.ranking_wins,
      head_to_head_ranking_losses: keywordGap.ranking_losses,
      ranking_win_rate: Math.round(keywordGap.win_rate * 10) / 10,
      serp_visibility_score: this.calculateSerpVisibilityScore(keywordGap),

      // Content Gap
      topics_competitors_cover: contentGap.topics_count,
      content_depth_comparison: contentGap.depth_score,
      content_format_variety: contentGap.format_variety,
      competitor_top_pages: contentGap.top_pages,
      pillar_content_gap: contentGap.pillar_gap,
      content_freshness_comparison: contentGap.freshness_score,

      // Backlink Gap
      linking_domains_competitors_have: backlinkGap.competitor_unique_domains.length,
      backlink_gap_score: backlinkGap.gap_score,
      top_link_opportunities: backlinkGap.top_opportunities.slice(0, 10),
      competitor_new_links_rate: backlinkGap.competitor_new_links_rate,
      anchor_text_strategy_comparison: await this.getAnchorTextStrategy(domain, competitors.slice(0, 3)),

      // Traffic Share
      organic_traffic_share: trafficShare.own_share,
      competitor_traffic_estimate: trafficShare.competitor_avg,
      traffic_growth_comparison: trafficShare.growth_comparison,
      top_traffic_pages_comparison: trafficShare.top_pages,

      // SERP Features
      featured_snippet_wins: serpFeatures.snippet_wins,
      featured_snippet_losses: serpFeatures.snippet_losses,
      paa_presence: serpFeatures.paa_presence,
      local_pack_competition: serpFeatures.local_pack,
      serp_feature_coverage_score: serpFeatures.coverage_score,
    };
  }

  /**
   * Discover competitors from SERP
   */
  private async discoverCompetitors(
    domain: string,
    targetKeywords: string[],
    manualCompetitors: string[]
  ): Promise<string[]> {
    const competitorSet = new Set<string>(manualCompetitors);

    if (!this.serperApiKey) {
      this.logger.warn('Serper API key not configured. Using manual competitors only.');
      return Array.from(competitorSet);
    }

    try {
      // Query SERP for each target keyword
      for (const keyword of targetKeywords.slice(0, 5)) {
        const serpCompetitors = await this.getCompetitorsFromSerp(keyword);
        serpCompetitors.forEach(c => {
          if (c !== domain && c !== `www.${domain}` && !c.includes(domain)) {
            competitorSet.add(c);
          }
        });
      }
    } catch (error) {
      this.logger.error('Failed to discover competitors from SERP:', error);
    }

    return Array.from(competitorSet).slice(0, 20);
  }

  /**
   * Get competitors from SERP via Serper
   */
  private async getCompetitorsFromSerp(keyword: string): Promise<string[]> {
    try {
      const response = await axios.post(
        'https://google.serper.dev/search',
        { q: keyword, num: 10 },
        { headers: { 'X-API-KEY': this.serperApiKey, 'Content-Type': 'application/json' } }
      );

      if (response.data?.organic) {
        return response.data.organic.map((result: any) => {
          try {
            return new URL(result.link).hostname.replace('www.', '');
          } catch {
            return null;
          }
        }).filter(Boolean);
      }
    } catch (error) {
      this.logger.error(`Failed to get SERP for keyword "${keyword}":`, error);
    }

    return [];
  }

  /**
   * Get authority metrics for all competitors
   */
  private async getCompetitorProfiles(competitors: string[]): Promise<CompetitorProfile[]> {
    const profiles: CompetitorProfile[] = [];

    for (const competitor of competitors.slice(0, 10)) {
      try {
        const metrics = await this.dataForSeoService.getDomainMetrics(competitor);
        profiles.push({
          domain: competitor,
          domain_rating: metrics.domain_rank || 0,
          referring_domains: metrics.referring_domains || 0,
          backlinks: metrics.backlinks || 0,
          organic_traffic_estimate: 0, // Would need additional API
          organic_keywords: 0, // Would need additional API
          page_authority_avg: metrics.domain_rank * 0.8 || 0, // Estimate
        });
      } catch (error) {
        this.logger.error(`Failed to get profile for ${competitor}:`, error);
      }
    }

    return profiles;
  }

  /**
   * Analyze keyword gap using DataForSEO Ranked Keywords API
   */
  private async analyzeKeywordGap(
    domain: string,
    competitors: string[],
    targetKeywords: string[]
  ): Promise<KeywordGapData> {
    try {
      const ownRankings = await this.getKeywordRankings(domain);
      const competitorRankings = await Promise.all(
        competitors.slice(0, 3).map(c => this.getKeywordRankings(c))
      );

      const ownKeywords = new Set(ownRankings.map(k => k.keyword));
      const competitorKeywordsMap = new Map<string, number[]>();

      competitorRankings.forEach(rankings => {
        rankings.forEach(r => {
          if (!competitorKeywordsMap.has(r.keyword)) {
            competitorKeywordsMap.set(r.keyword, []);
          }
          competitorKeywordsMap.get(r.keyword).push(r.position);
        });
      });

      const missing = Array.from(competitorKeywordsMap.keys()).filter(k => !ownKeywords.has(k));
      const shared = Array.from(ownKeywords).filter(k => competitorKeywordsMap.has(k));
      const exclusive = Array.from(ownKeywords).filter(k => !competitorKeywordsMap.has(k));

      let rankingWins = 0;
      let rankingLosses = 0;
      shared.forEach(keyword => {
        const ownPos = ownRankings.find(r => r.keyword === keyword)?.position || 100;
        const competitorPositions = competitorKeywordsMap.get(keyword) || [];
        const avgCompetitorPos = competitorPositions.length > 0
          ? competitorPositions.reduce((a, b) => a + b, 0) / competitorPositions.length
          : 100;

        if (ownPos < avgCompetitorPos) rankingWins++;
        else rankingLosses++;
      });

      const allCompetitorPositions = Array.from(competitorKeywordsMap.values()).flat();
      const avgPosition = allCompetitorPositions.length > 0
        ? allCompetitorPositions.reduce((a, b) => a + b, 0) / allCompetitorPositions.length
        : 0;

      return {
        missing_keywords: missing.slice(0, 100),
        shared_keywords: shared,
        exclusive_keywords: exclusive,
        competitor_avg_position: Math.round(avgPosition * 10) / 10,
        ranking_wins: rankingWins,
        ranking_losses: rankingLosses,
        win_rate: (rankingWins + rankingLosses) > 0
          ? Math.round((rankingWins / (rankingWins + rankingLosses)) * 100 * 10) / 10
          : 0,
      };
    } catch (error) {
      this.logger.error('Keyword gap analysis failed:', error);
      return {
        missing_keywords: [],
        shared_keywords: [],
        exclusive_keywords: [],
        competitor_avg_position: 0,
        ranking_wins: 0,
        ranking_losses: 0,
        win_rate: 0,
      };
    }
  }

  /**
   * Get keyword rankings for a domain via DataForSEO
   */
  private async getKeywordRankings(domain: string): Promise<{keyword: string, position: number}[]> {
    try {
      const response = await this.dataForSeoService['post']('dataforseo_labs/google/ranked_keywords/live', [{
        target: domain,
        location_code: 2840,
        language_code: 'en',
        limit: 100,
        filters: ['search_volume', '>', 100]
      }]);

      const items = response?.tasks?.[0]?.result?.[0]?.items || [];
      return items.map(item => ({
        keyword: item.keyword_data?.keyword || '',
        position: item.ranked_serp_element?.serp_item?.rank_absolute || 100
      })).filter(k => k.keyword);
    } catch (error) {
      this.logger.error(`Failed to get rankings for ${domain}:`, error);
      return [];
    }
  }

  /**
   * Analyze backlink gap using DataForSEO backlink data
   */
  private async analyzeBacklinkGap(domain: string, competitors: string[]): Promise<BacklinkGapData> {
    const ownMetrics = await this.dataForSeoService.getDomainMetrics(domain);
    const competitorDomains: string[] = [];
    let totalNewLinksRate = 0;
    let competitorCount = 0;

    for (const competitor of competitors.slice(0, 5)) {
      try {
        const metrics = await this.dataForSeoService.getDomainMetrics(competitor);
        if (metrics.referring_domains > ownMetrics.referring_domains) {
          competitorDomains.push(competitor);
        }

        // Get backlink history for new links rate
        const history = await this.getBacklinkHistory(competitor);
        if (history.new_links_rate > 0) {
          totalNewLinksRate += history.new_links_rate;
          competitorCount++;
        }
      } catch (error) {
        this.logger.error(`Failed to analyze backlinks for ${competitor}:`, error);
      }
    }

    const gapScore = Math.min(100, Math.max(0, 100 - (ownMetrics.referring_domains / 100)));
    const avgNewLinksRate = competitorCount > 0 ? totalNewLinksRate / competitorCount : 0;

    return {
      competitor_unique_domains: competitorDomains,
      gap_score: Math.round(gapScore),
      top_opportunities: competitorDomains.slice(0, 10),
      competitor_new_links_rate: Math.round(avgNewLinksRate),
    };
  }

  /**
   * Get backlink history to calculate new links rate
   */
  private async getBacklinkHistory(domain: string): Promise<{new_links_rate: number}> {
    try {
      const response = await this.dataForSeoService['post']('backlinks/history/live', [{
        target: domain,
        date_from: this.getDateDaysAgo(30),
        date_to: this.getCurrentDate()
      }]);

      const items = response?.tasks?.[0]?.result?.[0]?.items || [];
      if (items.length < 2) return { new_links_rate: 0 };

      const latest = items[items.length - 1];
      const previous = items[0];
      const newLinks = (latest.new_referring_domains || 0) - (previous.new_referring_domains || 0);
      const daysElapsed = 30;

      return {
        new_links_rate: daysElapsed > 0 ? Math.round((newLinks / daysElapsed) * 30) : 0
      };
    } catch (error) {
      this.logger.error(`Failed to get backlink history for ${domain}:`, error);
      return { new_links_rate: 0 };
    }
  }

  /**
   * Analyze content gap by crawling competitor pages and analyzing content
   */
  private async analyzeContentGap(domain: string, competitors: string[]) {
    try {
      const ownPages = await this.crawlTopPages(domain);
      const competitorPages = await Promise.all(
        competitors.slice(0, 3).map(c => this.crawlTopPages(c))
      );

      const ownTopics = this.extractTopics(ownPages);
      const competitorTopics = new Set<string>();
      competitorPages.flat().forEach(page => {
        this.extractTopics([page]).forEach(t => competitorTopics.add(t));
      });

      const missingTopics = Array.from(competitorTopics).filter(t => !ownTopics.has(t));
      const ownAvgDepth = this.calculateAverageWordCount(ownPages);
      const competitorAvgDepth = this.calculateAverageWordCount(competitorPages.flat());

      const depthScore = competitorAvgDepth > 0
        ? Math.round((ownAvgDepth / competitorAvgDepth) * 100)
        : 100;

      const formatVariety = this.detectContentFormats(competitorPages.flat());
      const topPages = competitorPages.flat().slice(0, 10).map(p => p.url);
      const pillarGap = missingTopics.length > 5;

      const ownFreshness = this.calculateContentFreshness(ownPages);
      const competitorFreshness = this.calculateContentFreshness(competitorPages.flat());
      const freshnessScore = competitorFreshness > 0
        ? Math.round((ownFreshness / competitorFreshness) * 100)
        : 100;

      return {
        topics_count: missingTopics.length,
        depth_score: Math.min(100, depthScore),
        format_variety: formatVariety,
        top_pages: topPages,
        pillar_gap: pillarGap,
        freshness_score: Math.min(100, freshnessScore),
      };
    } catch (error) {
      this.logger.error('Content gap analysis failed:', error);
      return {
        topics_count: 0,
        depth_score: 50,
        format_variety: [],
        top_pages: [],
        pillar_gap: false,
        freshness_score: 50,
      };
    }
  }

  /**
   * Crawl top pages of a domain
   */
  private async crawlTopPages(domain: string): Promise<any[]> {
    try {
      const response = await this.dataForSeoService['post']('dataforseo_labs/google/top_pages/live', [{
        target: domain,
        location_code: 2840,
        language_code: 'en',
        limit: 10
      }]);

      const items = response?.tasks?.[0]?.result?.[0]?.items || [];
      return items.map(item => ({
        url: item.page,
        word_count: item.metrics?.etv || 0,
        last_modified: item.metrics?.timestamp || Date.now()
      }));
    } catch (error) {
      this.logger.error(`Failed to crawl top pages for ${domain}:`, error);
      return [];
    }
  }

  /**
   * Extract topics from pages using URL analysis
   */
  private extractTopics(pages: any[]): Set<string> {
    const topics = new Set<string>();
    pages.forEach(page => {
      try {
        const url = new URL(page.url);
        const pathSegments = url.pathname.split('/').filter(s => s && s.length > 3);
        pathSegments.forEach(segment => {
          const normalized = segment.replace(/-/g, ' ').toLowerCase();
          if (normalized.length > 3) topics.add(normalized);
        });
      } catch (error) {
        // Skip invalid URLs
      }
    });
    return topics;
  }

  /**
   * Calculate average word count across pages
   */
  private calculateAverageWordCount(pages: any[]): number {
    if (pages.length === 0) return 0;
    const total = pages.reduce((sum, page) => sum + (page.word_count || 0), 0);
    return Math.round(total / pages.length);
  }

  /**
   * Detect content formats from URLs
   */
  private detectContentFormats(pages: any[]): string[] {
    const formats = new Set<string>();
    pages.forEach(page => {
      const url = page.url.toLowerCase();
      if (url.includes('/blog') || url.includes('/article')) formats.add('blog');
      if (url.includes('/video') || url.includes('youtube') || url.includes('watch')) formats.add('video');
      if (url.includes('/guide') || url.includes('/tutorial')) formats.add('guide');
      if (url.includes('/tool') || url.includes('/calculator')) formats.add('tool');
      if (url.includes('/infographic')) formats.add('infographic');
    });
    return Array.from(formats);
  }

  /**
   * Calculate content freshness score (higher = more recent)
   */
  private calculateContentFreshness(pages: any[]): number {
    if (pages.length === 0) return 0;
    const now = Date.now();
    const avgAge = pages.reduce((sum, page) => {
      const age = now - (page.last_modified || now);
      return sum + age;
    }, 0) / pages.length;

    const daysOld = avgAge / (1000 * 60 * 60 * 24);
    return Math.max(0, 100 - daysOld);
  }

  /**
   * Estimate traffic share using DataForSEO traffic analytics
   */
  private async estimateTrafficShare(domain: string, profiles: CompetitorProfile[]) {
    try {
      const ownTraffic = await this.getTrafficEstimate(domain);
      const competitorTraffic = await Promise.all(
        profiles.slice(0, 5).map(p => this.getTrafficEstimate(p.domain))
      );

      const validCompetitorTraffic = competitorTraffic.filter(t => t > 0);
      const totalCompetitorTraffic = validCompetitorTraffic.reduce((sum, t) => sum + t, 0);
      const avgCompetitorTraffic = validCompetitorTraffic.length > 0
        ? totalCompetitorTraffic / validCompetitorTraffic.length
        : 0;

      const totalTraffic = ownTraffic + totalCompetitorTraffic;
      const ownShare = totalTraffic > 0 ? (ownTraffic / totalTraffic) * 100 : 50;

      // Get traffic growth comparison
      const ownGrowth = await this.getTrafficGrowth(domain);
      const competitorGrowth = await Promise.all(
        profiles.slice(0, 3).map(p => this.getTrafficGrowth(p.domain))
      );
      const avgCompetitorGrowth = competitorGrowth.length > 0
        ? competitorGrowth.reduce((a, b) => a + b, 0) / competitorGrowth.length
        : 0;
      const growthComparison = ownGrowth - avgCompetitorGrowth;

      // Get top traffic pages
      const topPages = await this.getTopTrafficPages(profiles.slice(0, 3).map(p => p.domain));

      return {
        own_share: Math.round(ownShare * 10) / 10,
        competitor_avg: Math.round(avgCompetitorTraffic),
        growth_comparison: Math.round(growthComparison * 10) / 10,
        top_pages: topPages,
      };
    } catch (error) {
      this.logger.error('Traffic share estimation failed:', error);
      return {
        own_share: 50,
        competitor_avg: 0,
        growth_comparison: 0,
        top_pages: [],
      };
    }
  }

  /**
   * Get traffic estimate for a domain
   */
  private async getTrafficEstimate(domain: string): Promise<number> {
    try {
      const response = await this.dataForSeoService['post']('dataforseo_labs/google/domain_metrics/live', [{
        target: domain,
        location_code: 2840,
        language_code: 'en'
      }]);

      const metrics = response?.tasks?.[0]?.result?.[0]?.metrics || {};
      return metrics.organic?.etv || 0;
    } catch (error) {
      this.logger.error(`Failed to get traffic for ${domain}:`, error);
      return 0;
    }
  }

  /**
   * Get traffic growth over last 30 days
   */
  private async getTrafficGrowth(domain: string): Promise<number> {
    try {
      const response = await this.dataForSeoService['post']('dataforseo_labs/google/historical_serps/live', [{
        target: domain,
        location_code: 2840,
        language_code: 'en',
        date_from: this.getDateDaysAgo(30),
        date_to: this.getCurrentDate()
      }]);

      const items = response?.tasks?.[0]?.result?.[0]?.items || [];
      if (items.length < 2) return 0;

      const latest = items[items.length - 1];
      const previous = items[0];
      const latestTraffic = latest.metrics?.organic?.etv || 0;
      const previousTraffic = previous.metrics?.organic?.etv || 0;

      return previousTraffic > 0
        ? ((latestTraffic - previousTraffic) / previousTraffic) * 100
        : 0;
    } catch (error) {
      this.logger.error(`Failed to get traffic growth for ${domain}:`, error);
      return 0;
    }
  }

  /**
   * Get top traffic pages from competitors
   */
  private async getTopTrafficPages(domains: string[]): Promise<string[]> {
    const allPages: string[] = [];

    for (const domain of domains) {
      try {
        const pages = await this.crawlTopPages(domain);
        allPages.push(...pages.slice(0, 3).map(p => p.url));
      } catch (error) {
        this.logger.error(`Failed to get top pages for ${domain}:`, error);
      }
    }

    return allPages.slice(0, 10);
  }

  /**
   * Analyze SERP features using Serper API
   */
  private async analyzeSerpFeatures(domain: string, competitors: string[], keywords: string[]) {
    try {
      let snippetWins = 0;
      let snippetLosses = 0;
      let paaCount = 0;
      let localPackFound = false;
      let totalFeatures = 0;

      for (const keyword of keywords.slice(0, 10)) {
        try {
          const response = await axios.post(
            'https://google.serper.dev/search',
            { q: keyword, num: 10 },
            { headers: { 'X-API-KEY': this.serperApiKey, 'Content-Type': 'application/json' } }
          );

          // Check featured snippet
          if (response.data?.answerBox) {
            totalFeatures++;
            const snippetDomain = this.extractDomain(response.data.answerBox.link);
            if (snippetDomain === domain) {
              snippetWins++;
            } else if (competitors.includes(snippetDomain)) {
              snippetLosses++;
            }
          }

          // Check People Also Ask
          if (response.data?.peopleAlsoAsk) {
            paaCount += response.data.peopleAlsoAsk.length;
            totalFeatures++;
          }

          // Check Local Pack
          if (response.data?.localResults) {
            localPackFound = true;
            totalFeatures++;
          }

          // Check other SERP features
          if (response.data?.knowledgeGraph) totalFeatures++;
          if (response.data?.relatedSearches) totalFeatures++;

        } catch (error) {
          this.logger.error(`Failed to analyze SERP for keyword "${keyword}":`, error);
        }
      }

      const paaPresence = keywords.length > 0
        ? Math.round((paaCount / keywords.length) * 100)
        : 0;

      const coverageScore = totalFeatures > 0
        ? Math.round(((snippetWins + paaCount) / totalFeatures) * 100)
        : 0;

      return {
        snippet_wins: snippetWins,
        snippet_losses: snippetLosses,
        paa_presence: Math.min(100, paaPresence),
        local_pack: localPackFound,
        coverage_score: Math.min(100, coverageScore),
      };
    } catch (error) {
      this.logger.error('SERP features analysis failed:', error);
      return {
        snippet_wins: 0,
        snippet_losses: 0,
        paa_presence: 0,
        local_pack: false,
        coverage_score: 0,
      };
    }
  }

  /**
   * Extract domain from URL
   */
  private extractDomain(url: string): string {
    try {
      return new URL(url).hostname.replace('www.', '');
    } catch {
      return '';
    }
  }

  /**
   * Calculate authority gap score
   */
  private calculateAuthorityGap(ownRating: number, competitorAvg: number): number {
    if (competitorAvg === 0) return 0;
    const gap = ((competitorAvg - ownRating) / competitorAvg) * 100;
    return Math.round(Math.max(-100, Math.min(100, gap)));
  }

  /**
   * Calculate keyword gap score
   */
  private calculateKeywordGapScore(gap: KeywordGapData): number {
    const total = gap.missing_keywords.length + gap.shared_keywords.length;
    if (total === 0) return 0;
    return Math.round((gap.missing_keywords.length / total) * 100);
  }

  /**
   * Calculate SERP visibility score
   */
  private calculateSerpVisibilityScore(gap: KeywordGapData): number {
    const total = gap.ranking_wins + gap.ranking_losses;
    if (total === 0) return 50;
    return Math.round((gap.ranking_wins / total) * 100);
  }

  /**
   * Calculate average of number array
   */
  private calculateAverage(values: number[]): number {
    if (values.length === 0) return 0;
    return values.reduce((sum, val) => sum + val, 0) / values.length;
  }

  /**
   * Get anchor text strategy comparison
   */
  private async getAnchorTextStrategy(domain: string, competitors: string[]): Promise<string> {
    try {
      const ownAnchors = await this.getAnchorTextDistribution(domain);
      const competitorAnchors = await Promise.all(
        competitors.map(c => this.getAnchorTextDistribution(c))
      );

      const ownBranded = ownAnchors.branded;
      const avgCompetitorBranded = competitorAnchors.reduce((sum, a) => sum + a.branded, 0) / competitorAnchors.length;

      if (ownBranded > avgCompetitorBranded + 20) return 'over-optimized (too branded)';
      if (ownBranded < avgCompetitorBranded - 20) return 'under-optimized (not enough branded)';

      const ownExact = ownAnchors.exact;
      const avgCompetitorExact = competitorAnchors.reduce((sum, a) => sum + a.exact, 0) / competitorAnchors.length;

      if (ownExact > avgCompetitorExact + 15) return 'risky (too many exact match)';
      if (ownExact < avgCompetitorExact - 15) return 'conservative (more generic anchors)';

      return 'balanced (similar to competitors)';
    } catch (error) {
      this.logger.error('Anchor text strategy analysis failed:', error);
      return 'unknown';
    }
  }

  /**
   * Get anchor text distribution for a domain
   */
  private async getAnchorTextDistribution(domain: string): Promise<{branded: number, exact: number, generic: number}> {
    try {
      const response = await this.dataForSeoService['post']('backlinks/anchors/live', [{
        target: domain,
        limit: 100
      }]);

      const items = response?.tasks?.[0]?.result?.[0]?.items || [];
      let branded = 0;
      let exact = 0;
      let generic = 0;
      const domainName = domain.replace(/\.(com|net|org|io|co).*/, '');

      items.forEach(item => {
        const anchor = (item.anchor || '').toLowerCase();
        const totalRefs = item.referring_links || 1;

        if (anchor.includes(domainName)) {
          branded += totalRefs;
        } else if (anchor.split(' ').length <= 3 && anchor.length > 3) {
          exact += totalRefs;
        } else {
          generic += totalRefs;
        }
      });

      const total = branded + exact + generic || 1;
      return {
        branded: Math.round((branded / total) * 100),
        exact: Math.round((exact / total) * 100),
        generic: Math.round((generic / total) * 100),
      };
    } catch (error) {
      this.logger.error(`Failed to get anchor text for ${domain}:`, error);
      return { branded: 0, exact: 0, generic: 0 };
    }
  }

  /**
   * Get date N days ago in YYYY-MM-DD format
   */
  private getDateDaysAgo(days: number): string {
    const date = new Date();
    date.setDate(date.getDate() - days);
    return date.toISOString().split('T')[0];
  }

  /**
   * Get current date in YYYY-MM-DD format
   */
  private getCurrentDate(): string {
    return new Date().toISOString().split('T')[0];
  }
}
