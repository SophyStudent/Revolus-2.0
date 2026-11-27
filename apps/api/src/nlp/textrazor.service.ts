import { Injectable, Logger } from '@nestjs/common';
import * as TextRazor from 'textrazor';

export interface TextRazorEntity {
    entityId: string;
    type: string[];
    matchedText: string;
    relevanceScore: number;
    confidenceScore: number;
    wikiLink?: string;
}

export interface TextRazorTopic {
    label: string;
    score: number;
    wikiLink?: string;
}

export interface TextRazorKeyword {
    phrase: string;
    score: number;
}

export interface TextRazorAnalysisResult {
    entities: TextRazorEntity[];
    topics: TextRazorTopic[];
    keywords: TextRazorKeyword[];
    language: string;
    languageIsReliable: boolean;
}

@Injectable()
export class TextRazorService {
    private readonly logger = new Logger(TextRazorService.name);
    private client: any;

    constructor() {
        const apiKey = process.env.TEXTRAZOR_API_KEY;

        if (!apiKey || apiKey === 'your_textrazor_api_key_here') {
            this.logger.warn('TextRazor API key not configured. Service will return empty results.');
            this.client = null;
        } else {
            this.client = new TextRazor(apiKey);
            this.logger.log('TextRazor client initialized');
        }
    }

    /**
     * Analyze text using TextRazor API
     * Extracts entities, topics, and keywords
     */
    async analyzeText(text: string): Promise<TextRazorAnalysisResult> {
        if (!this.client) {
            this.logger.warn('TextRazor client not initialized. Returning empty results.');
            return {
                entities: [],
                topics: [],
                keywords: [],
                language: 'en',
                languageIsReliable: false,
            };
        }

        this.logger.log(`Analyzing text with TextRazor (${text.length} chars)`);

        try {
            // Configure extractors
            this.client.setExtractors(['entities', 'topics', 'words', 'phrases']);
            this.client.setLanguageOverride('eng');

            // Analyze text
            const response = await new Promise<any>((resolve, reject) => {
                this.client.exec(text, (error: any, result: any) => {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(result);
                    }
                });
            });

            // Extract entities
            const entities: TextRazorEntity[] = (response.response?.entities || []).map((entity: any) => ({
                entityId: entity.entityId || '',
                type: entity.type || [],
                matchedText: entity.matchedText || '',
                relevanceScore: entity.relevanceScore || 0,
                confidenceScore: entity.confidenceScore || 0,
                wikiLink: entity.wikiLink || undefined,
            }));

            // Extract topics
            const topics: TextRazorTopic[] = (response.response?.topics || []).map((topic: any) => ({
                label: topic.label || '',
                score: topic.score || 0,
                wikiLink: topic.wikiLink || undefined,
            }));

            // Extract keywords (from phrases with high relevance)
            const keywords: TextRazorKeyword[] = (response.response?.nounPhrases || [])
                .filter((phrase: any) => phrase.score > 0.5)
                .map((phrase: any) => ({
                    phrase: phrase.phrase || '',
                    score: phrase.score || 0,
                }))
                .slice(0, 50); // Top 50 keywords

            this.logger.log(`TextRazor analysis complete: ${entities.length} entities, ${topics.length} topics, ${keywords.length} keywords`);

            return {
                entities,
                topics,
                keywords,
                language: response.response?.language || 'en',
                languageIsReliable: response.response?.languageIsReliable || false,
            };
        } catch (error: any) {
            this.logger.error(`TextRazor analysis failed: ${error.message}`);
            throw error;
        }
    }

    /**
     * Extract keywords only (faster, cheaper)
     */
    async extractKeywords(text: string): Promise<TextRazorKeyword[]> {
        if (!this.client) {
            this.logger.warn('TextRazor client not initialized. Returning empty keywords.');
            return [];
        }

        this.logger.log(`Extracting keywords with TextRazor (${text.length} chars)`);

        try {
            this.client.setExtractors(['words', 'phrases']);
            this.client.setLanguageOverride('eng');

            const response = await new Promise<any>((resolve, reject) => {
                this.client.exec(text, (error: any, result: any) => {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(result);
                    }
                });
            });

            const keywords: TextRazorKeyword[] = (response.response?.nounPhrases || [])
                .filter((phrase: any) => phrase.score > 0.5)
                .map((phrase: any) => ({
                    phrase: phrase.phrase || '',
                    score: phrase.score || 0,
                }))
                .slice(0, 50);

            this.logger.log(`Extracted ${keywords.length} keywords`);

            return keywords;
        } catch (error: any) {
            this.logger.error(`Keyword extraction failed: ${error.message}`);
            throw error;
        }
    }
}
