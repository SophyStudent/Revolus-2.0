import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';
import * as cheerio from 'cheerio';
import { MetaService } from '../integrations/meta.service';

export interface SocialProfile {
  platform: string;
  url: string;
  handle?: string;
}

export interface SocialPresenceMetrics {
  platform_count: number;
  instagram_presence: boolean;
  facebook_presence: boolean;
  twitter_presence: boolean;
  linkedin_presence: boolean;
  youtube_presence: boolean;
  tiktok_presence: boolean;
  pinterest_presence: boolean;
  threads_presence: boolean;
  profiles: SocialProfile[];
}

export interface OpenGraphMetrics {
  open_graph_tags_present: boolean;
  og_title_present: boolean;
  og_description_present: boolean;
  og_image_present: boolean;
  twitter_card_present: boolean;
  twitter_card_type: string | null;
  og_url_matches_canonical: boolean;
  og_image_dimensions: string;
  og_tags: {
    title?: string;
    description?: string;
    image?: string;
    url?: string;
    type?: string;
    site_name?: string;
  };
  twitter_tags: {
    card?: string;
    site?: string;
    creator?: string;
    title?: string;
    description?: string;
    image?: string;
  };
}

@Injectable()
export class SocialScannerService {
  private readonly logger = new Logger(SocialScannerService.name);

  constructor(private readonly metaService: MetaService) {}

  private readonly platformPatterns = {
    instagram: [
      /https?:\/\/(www\.)?instagram\.com\/([a-zA-Z0-9._]+)/i,
      /instagram\.com\/([a-zA-Z0-9._]+)/i,
    ],
    facebook: [
      /https?:\/\/(www\.)?facebook\.com\/([a-zA-Z0-9._]+)/i,
      /fb\.com\/([a-zA-Z0-9._]+)/i,
    ],
    twitter: [
      /https?:\/\/(www\.)?(twitter|x)\.com\/([a-zA-Z0-9_]+)/i,
      /(twitter|x)\.com\/([a-zA-Z0-9_]+)/i,
    ],
    linkedin: [
      /https?:\/\/(www\.)?linkedin\.com\/(company|in)\/([a-zA-Z0-9-]+)/i,
      /linkedin\.com\/(company|in)\/([a-zA-Z0-9-]+)/i,
    ],
    youtube: [
      /https?:\/\/(www\.)?youtube\.com\/(channel|c|user|@)\/([a-zA-Z0-9_-]+)/i,
      /youtube\.com\/(channel|c|user|@)\/([a-zA-Z0-9_-]+)/i,
      /youtu\.be\/([a-zA-Z0-9_-]+)/i,
    ],
    tiktok: [
      /https?:\/\/(www\.)?tiktok\.com\/@([a-zA-Z0-9._]+)/i,
      /tiktok\.com\/@([a-zA-Z0-9._]+)/i,
    ],
    pinterest: [
      /https?:\/\/(www\.)?pinterest\.com\/([a-zA-Z0-9_]+)/i,
      /pinterest\.com\/([a-zA-Z0-9_]+)/i,
    ],
    threads: [
      /https?:\/\/(www\.)?threads\.net\/@([a-zA-Z0-9._]+)/i,
      /threads\.net\/@([a-zA-Z0-9._]+)/i,
    ],
  };

  async detectSocialProfiles(url: string): Promise<SocialPresenceMetrics> {
    try {
      this.logger.log(`Detecting social profiles for: ${url}`);

      const html = await this.fetchHTML(url);
      const profiles = this.extractSocialLinks(html);

      const metrics: SocialPresenceMetrics = {
        platform_count: profiles.length,
        instagram_presence: profiles.some((p) => p.platform === 'instagram'),
        facebook_presence: profiles.some((p) => p.platform === 'facebook'),
        twitter_presence: profiles.some((p) => p.platform === 'twitter'),
        linkedin_presence: profiles.some((p) => p.platform === 'linkedin'),
        youtube_presence: profiles.some((p) => p.platform === 'youtube'),
        tiktok_presence: profiles.some((p) => p.platform === 'tiktok'),
        pinterest_presence: profiles.some((p) => p.platform === 'pinterest'),
        threads_presence: profiles.some((p) => p.platform === 'threads'),
        profiles,
      };

      this.logger.log(
        `Detected ${metrics.platform_count} social profiles for ${url}`,
      );

      return metrics;
    } catch (error) {
      this.logger.error(`Error detecting social profiles: ${error.message}`);
      return this.getDefaultMetrics();
    }
  }

  private async fetchHTML(url: string): Promise<string> {
    try {
      this.logger.log(`Fetching HTML from: ${url}`);
      const response = await axios.get(url, {
        timeout: 15000,
        maxRedirects: 5,
        validateStatus: (status) => status < 500,
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.9',
        },
      });
      this.logger.log(`Successfully fetched HTML (${response.data.length} bytes)`);
      return response.data;
    } catch (error) {
      this.logger.error(`Error fetching HTML from ${url}: ${error.message}`);
      throw error;
    }
  }

  private extractSocialLinks(html: string): SocialProfile[] {
    const $ = cheerio.load(html);
    const profiles: SocialProfile[] = [];
    const foundUrls = new Set<string>();

    // Extract from <a> tags
    $('a[href]').each((_, element) => {
      const href = $(element).attr('href');
      if (href) {
        this.matchSocialPlatform(href, profiles, foundUrls);
      }
    });

    // Extract from meta tags (og:url, twitter:site, etc.)
    $('meta[property*="og:"], meta[name*="twitter:"]').each((_, element) => {
      const content = $(element).attr('content');
      if (content) {
        this.matchSocialPlatform(content, profiles, foundUrls);
      }
    });

    // Extract from script/JSON-LD
    $('script[type="application/ld+json"]').each((_, element) => {
      const jsonText = $(element).html();
      if (jsonText) {
        try {
          const jsonData = JSON.parse(jsonText);
          this.extractFromJSON(jsonData, profiles, foundUrls);
        } catch (e) {
          // Invalid JSON, skip
        }
      }
    });

    // Extract from plain text (rare but possible)
    const bodyText = $('body').text();
    this.matchSocialPlatform(bodyText, profiles, foundUrls);

    return profiles;
  }

  private matchSocialPlatform(
    text: string,
    profiles: SocialProfile[],
    foundUrls: Set<string>,
  ): void {
    if (!text) return;

    for (const [platform, patterns] of Object.entries(this.platformPatterns)) {
      for (const pattern of patterns) {
        const match = text.match(pattern);
        if (match) {
          const fullUrl = match[0].startsWith('http')
            ? match[0]
            : `https://${match[0]}`;

          // Avoid duplicates
          if (!foundUrls.has(fullUrl)) {
            foundUrls.add(fullUrl);

            const handle = this.extractHandle(platform, match);
            profiles.push({
              platform,
              url: fullUrl,
              handle,
            });
          }
        }
      }
    }
  }

  private extractHandle(platform: string, match: RegExpMatchArray): string {
    switch (platform) {
      case 'instagram':
      case 'facebook':
      case 'pinterest':
        return match[2] || '';
      case 'twitter':
        return match[3] || match[2] || '';
      case 'linkedin':
        return match[3] || '';
      case 'youtube':
        return match[3] || match[1] || '';
      case 'tiktok':
      case 'threads':
        return match[2] || '';
      default:
        return '';
    }
  }

  private extractFromJSON(
    data: any,
    profiles: SocialProfile[],
    foundUrls: Set<string>,
  ): void {
    if (typeof data !== 'object' || data === null) return;

    // Check for sameAs (common in schema.org)
    if (Array.isArray(data.sameAs)) {
      data.sameAs.forEach((url: string) => {
        this.matchSocialPlatform(url, profiles, foundUrls);
      });
    }

    // Recursively check nested objects
    for (const key in data) {
      if (typeof data[key] === 'object') {
        this.extractFromJSON(data[key], profiles, foundUrls);
      } else if (typeof data[key] === 'string') {
        this.matchSocialPlatform(data[key], profiles, foundUrls);
      }
    }
  }

  private getDefaultMetrics(): SocialPresenceMetrics {
    return {
      platform_count: 0,
      instagram_presence: false,
      facebook_presence: false,
      twitter_presence: false,
      linkedin_presence: false,
      youtube_presence: false,
      tiktok_presence: false,
      pinterest_presence: false,
      threads_presence: false,
      profiles: [],
    };
  }

  async analyzeOpenGraphTags(url: string): Promise<OpenGraphMetrics> {
    try {
      this.logger.log(`Analyzing Open Graph tags for: ${url}`);

      const html = await this.fetchHTML(url);
      const $ = cheerio.load(html);

      // Extract Open Graph tags
      const ogTags = {
        title: $('meta[property="og:title"]').attr('content'),
        description: $('meta[property="og:description"]').attr('content'),
        image: $('meta[property="og:image"]').attr('content'),
        url: $('meta[property="og:url"]').attr('content'),
        type: $('meta[property="og:type"]').attr('content'),
        site_name: $('meta[property="og:site_name"]').attr('content'),
      };

      // Extract Twitter Card tags
      const twitterTags = {
        card: $('meta[name="twitter:card"]').attr('content'),
        site: $('meta[name="twitter:site"]').attr('content'),
        creator: $('meta[name="twitter:creator"]').attr('content'),
        title: $('meta[name="twitter:title"]').attr('content'),
        description: $('meta[name="twitter:description"]').attr('content'),
        image: $('meta[name="twitter:image"]').attr('content'),
      };

      // Get canonical URL
      const canonicalUrl = $('link[rel="canonical"]').attr('href');

      // Check if OG URL matches canonical
      const ogUrlMatchesCanonical = ogTags.url
        ? ogTags.url === canonicalUrl || ogTags.url === url
        : false;

      // Validate OG image dimensions
      let imageDimensions = 'unknown';
      if (ogTags.image) {
        const imageWidth = $('meta[property="og:image:width"]').attr('content');
        const imageHeight = $('meta[property="og:image:height"]').attr('content');

        if (imageWidth && imageHeight) {
          const width = parseInt(imageWidth);
          const height = parseInt(imageHeight);

          // Facebook recommends 1200x630, minimum 600x315
          if (width >= 1200 && height >= 630) {
            imageDimensions = 'optimal';
          } else if (width >= 600 && height >= 315) {
            imageDimensions = 'acceptable';
          } else {
            imageDimensions = 'too_small';
          }
        } else {
          imageDimensions = 'not_specified';
        }
      } else {
        imageDimensions = 'no_image';
      }

      const metrics: OpenGraphMetrics = {
        open_graph_tags_present: !!(ogTags.title || ogTags.description || ogTags.image),
        og_title_present: !!ogTags.title,
        og_description_present: !!ogTags.description,
        og_image_present: !!ogTags.image,
        twitter_card_present: !!twitterTags.card,
        twitter_card_type: twitterTags.card || null,
        og_url_matches_canonical: ogUrlMatchesCanonical,
        og_image_dimensions: imageDimensions,
        og_tags: ogTags,
        twitter_tags: twitterTags,
      };

      this.logger.log(`Open Graph analysis complete for ${url}`);

      return metrics;
    } catch (error) {
      this.logger.error(`Error analyzing Open Graph tags: ${error.message}`);
      return this.getDefaultOpenGraphMetrics();
    }
  }

  private getDefaultOpenGraphMetrics(): OpenGraphMetrics {
    return {
      open_graph_tags_present: false,
      og_title_present: false,
      og_description_present: false,
      og_image_present: false,
      twitter_card_present: false,
      twitter_card_type: null,
      og_url_matches_canonical: false,
      og_image_dimensions: 'no_image',
      og_tags: {},
      twitter_tags: {},
    };
  }

  async getMetaAudienceMetrics(
    facebookPageId?: string,
    instagramBusinessAccountId?: string,
  ) {
    try {
      this.logger.log('Fetching Meta (Facebook/Instagram) audience metrics');
      return await this.metaService.getAudienceMetrics(
        facebookPageId,
        instagramBusinessAccountId,
      );
    } catch (error) {
      this.logger.error(`Error fetching Meta audience metrics: ${error.message}`);
      throw error;
    }
  }
}
