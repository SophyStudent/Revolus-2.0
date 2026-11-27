import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';

export interface AICitationMetrics {
  brand_mentions_count: number;
  mentions_in_citations: number;
  mentions_in_content: number;
  citation_urls_found: boolean;
  brand_mentions_in_AI_response: boolean;
  first_mention_context: string | null;
  last_mention_context: string | null;
  mention_sentiment_positive: number;
  mention_sentiment_negative: number;
  mention_sentiment_neutral: number;
  ai_models_used: string[];
  ai_response_quality_score: number;
}

interface AIProvider {
  name: string;
  enabled: boolean;
  query: (prompt: string) => Promise<string>;
}

@Injectable()
export class AiApisService {
  private readonly logger = new Logger(AiApisService.name);

  private readonly OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
  private readonly OPENROUTER_MODEL = process.env.OPENROUTER_MODEL || 'anthropic/claude-3.5-sonnet:beta';
  private readonly GEMINI_API_KEY = process.env.GEMINI_API_KEY;
  private readonly GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-1.5-flash';
  private readonly GROQ_API_KEY = process.env.GROQ_API_KEY;
  private readonly GROQ_MODEL = process.env.GROQ_MODEL || 'llama-3.3-70b-versatile';
  private readonly OPENAI_API_KEY = process.env.OPENAI_API_KEY;
  private readonly PERPLEXITY_API_KEY = process.env.PERPLEXITY_API_KEY;
  private readonly APP_URL = process.env.APP_URL || 'https://revolus.app';

  private providers: AIProvider[] = [];
  private currentProviderIndex = 0;

  constructor() {
    this.initializeProviders();
  }

  /**
   * Initialize all available AI providers
   */
  private initializeProviders() {
    // OpenRouter (Claude 3.5 Sonnet)
    if (this.OPENROUTER_API_KEY) {
      this.providers.push({
        name: 'OpenRouter',
        enabled: true,
        query: this.queryOpenRouter.bind(this),
      });
    }

    // Gemini
    if (this.GEMINI_API_KEY) {
      this.providers.push({
        name: 'Gemini',
        enabled: true,
        query: this.queryGemini.bind(this),
      });
    }

    // Groq (Llama)
    if (this.GROQ_API_KEY) {
      this.providers.push({
        name: 'Groq',
        enabled: true,
        query: this.queryGroq.bind(this),
      });
    }

    // OpenAI (ChatGPT)
    if (this.OPENAI_API_KEY) {
      this.providers.push({
        name: 'OpenAI',
        enabled: true,
        query: this.queryOpenAI.bind(this),
      });
    }

    // Perplexity
    if (this.PERPLEXITY_API_KEY) {
      this.providers.push({
        name: 'Perplexity',
        enabled: true,
        query: this.queryPerplexity.bind(this),
      });
    }

    this.logger.log(`Initialized ${this.providers.length} AI providers: ${this.providers.map(p => p.name).join(', ')}`);
  }

  /**
   * Get next provider in rotation
   */
  private getNextProvider(): AIProvider | null {
    if (this.providers.length === 0) {
      this.logger.error('No AI providers configured');
      return null;
    }

    const provider = this.providers[this.currentProviderIndex];
    this.currentProviderIndex = (this.currentProviderIndex + 1) % this.providers.length;
    return provider;
  }

  /**
   * Query OpenRouter (Claude 3.5 Sonnet)
   */
  private async queryOpenRouter(prompt: string): Promise<string> {
    try {
      const response = await axios.post(
        'https://openrouter.ai/api/v1/chat/completions',
        {
          model: this.OPENROUTER_MODEL,
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.3,
          max_tokens: 1500,
        },
        {
          headers: {
            'Authorization': `Bearer ${this.OPENROUTER_API_KEY}`,
            'HTTP-Referer': this.APP_URL,
            'X-Title': 'Revolus SEO Platform',
            'Content-Type': 'application/json',
          },
          timeout: 30000,
        }
      );

      return response.data.choices[0]?.message?.content || '';
    } catch (error) {
      this.logger.error(`OpenRouter API error: ${error.message}`);
      return '';
    }
  }

  /**
   * Query Gemini
   */
  private async queryGemini(prompt: string): Promise<string> {
    try {
      const response = await axios.post(
        `https://generativelanguage.googleapis.com/v1beta/models/${this.GEMINI_MODEL}:generateContent?key=${this.GEMINI_API_KEY}`,
        {
          contents: [{
            parts: [{ text: prompt }]
          }],
          generationConfig: {
            temperature: 0.3,
            maxOutputTokens: 1500,
          }
        },
        {
          headers: {
            'Content-Type': 'application/json',
          },
          timeout: 30000,
        }
      );

      return response.data.candidates[0]?.content?.parts[0]?.text || '';
    } catch (error) {
      this.logger.error(`Gemini API error: ${error.message}`);
      return '';
    }
  }

  /**
   * Query Groq (Llama)
   */
  private async queryGroq(prompt: string): Promise<string> {
    try {
      const response = await axios.post(
        'https://api.groq.com/openai/v1/chat/completions',
        {
          model: this.GROQ_MODEL,
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.3,
          max_tokens: 1500,
        },
        {
          headers: {
            'Authorization': `Bearer ${this.GROQ_API_KEY}`,
            'Content-Type': 'application/json',
          },
          timeout: 30000,
        }
      );

      return response.data.choices[0]?.message?.content || '';
    } catch (error) {
      this.logger.error(`Groq API error: ${error.message}`);
      return '';
    }
  }

  /**
   * Query OpenAI (ChatGPT)
   */
  private async queryOpenAI(prompt: string): Promise<string> {
    try {
      const response = await axios.post(
        'https://api.openai.com/v1/chat/completions',
        {
          model: 'gpt-4',
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.3,
          max_tokens: 1500,
        },
        {
          headers: {
            'Authorization': `Bearer ${this.OPENAI_API_KEY}`,
            'Content-Type': 'application/json',
          },
          timeout: 30000,
        }
      );

      return response.data.choices[0]?.message?.content || '';
    } catch (error) {
      this.logger.error(`OpenAI API error: ${error.message}`);
      return '';
    }
  }

  /**
   * Query Perplexity
   */
  private async queryPerplexity(prompt: string): Promise<string> {
    try {
      const response = await axios.post(
        'https://api.perplexity.ai/chat/completions',
        {
          model: 'llama-3.1-sonar-large-128k-online',
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.3,
          max_tokens: 1500,
        },
        {
          headers: {
            'Authorization': `Bearer ${this.PERPLEXITY_API_KEY}`,
            'Content-Type': 'application/json',
          },
          timeout: 30000,
        }
      );

      return response.data.choices[0]?.message?.content || '';
    } catch (error) {
      this.logger.error(`Perplexity API error: ${error.message}`);
      return '';
    }
  }

  /**
   * Analyze brand citations using available AI models with rotation
   */
  async analyzeBrandCitations(url: string, brandName: string): Promise<AICitationMetrics> {
    this.logger.log(`Analyzing brand citations for ${brandName} at ${url}`);

    if (this.providers.length === 0) {
      this.logger.error('No AI providers available for citation analysis');
      return this.getDefaultMetrics();
    }

    // Fetch page content first
    let pageContent = '';
    try {
      const response = await axios.get(url, { timeout: 10000 });
      pageContent = response.data;
    } catch (error) {
      this.logger.error(`Failed to fetch page content from ${url}: ${error.message}`);
      return this.getDefaultMetrics();
    }

    const prompt = `Analyze the following webpage content and check if the brand "${brandName}" is mentioned.

Webpage URL: ${url}

Content:
${pageContent.substring(0, 8000)}

Provide a detailed analysis in JSON format with these exact fields:
{
  "brand_mentioned": boolean,
  "mention_count": number,
  "first_context": "string with 50 characters around first mention",
  "last_context": "string with 50 characters around last mention",
  "positive_mentions": number,
  "negative_mentions": number,
  "neutral_mentions": number,
  "citation_urls_present": boolean
}

Be thorough and accurate. Return ONLY valid JSON.`;

    const metrics: AICitationMetrics = {
      brand_mentions_count: 0,
      mentions_in_citations: 0,
      mentions_in_content: 0,
      citation_urls_found: false,
      brand_mentions_in_AI_response: false,
      first_mention_context: null,
      last_mention_context: null,
      mention_sentiment_positive: 0,
      mention_sentiment_negative: 0,
      mention_sentiment_neutral: 0,
      ai_models_used: [],
      ai_response_quality_score: 0,
    };

    // Try all providers in rotation until one succeeds
    for (let i = 0; i < this.providers.length; i++) {
      const provider = this.getNextProvider();
      if (!provider) break;

      this.logger.log(`Trying provider: ${provider.name}`);

      try {
        const response = await provider.query(prompt);
        if (response && response.length > 0) {
          this.logger.log(`${provider.name} returned response`);
          metrics.ai_models_used.push(provider.name);

          const parsed = this.parseAIResponse(response, metrics);
          if (parsed) {
            this.logger.log(`Successfully parsed response from ${provider.name}`);
            break; // Success, stop trying other providers
          }
        }
      } catch (error) {
        this.logger.warn(`Provider ${provider.name} failed: ${error.message}`);
        continue; // Try next provider
      }
    }

    return metrics;
  }

  /**
   * Parse AI response and extract citation metrics
   */
  private parseAIResponse(response: string, metrics: AICitationMetrics): boolean {
    try {
      // Try to extract JSON from response
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        this.logger.warn('No JSON found in AI response');
        return false;
      }

      const data = JSON.parse(jsonMatch[0]);

      if (data.brand_mentioned) {
        metrics.brand_mentions_in_AI_response = true;
        metrics.brand_mentions_count = data.mention_count || 0;
        metrics.first_mention_context = data.first_context || null;
        metrics.last_mention_context = data.last_context || null;
        metrics.mention_sentiment_positive = data.positive_mentions || 0;
        metrics.mention_sentiment_negative = data.negative_mentions || 0;
        metrics.mention_sentiment_neutral = data.neutral_mentions || 0;
        metrics.citation_urls_found = data.citation_urls_present || false;

        // Estimate mentions in content vs citations (heuristic)
        metrics.mentions_in_content = Math.floor(metrics.brand_mentions_count * 0.7);
        metrics.mentions_in_citations = metrics.brand_mentions_count - metrics.mentions_in_content;

        // Calculate quality score
        metrics.ai_response_quality_score = this.calculateQualityScore(metrics);

        return true;
      }

      return false;
    } catch (error) {
      this.logger.warn(`Failed to parse AI response: ${error.message}`);
      return false;
    }
  }

  /**
   * Calculate AI response quality score (0-100)
   */
  private calculateQualityScore(metrics: AICitationMetrics): number {
    let score = 0;

    if (metrics.brand_mentions_count > 0) score += 30;
    if (metrics.first_mention_context) score += 20;
    if (metrics.citation_urls_found) score += 20;
    if (metrics.mention_sentiment_positive > 0) score += 15;
    if (metrics.mentions_in_citations > 0) score += 15;

    return Math.min(100, score);
  }

  /**
   * Get default empty metrics
   */
  private getDefaultMetrics(): AICitationMetrics {
    return {
      brand_mentions_count: 0,
      mentions_in_citations: 0,
      mentions_in_content: 0,
      citation_urls_found: false,
      brand_mentions_in_AI_response: false,
      first_mention_context: null,
      last_mention_context: null,
      mention_sentiment_positive: 0,
      mention_sentiment_negative: 0,
      mention_sentiment_neutral: 0,
      ai_models_used: [],
      ai_response_quality_score: 0,
    };
  }
}
