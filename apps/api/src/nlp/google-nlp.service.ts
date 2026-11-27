import { Injectable, Logger } from '@nestjs/common';
import { LanguageServiceClient } from '@google-cloud/language';

@Injectable()
export class GoogleNlpService {
    private readonly logger = new Logger(GoogleNlpService.name);
    private client: LanguageServiceClient;

    constructor() {
        // Initialize Google Cloud Language client
        // Credentials are loaded from GOOGLE_APPLICATION_CREDENTIALS env var
        this.client = new LanguageServiceClient();
    }

    /**
     * Extract entities from text using Google NLP API
     */
    async extractEntities(text: string): Promise<any[]> {
        this.logger.log(`Extracting entities from text (${text.length} chars)`);

        try {
            const document = {
                content: text,
                type: 'PLAIN_TEXT' as const,
                language: 'en',
            };

            const request = {
                document,
                encodingType: 'UTF8' as const,
            };

            const [result] = await this.client.analyzeEntities(request);
            const entities = result.entities || [];

            this.logger.log(`Extracted ${entities.length} entities`);

            return entities.map((entity: any) => ({
                name: entity.name,
                type: entity.type,
                salience: entity.salience,
                mentions: entity.mentions?.length || 0,
            }));
        } catch (error: any) {
            this.logger.error(`Entity extraction failed: ${error.message}`);
            throw error;
        }
    }

    /**
     * Analyze sentiment of text using Google NLP API
     */
    async analyzeSentiment(text: string): Promise<{
        score: number;
        magnitude: number;
        sentences: any[];
    }> {
        this.logger.log(`Analyzing sentiment from text (${text.length} chars)`);

        try {
            const document = {
                content: text,
                type: 'PLAIN_TEXT' as const,
                language: 'en',
            };

            const request = {
                document,
            };

            const [result] = await this.client.analyzeSentiment(request);
            const sentiment = result.documentSentiment || {};
            const sentences = result.sentences || [];

            this.logger.log(`Sentiment score: ${sentiment.score}, magnitude: ${sentiment.magnitude}`);

            return {
                score: sentiment.score || 0,
                magnitude: sentiment.magnitude || 0,
                sentences: sentences.map((s: any) => ({
                    text: s.text?.content || '',
                    score: s.sentiment?.score || 0,
                    magnitude: s.sentiment?.magnitude || 0,
                })),
            };
        } catch (error: any) {
            this.logger.error(`Sentiment analysis failed: ${error.message}`);
            throw error;
        }
    }

    /**
     * Analyze syntax (parts of speech, dependencies) using Google NLP API
     */
    async analyzeSyntax(text: string): Promise<{
        tokens: any[];
        sentences: number;
    }> {
        this.logger.log(`Analyzing syntax from text (${text.length} chars)`);

        try {
            const document = {
                content: text,
                type: 'PLAIN_TEXT' as const,
                language: 'en',
            };

            const request = {
                document,
                encodingType: 'UTF8' as const,
            };

            const [result] = await this.client.analyzeSyntax(request);
            const tokens = result.tokens || [];
            const sentences = result.sentences || [];

            this.logger.log(`Analyzed ${tokens.length} tokens across ${sentences.length} sentences`);

            return {
                tokens: tokens.map((token: any) => ({
                    text: token.text?.content || '',
                    partOfSpeech: token.partOfSpeech?.tag || '',
                    dependencyEdge: token.dependencyEdge?.label || '',
                })),
                sentences: sentences.length,
            };
        } catch (error: any) {
            this.logger.error(`Syntax analysis failed: ${error.message}`);
            throw error;
        }
    }

    /**
     * Classify content into predefined categories
     */
    async classifyContent(text: string): Promise<any[]> {
        this.logger.log(`Classifying content (${text.length} chars)`);

        try {
            const document = {
                content: text,
                type: 'PLAIN_TEXT' as const,
                language: 'en',
            };

            const request = {
                document,
            };

            const [result] = await this.client.classifyText(request);
            const categories = result.categories || [];

            this.logger.log(`Classified into ${categories.length} categories`);

            return categories.map((cat: any) => ({
                name: cat.name,
                confidence: cat.confidence,
            }));
        } catch (error: any) {
            this.logger.error(`Content classification failed: ${error.message}`);
            throw error;
        }
    }
}
