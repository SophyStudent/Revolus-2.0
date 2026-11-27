import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';
import robotsParser from 'robots-parser';
import * as cheerio from 'cheerio';

export interface AICrawlerPermissionMetrics {
  robots_txt_present: boolean;
  ai_crawlers_disallowed: boolean;
  llms_txt_present: boolean;
  ai_txt_present: boolean;
  specific_ai_rules_found: boolean;
  crawler_details?: {
    gptbot_allowed: boolean;
    claudebot_allowed: boolean;
    perplexitybot_allowed: boolean;
    ccbot_allowed: boolean;
    youbot_allowed: boolean;
  };
}

export interface AIContentStructureMetrics {
  faq_schema_present: boolean;
  faq_item_count: number;
  howto_schema_present: boolean;
  howto_step_count: number;
  eeat_author_info_present: boolean;
  eeat_contact_info_present: boolean;
  eeat_about_us_link: boolean;
  eeat_citation_of_sources: boolean;
  eeat_date_published_present: boolean;
  eeat_original_content_score: number; // Placeholder, will be integrated with NLP
  eeat_transparency_score: number; // Placeholder
  eeat_trust_signals_score: number; // Placeholder
  content_structure_score: number;
}

@Injectable()
export class AiVisibilityScannerService {
  private readonly logger = new Logger(AiVisibilityScannerService.name);

  private readonly aiCrawlers = [
    { name: 'GPTBot', userAgent: 'GPTBot', source: 'OpenAI' },
    { name: 'ClaudeBot', userAgent: 'ClaudeBot', source: 'Anthropic' },
    { name: 'PerplexityBot', userAgent: 'PerplexityBot', source: 'Perplexity' },
    { name: 'Google-Extended', userAgent: 'Google-Extended', source: 'Google' },
    { name: 'CCBot', userAgent: 'CCBot', source: 'Common Crawl' },
    { name: 'FacebookBot', userAgent: 'FacebookBot', source: 'Meta' },
    { name: 'ImagesiftBot', userAgent: 'ImagesiftBot', source: 'imagesift' },
    { name: 'Applebot-Extended', userAgent: 'Applebot-Extended', source: 'Apple' },
  ];

  /**
   * Analyze AI crawler permissions from robots.txt and related files
   */
  async checkAiCrawlerPermissions(url: string): Promise<AICrawlerPermissionMetrics> {
    try {
      this.logger.log(`Checking AI crawler permissions for: ${url}`);

      const urlObj = new URL(url);
      const robotsUrl = `${urlObj.protocol}//${urlObj.host}/robots.txt`;
      const llmsTxtUrl = `${urlObj.protocol}//${urlObj.host}/llms.txt`;

      // Fetch robots.txt
      let robotsContent: string | null = null;
      try {
        const robotsRes = await axios.get(robotsUrl, {
          timeout: 8000,
          validateStatus: () => true,
          headers: { 'User-Agent': 'RevolusBot/1.0' }
        });
        if (robotsRes.status === 200) {
          robotsContent = robotsRes.data;
        }
      } catch {
        this.logger.warn(`Could not fetch robots.txt from ${robotsUrl}`);
      }

      // Check /llms.txt
      let llmsTxtExists = false;
      try {
        const llmsRes = await axios.get(llmsTxtUrl, {
          timeout: 5000,
          validateStatus: () => true,
          headers: { 'User-Agent': 'RevolusBot/1.0' }
        });
        llmsTxtExists = llmsRes.status === 200;
      } catch {
        this.logger.warn(`Could not fetch llms.txt from ${llmsTxtUrl}`);
      }

      // Parse robots.txt for AI crawler permissions
      const robots = robotsContent ? robotsParser(robotsUrl, robotsContent) : null;

      const aiCrawlerStatuses = this.aiCrawlers.map(crawler => {
        const isBlocked = robots ? robots.isDisallowed(url, crawler.userAgent) : null;
        const isAllowed = robots ? robots.isAllowed(url, crawler.userAgent) : null;
        const hasRule = isBlocked !== null || isAllowed !== null;

        return {
          crawler: crawler.name,
          source: crawler.source,
          detected: hasRule,
          blocked: isBlocked === true,
          allowed: isAllowed === true,
        };
      });

      // Count blocked AI crawlers
      const blockedCount = aiCrawlerStatuses.filter(c => c.blocked).length;
      const allowedCount = aiCrawlerStatuses.filter(c => c.allowed).length;
      const detectedCount = aiCrawlerStatuses.filter(c => c.detected).length;

      // Determine AI bot status
      let aiBotStatus: 'allowed' | 'partially_blocked' | 'blocked' | 'no_rules' = 'no_rules';
      if (detectedCount > 0) {
        if (blockedCount === 0 && allowedCount > 0) {
          aiBotStatus = 'allowed';
        } else if (blockedCount > 0 && blockedCount < detectedCount) {
          aiBotStatus = 'partially_blocked';
        } else if (blockedCount >= detectedCount) {
          aiBotStatus = 'blocked';
        }
      }

      // LLMs.txt status
      const llmsTxtScore = llmsTxtExists ? 100 : 0;

      // Overall AI readiness score for access
      const aiAccessScore = aiBotStatus === 'allowed' ? 100 :
        aiBotStatus === 'no_rules' ? 70 :
        aiBotStatus === 'partially_blocked' ? 30 : 0;

      return {
        robots_txt_present: robotsContent !== null,
        ai_crawlers_disallowed: aiBotStatus === 'blocked' || aiBotStatus === 'partially_blocked',
        llms_txt_present: llmsTxtExists,
        ai_txt_present: false, // Placeholder for now, can be implemented similarly to llms.txt
        specific_ai_rules_found: detectedCount > 0,
        crawler_details: {
          gptbot_allowed: aiCrawlerStatuses.find(c => c.crawler === 'GPTBot')?.allowed ?? true,
          claudebot_allowed: aiCrawlerStatuses.find(c => c.crawler === 'ClaudeBot')?.allowed ?? true,
          perplexitybot_allowed: aiCrawlerStatuses.find(c => c.crawler === 'PerplexityBot')?.allowed ?? true,
          ccbot_allowed: aiCrawlerStatuses.find(c => c.crawler === 'CCBot')?.allowed ?? true,
          youbot_allowed: aiCrawlerStatuses.find(c => c.crawler === 'YouBot')?.allowed ?? true,
        },
      };
    } catch (error) {
      this.logger.error(`Error checking AI crawler permissions: ${error.message}`);
      return this.getDefaultAiCrawlerPermissionMetrics();
    }
  }

  /**
   * Analyze content structure for AI visibility, including schema and EEAT signals.
   */
  async analyzeContentStructure(url: string): Promise<AIContentStructureMetrics> {
    try {
      this.logger.log(`Analyzing AI content structure for: ${url}`);
      const response = await axios.get(url, { timeout: 15000 });
      const html = response.data;
      const $ = cheerio.load(html);

      const metrics: AIContentStructureMetrics = {
        faq_schema_present: false,
        faq_item_count: 0,
        howto_schema_present: false,
        howto_step_count: 0,
        eeat_author_info_present: false,
        eeat_contact_info_present: false,
        eeat_about_us_link: false,
        eeat_citation_of_sources: false,
        eeat_date_published_present: false,
        eeat_original_content_score: 0, // Placeholder, will be integrated with NLP
        eeat_transparency_score: 0, // Placeholder
        eeat_trust_signals_score: 0, // Placeholder
        content_structure_score: 0,
      };

      // 1. Schema Detection (FAQ, HowTo)
      $('script[type="application/ld+json"]').each((i, elem) => {
        try {
          const schema = JSON.parse($(elem).html() || '{}');
          if (Array.isArray(schema)) {
            schema.forEach(s => this.processSchema(s, metrics));
          } else {
            this.processSchema(schema, metrics);
          }
        } catch (e) {
          this.logger.warn(`Failed to parse JSON-LD schema: ${e.message}`);
        }
      });

      // 2. EEAT Signals
      metrics.eeat_author_info_present = this.detectAuthorInfo($);
      metrics.eeat_contact_info_present = this.detectContactInfo($);
      metrics.eeat_about_us_link = this.detectAboutUsLink($, url);
      metrics.eeat_citation_of_sources = this.detectCitations($);
      metrics.eeat_date_published_present = this.detectDatePublished($);

      // Calculate content structure score (simple heuristic for now)
      metrics.content_structure_score = this.calculateContentStructureScore(metrics);

      return metrics;
    } catch (error) {
      this.logger.error(`Error analyzing AI content structure for ${url}:`, error.message);
      return this.getDefaultAIContentStructureMetrics();
    }
  }

  private processSchema(schema: any, metrics: AIContentStructureMetrics) {
    if (schema['@type'] === 'FAQPage' && schema.mainEntity) {
      metrics.faq_schema_present = true;
      metrics.faq_item_count = schema.mainEntity.length;
    }
    if (schema['@type'] === 'HowTo' && schema.step) {
      metrics.howto_schema_present = true;
      metrics.howto_step_count = schema.step.length;
    }
  }

  private detectAuthorInfo($: cheerio.CheerioAPI): boolean {
    const authorSelectors = [
      '.author-name', '.post-author', '.article-author',
      'meta[name="author"]', 'a[rel="author"]',
    ];
    for (const selector of authorSelectors) {
      if ($(selector).length > 0) return true;
    }
    return false;
  }

  private detectContactInfo($: cheerio.CheerioAPI): boolean {
    const contactSelectors = [
      'a[href*="contact"]', 'a[href*="cdn-cgi/l/email-protection"]', // common email protection pattern
      'address', '.contact-info', '.footer-contact',
      'a[href^="tel:"]', 'a[href^="mailto:"]',
    ];
    for (const selector of contactSelectors) {
      if ($(selector).length > 0) return true;
    }
    return false;
  }

  private detectAboutUsLink($: cheerio.CheerioAPI, baseUrl: string): boolean {
    const aboutUsSelectors = [
      'a[href*="about"]', 'a[href*="about-us"]', 'a:contains("About Us")',
      'a:contains("About")',
    ];
    for (const selector of aboutUsSelectors) {
      const link = $(selector).attr('href');
      if (link) {
        // Basic check if it's a relative or internal link
        if (link.startsWith('/') || new URL(link, baseUrl).hostname === new URL(baseUrl).hostname) {
          return true;
        }
      }
    }
    return false;
  }

  private detectCitations($: cheerio.CheerioAPI): boolean {
    const citationSelectors = [
      'blockquote cite', 'q cite', '.references', '.citations',
      '[aria-label*="source"]', '[role*="doc-biblioref"]',
    ];
    for (const selector of citationSelectors) {
      if ($(selector).length > 0) return true;
    }
    return false;
  }

  private detectDatePublished($: cheerio.CheerioAPI): boolean {
    const dateSelectors = [
      'time[datetime]', '.post-date', '.article-date', '.published-date',
      'meta[property="article:published_time"]', 'meta[name="date"]',
    ];
    for (const selector of dateSelectors) {
      if ($(selector).length > 0) return true;
    }
    return false;
  }

  private calculateContentStructureScore(metrics: AIContentStructureMetrics): number {
    let score = 0;
    if (metrics.faq_schema_present) score += 20;
    if (metrics.howto_schema_present) score += 20;
    if (metrics.eeat_author_info_present) score += 10;
    if (metrics.eeat_contact_info_present) score += 10;
    if (metrics.eeat_about_us_link) score += 10;
    if (metrics.eeat_citation_of_sources) score += 10;
    if (metrics.eeat_date_published_present) score += 10;
    // Max score is 90 from these. Add placeholders for future NLP integrations
    score += metrics.eeat_original_content_score * 0.1; // Scale down for 0-100 range
    score += metrics.eeat_transparency_score * 0.1;
    score += metrics.eeat_trust_signals_score * 0.1;

    return Math.min(100, Math.round(score));
  }

  private getDefaultAIContentStructureMetrics(): AIContentStructureMetrics {
    return {
      faq_schema_present: false,
      faq_item_count: 0,
      howto_schema_present: false,
      howto_step_count: 0,
      eeat_author_info_present: false,
      eeat_contact_info_present: false,
      eeat_about_us_link: false,
      eeat_citation_of_sources: false,
      eeat_date_published_present: false,
      eeat_original_content_score: 0,
      eeat_transparency_score: 0,
      eeat_trust_signals_score: 0,
      content_structure_score: 0,
    };
  }


  private getDefaultAiCrawlerPermissionMetrics(): AICrawlerPermissionMetrics {
    return {
      robots_txt_present: false,
      ai_crawlers_disallowed: false,
      llms_txt_present: false,
      ai_txt_present: false,
      specific_ai_rules_found: false,
      crawler_details: {
        gptbot_allowed: true,
        claudebot_allowed: true,
        perplexitybot_allowed: true,
        ccbot_allowed: true,
        youbot_allowed: true,
      },
    };
  }
}