import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class DataForSeoService {
    private readonly logger = new Logger(DataForSeoService.name);
    private readonly baseUrl = 'https://api.dataforseo.com/v3';
    private readonly auth: string;

    constructor() {
        const login = process.env.DATAFORSEO_LOGIN?.trim() || '';
        const password = process.env.DATAFORSEO_PASSWORD?.trim() || '';

        if (!login || !password) {
            this.logger.warn('DataForSEO credentials not found in environment variables.');
            this.auth = '';
        } else {
            this.auth = Buffer.from(`${login}:${password}`).toString('base64');
        }
    }

    private async post(endpoint: string, data: any): Promise<any> {
        if (!this.auth) {
            throw new Error('DataForSEO credentials missing');
        }

        try {
            const response = await axios.post(`${this.baseUrl}/${endpoint}`, data, {
                headers: {
                    'Authorization': `Basic ${this.auth}`,
                    'Content-Type': 'application/json'
                }
            });
            return response.data;
        } catch (error) {
            this.logger.error(`DataForSEO API Error [${endpoint}]:`, error);
            // Return null or rethrow? Let's rethrow to handle in caller
            throw error;
        }
    }

    async getDomainRank(domain: string) {
        const postData = [{
            target: domain,
            language_code: "en",
            location_code: 2840
        }];
        // Using SimilarWeb or DataForSEO Traffic/Rank API
        return this.post('dataforseo_labs/google/historical_rank_overview/live', postData);
    }

    async getSerp(url: string) {
        const domain = new URL(url).hostname;
        const postData = [{
            language_code: "en",
            location_code: 2840,
            keyword: `site:${domain}`
        }];
        return this.post('serp/google/organic/live/advanced', postData);
    }

    async getBacklinks(domain: string) {
        const postData = [{
            target: domain,
            limit: 5,
            order_by: ["rank_source,desc"]
        }];
        // Checks summary first, then detailed list if needed
        return this.post('backlinks/summary/live', postData);
    }

    async getWhois(domain: string) {
        const postData = [{
            domain: domain
        }];
        return this.post('domain_analytics/whois/overview/live', postData);
    }

    async getDomainMetrics(domain: string) {
        try {
            const postData = [{
                target: domain
            }];
            const response = await this.post('backlinks/summary/live', postData);

            // Extract metrics from response
            const result = response?.tasks?.[0]?.result?.[0] || {};

            return {
                referring_domains: result.referring_domains || 0,
                backlinks: result.backlinks || 0,
                edu_links: result.referring_links_types?.edu || 0,
                gov_links: result.referring_links_types?.gov || 0,
                domain_rank: result.rank || 0,
                subnet_diversity: result.referring_subnets || 0,
                anchor_text_count: result.referring_links_attributes?.anchor || 0,
                top_pages: result.referring_pages || 0
            };
        } catch (error) {
            this.logger.error(`Failed to get domain metrics for ${domain}:`, error);
            return {
                referring_domains: 0,
                backlinks: 0,
                edu_links: 0,
                gov_links: 0,
                domain_rank: 0,
                subnet_diversity: 0,
                anchor_text_count: 0,
                top_pages: 0
            };
        }
    }
}
