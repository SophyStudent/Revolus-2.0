import { Injectable, Logger } from '@nestjs/common';
import OpenAI from 'openai';
import { GoogleGenerativeAI } from '@google/generative-ai';
import Groq from 'groq-sdk';

export interface ContentQualityAnalysis {
    overallQuality: number; // 0-100
    informationValue: number; // 0-100
    uniqueness: number; // 0-100
    depth: number; // 0-100
    expertise: number; // 0-100
    trustworthiness: number; // 0-100
    engagement: number; // 0-100
    summary: string;
    strengths: string[];
    weaknesses: string[];
}

interface AIProvider {
    name: string;
    client: any;
    model: string;
    available: boolean;
}

@Injectable()
export class OpenRouterService {
    private readonly logger = new Logger(OpenRouterService.name);
    private providers: AIProvider[] = [];

    constructor() {
        this.initializeProviders();
    }

    private initializeProviders() {
        // OpenRouter
        const openrouterKey = process.env.OPENROUTER_API_KEY;
        const openrouterModel = process.env.OPENROUTER_MODEL;
        if (openrouterKey && openrouterKey !== 'your_openrouter_api_key_here' && openrouterModel) {
            this.providers.push({
                name: 'OpenRouter',
                client: new OpenAI({
                    baseURL: 'https://openrouter.ai/api/v1',
                    apiKey: openrouterKey,
                    defaultHeaders: {
                        'HTTP-Referer': process.env.APP_URL || 'https://revolus.app',
                        'X-Title': 'Revolus SEO Platform',
                    }
                }),
                model: openrouterModel,
                available: true
            });
            this.logger.log('OpenRouter provider initialized');
        }

        // Google Gemini
        const geminiKey = process.env.GEMINI_API_KEY;
        const geminiModel = process.env.GEMINI_MODEL;
        if (geminiKey && geminiKey !== 'your_gemini_api_key_here' && geminiModel) {
            this.providers.push({
                name: 'Gemini',
                client: new GoogleGenerativeAI(geminiKey),
                model: geminiModel,
                available: true
            });
            this.logger.log('Gemini provider initialized');
        }

        // Groq
        const groqKey = process.env.GROQ_API_KEY;
        const groqModel = process.env.GROQ_MODEL;
        if (groqKey && groqKey !== 'your_groq_api_key_here' && groqModel) {
            this.providers.push({
                name: 'Groq',
                client: new Groq({ apiKey: groqKey }),
                model: groqModel,
                available: true
            });
            this.logger.log('Groq provider initialized');
        }

        if (this.providers.length === 0) {
            this.logger.warn('No AI providers configured. Service will return default scores.');
        } else {
            this.logger.log(`Initialized ${this.providers.length} AI provider(s): ${this.providers.map(p => p.name).join(', ')}`);
        }
    }


    /**
     * Analyze content quality using AI with automatic fallback
     */
    async analyzeContentQuality(text: string, title: string = ''): Promise<ContentQualityAnalysis> {
        if (this.providers.length === 0) {
            this.logger.warn('No AI providers available. Returning default scores.');
            return this.getDefaultAnalysis();
        }

        this.logger.log(`Analyzing content quality (${text.length} chars)`);

        const prompt = `You are an expert SEO content analyst. Analyze the following web page content and provide a detailed quality assessment.

Title: ${title}

Content:
${text.substring(0, 4000)}

Provide your analysis in the following JSON format:
{
  "overallQuality": <0-100>,
  "informationValue": <0-100>,
  "uniqueness": <0-100>,
  "depth": <0-100>,
  "expertise": <0-100>,
  "trustworthiness": <0-100>,
  "engagement": <0-100>,
  "summary": "<brief summary of content quality>",
  "strengths": ["<strength 1>", "<strength 2>", "<strength 3>"],
  "weaknesses": ["<weakness 1>", "<weakness 2>", "<weakness 3>"]
}

Scoring criteria:
- overallQuality: Overall content quality (grammar, structure, clarity)
- informationValue: How valuable and useful the information is
- uniqueness: How original and unique the content is (not generic)
- depth: How comprehensive and detailed the content is
- expertise: Evidence of subject matter expertise (E-E-A-T)
- trustworthiness: Credibility signals (citations, author credentials, transparency)
- engagement: How engaging and readable the content is

Return ONLY the JSON object, no additional text.`;

        // Try each provider in order until one succeeds
        for (const provider of this.providers) {
            if (!provider.available) continue;

            try {
                this.logger.log(`Attempting analysis with ${provider.name}...`);
                const analysis = await this.analyzeWithProvider(provider, prompt);

                if (analysis) {
                    this.logger.log(`Content quality analysis complete via ${provider.name}: Overall Quality = ${analysis.overallQuality}`);
                    return analysis;
                }
            } catch (error: any) {
                this.logger.warn(`${provider.name} failed: ${error.message}. Trying next provider...`);
                provider.available = false;
                continue;
            }
        }

        this.logger.error('All AI providers failed. Returning default scores.');
        return this.getDefaultAnalysis();
    }

    private async analyzeWithProvider(provider: AIProvider, prompt: string): Promise<ContentQualityAnalysis | null> {
        try {
            let responseText = '';

            if (provider.name === 'OpenRouter' || provider.name === 'Groq') {
                const completion = await provider.client.chat.completions.create({
                    model: provider.model,
                    messages: [{ role: 'user', content: prompt }],
                    temperature: 0.3,
                    max_tokens: 1000,
                });
                responseText = completion.choices[0]?.message?.content || '{}';
            } else if (provider.name === 'Gemini') {
                const model = provider.client.getGenerativeModel({ model: provider.model });
                const result = await model.generateContent(prompt);
                responseText = result.response.text();
            }

            const cleanedResponse = responseText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
            const analysis = JSON.parse(cleanedResponse);

            return {
                overallQuality: analysis.overallQuality || 50,
                informationValue: analysis.informationValue || 50,
                uniqueness: analysis.uniqueness || 50,
                depth: analysis.depth || 50,
                expertise: analysis.expertise || 50,
                trustworthiness: analysis.trustworthiness || 50,
                engagement: analysis.engagement || 50,
                summary: analysis.summary || 'Analysis completed',
                strengths: analysis.strengths || [],
                weaknesses: analysis.weaknesses || [],
            };
        } catch (error: any) {
            throw new Error(`Provider ${provider.name} analysis failed: ${error.message}`);
        }
    }

    /**
     * Analyze content for specific SEO aspects
     */
    async analyzeForSEO(text: string, keyword: string): Promise<{
        keywordRelevance: number;
        topicCoverage: number;
        searchIntent: string;
        contentGaps: string[];
    }> {
        if (this.providers.length === 0) {
            return {
                keywordRelevance: 50,
                topicCoverage: 50,
                searchIntent: 'unknown',
                contentGaps: []
            };
        }

        this.logger.log(`Analyzing SEO aspects for keyword: ${keyword}`);

        const prompt = `You are an SEO expert. Analyze how well this content targets the keyword "${keyword}".

Content:
${text.substring(0, 3000)}

Provide your analysis in JSON format:
{
  "keywordRelevance": <0-100>,
  "topicCoverage": <0-100>,
  "searchIntent": "<informational|navigational|transactional|commercial>",
  "contentGaps": ["<gap 1>", "<gap 2>", "<gap 3>"]
}

Return ONLY the JSON object.`;

        for (const provider of this.providers) {
            if (!provider.available) continue;

            try {
                this.logger.log(`Attempting SEO analysis with ${provider.name}...`);
                let responseText = '';

                if (provider.name === 'OpenRouter' || provider.name === 'Groq') {
                    const completion = await provider.client.chat.completions.create({
                        model: provider.model,
                        messages: [{ role: 'user', content: prompt }],
                        temperature: 0.3,
                        max_tokens: 500,
                    });
                    responseText = completion.choices[0]?.message?.content || '{}';
                } else if (provider.name === 'Gemini') {
                    const model = provider.client.getGenerativeModel({ model: provider.model });
                    const result = await model.generateContent(prompt);
                    responseText = result.response.text();
                }

                const cleanedResponse = responseText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
                const analysis = JSON.parse(cleanedResponse);

                return {
                    keywordRelevance: analysis.keywordRelevance || 50,
                    topicCoverage: analysis.topicCoverage || 50,
                    searchIntent: analysis.searchIntent || 'unknown',
                    contentGaps: analysis.contentGaps || []
                };
            } catch (error: any) {
                this.logger.warn(`${provider.name} SEO analysis failed: ${error.message}. Trying next provider...`);
                provider.available = false;
                continue;
            }
        }

        this.logger.error('All AI providers failed for SEO analysis.');
        return {
            keywordRelevance: 50,
            topicCoverage: 50,
            searchIntent: 'unknown',
            contentGaps: []
        };
    }

    private getDefaultAnalysis(): ContentQualityAnalysis {
        return {
            overallQuality: 50,
            informationValue: 50,
            uniqueness: 50,
            depth: 50,
            expertise: 50,
            trustworthiness: 50,
            engagement: 50,
            summary: 'Analysis unavailable - no AI providers configured',
            strengths: [],
            weaknesses: []
        };
    }
}
