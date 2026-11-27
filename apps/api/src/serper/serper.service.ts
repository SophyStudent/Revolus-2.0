import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';

export interface SerperSearchResult {
    position: number;
    title: string;
    link: string;
    snippet: string;
    domain: string;
}

export interface SerperKeywordData {
    keyword: string;
    searchVolume: number;
    competition: string;
    competitionScore: number;
    organicResults: SerperSearchResult[];
}

@Injectable()
export class SerperService {
    private readonly logger = new Logger(SerperService.name);
    private readonly apiKey: string;
    private readonly baseUrl = 'https://google.serper.dev';

    constructor() {
        this.apiKey = process.env.SERPER_API_KEY || '';

        if (!this.apiKey || this.apiKey === 'your_serper_api_key_here') {
            this.logger.warn('Serper API key not configured. Service will return empty results.');
        }
    }

    /**
     * Search Google for a keyword and get organic results
     */
    async search(query: string, location: string = 'United States'): Promise<SerperSearchResult[]> {
        if (!this.apiKey || this.apiKey === 'your_serper_api_key_here') {
            this.logger.warn('Serper API key not configured. Returning empty results.');
            return [];
        }

        this.logger.log(`Searching Google for: ${query}`);

        try {
            const response = await axios.post(`${this.baseUrl}/search`, {
                q: query,
                location,
                num: 10
            }, {
                headers: {
                    'X-API-KEY': this.apiKey,
                    'Content-Type': 'application/json'
                },
                timeout: 10000
            });

            const results: SerperSearchResult[] = (response.data?.organic || []).map((result: any, index: number) => ({
                position: index + 1,
                title: result.title || '',
                link: result.link || '',
                snippet: result.snippet || '',
                domain: new URL(result.link).hostname
            }));

            this.logger.log(`Found ${results.length} organic results for: ${query}`);
            return results;
        } catch (error: any) {
            this.logger.error(`Serper search failed: ${error.message}`);
            return [];
        }
    }

    /**
     * Get keyword competition data
     */
    async getKeywordCompetition(keyword: string): Promise<{
        competition: string;
        competitionScore: number;
        topCompetitors: string[];
    }> {
        if (!this.apiKey || this.apiKey === 'your_serper_api_key_here') {
            return { competition: 'unknown', competitionScore: 0, topCompetitors: [] };
        }

        this.logger.log(`Getting keyword competition for: ${keyword}`);

        try {
            const results = await this.search(keyword);

            // Analyze competition based on domain authority of top results
            const topCompetitors = results.slice(0, 5).map(r => r.domain);
            const uniqueDomains = new Set(topCompetitors);

            // Heuristic: more unique domains in top 5 = higher competition
            const competitionScore = Math.min(100, uniqueDomains.size * 20);
            const competition = competitionScore >= 70 ? 'high' : competitionScore >= 40 ? 'medium' : 'low';

            return {
                competition,
                competitionScore,
                topCompetitors: Array.from(uniqueDomains)
            };
        } catch (error: any) {
            this.logger.error(`Failed to get keyword competition: ${error.message}`);
            return { competition: 'unknown', competitionScore: 0, topCompetitors: [] };
        }
    }

    /**
     * Analyze competitor content for a keyword
     */
    async analyzeCompetitorContent(keyword: string, targetUrl: string): Promise<{
        targetPosition: number | null;
        competitorsAbove: number;
        topCompetitorSnippets: string[];
        averageSnippetLength: number;
    }> {
        if (!this.apiKey || this.apiKey === 'your_serper_api_key_here') {
            return {
                targetPosition: null,
                competitorsAbove: 0,
                topCompetitorSnippets: [],
                averageSnippetLength: 0
            };
        }

        this.logger.log(`Analyzing competitor content for keyword: ${keyword}`);

        try {
            const results = await this.search(keyword);

            // Find target URL position
            const targetDomain = new URL(targetUrl).hostname;
            const targetResult = results.find(r => r.domain === targetDomain);
            const targetPosition = targetResult ? targetResult.position : null;

            // Get competitors above target
            const competitorsAbove = targetPosition ? targetPosition - 1 : results.length;

            // Get top 3 competitor snippets
            const topCompetitorSnippets = results
                .filter(r => r.domain !== targetDomain)
                .slice(0, 3)
                .map(r => r.snippet);

            // Calculate average snippet length
            const totalLength = topCompetitorSnippets.reduce((sum, snippet) => sum + snippet.length, 0);
            const averageSnippetLength = topCompetitorSnippets.length > 0
                ? Math.round(totalLength / topCompetitorSnippets.length)
                : 0;

            return {
                targetPosition,
                competitorsAbove,
                topCompetitorSnippets,
                averageSnippetLength
            };
        } catch (error: any) {
            this.logger.error(`Failed to analyze competitor content: ${error.message}`);
            return {
                targetPosition: null,
                competitorsAbove: 0,
                topCompetitorSnippets: [],
                averageSnippetLength: 0
            };
        }
    }

    /**
     * Check if a URL is indexed in Google
     */
    async checkIndexation(url: string): Promise<boolean> {
        if (!this.apiKey || this.apiKey === 'your_serper_api_key_here') {
            return false;
        }

        this.logger.log(`Checking indexation for: ${url}`);

        try {
            const domain = new URL(url).hostname;
            const response = await axios.post(`${this.baseUrl}/search`, {
                q: `site:${domain}`,
                num: 10
            }, {
                headers: {
                    'X-API-KEY': this.apiKey,
                    'Content-Type': 'application/json'
                },
                timeout: 10000
            });

            const isIndexed = response.data?.organic && response.data.organic.length > 0;
            this.logger.log(`Indexation status for ${url}: ${isIndexed ? 'Indexed' : 'Not indexed'}`);

            return isIndexed;
        } catch (error: any) {
            this.logger.error(`Indexation check failed: ${error.message}`);
            return false;
        }
    }
}
