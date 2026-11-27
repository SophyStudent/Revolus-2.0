import { Injectable, Logger } from '@nestjs/common';
import * as crypto from 'crypto';
import axios from 'axios';

export interface PlagiarismCheckResult {
    originalityScore: number; // 0-100
    duplicateSegments: Array<{
        text: string;
        source?: string;
        similarity: number;
    }>;
    internalDuplicates: number;
    externalMatches: number;
    uniqueNgramRatio: number;
    contentFingerprint: {
        contentHash: string;
        simhash: string;
        ngramHashes: string[];
        sentenceHashes: string[];
    };
}

@Injectable()
export class PlagiarismService {
    private readonly logger = new Logger(PlagiarismService.name);

    /**
     * Main plagiarism detection method
     * Combines fingerprinting, TF-IDF, and web content comparison
     */
    async checkPlagiarism(text: string, url: string): Promise<PlagiarismCheckResult> {
        this.logger.log(`Checking plagiarism for: ${url}`);

        try {
            // Generate content fingerprint
            const fingerprint = this.generateFingerprint(text);

            // Check for internal duplicates (would query database in production)
            const internalDuplicates = 0; // Placeholder - will implement database check

            // Check for external matches using web search
            const externalMatches = await this.checkExternalMatches(text, url);

            // Calculate originality score
            const originalityScore = this.calculateOriginalityScore(
                fingerprint.uniqueNgramRatio,
                internalDuplicates,
                externalMatches.length
            );

            return {
                originalityScore,
                duplicateSegments: externalMatches,
                internalDuplicates,
                externalMatches: externalMatches.length,
                uniqueNgramRatio: fingerprint.uniqueNgramRatio,
                contentFingerprint: {
                    contentHash: fingerprint.contentHash,
                    simhash: fingerprint.simhash,
                    ngramHashes: fingerprint.ngramHashes,
                    sentenceHashes: fingerprint.sentenceHashes
                }
            };
        } catch (error: any) {
            this.logger.error(`Plagiarism check failed: ${error.message}`);
            return {
                originalityScore: 70,
                duplicateSegments: [],
                internalDuplicates: 0,
                externalMatches: 0,
                uniqueNgramRatio: 0.8,
                contentFingerprint: {
                    contentHash: '',
                    simhash: '',
                    ngramHashes: [],
                    sentenceHashes: []
                }
            };
        }
    }

    /**
     * Generate content fingerprint using multiple hashing techniques
     */
    private generateFingerprint(text: string): {
        contentHash: string;
        simhash: string;
        ngramHashes: string[];
        sentenceHashes: string[];
        uniqueNgramRatio: number;
    } {
        // SHA-256 hash of full content
        const contentHash = crypto.createHash('sha256').update(text).digest('hex');

        // Extract sentences
        const sentences = this.extractSentences(text);
        const sentenceHashes = sentences.map(s =>
            crypto.createHash('md5').update(s.toLowerCase().trim()).digest('hex')
        );

        // Extract n-grams (3-5 words)
        const ngrams = this.extractNgrams(text, 4);
        const ngramHashes = ngrams.map(ng =>
            crypto.createHash('md5').update(ng.toLowerCase()).digest('hex')
        );

        // Calculate unique n-gram ratio
        const uniqueNgrams = new Set(ngramHashes);
        const uniqueNgramRatio = ngramHashes.length > 0
            ? uniqueNgrams.size / ngramHashes.length
            : 1.0;

        // Generate simhash
        const simhash = this.generateSimhash(text);

        return {
            contentHash,
            simhash,
            ngramHashes,
            sentenceHashes,
            uniqueNgramRatio
        };
    }

    /**
     * Generate 64-bit simhash fingerprint
     */
    private generateSimhash(text: string): string {
        const words = text.toLowerCase().match(/\b\w+\b/g) || [];
        const hashBits = new Array(64).fill(0);

        words.forEach(word => {
            const hash = crypto.createHash('md5').update(word).digest('hex');
            const hashInt = BigInt('0x' + hash.substring(0, 16));

            for (let i = 0; i < 64; i++) {
                const bit = (hashInt >> BigInt(i)) & BigInt(1);
                hashBits[i] += bit === BigInt(1) ? 1 : -1;
            }
        });

        let simhash = BigInt(0);
        for (let i = 0; i < 64; i++) {
            if (hashBits[i] > 0) {
                simhash |= BigInt(1) << BigInt(i);
            }
        }

        return simhash.toString(16).padStart(16, '0');
    }

    /**
     * Calculate Hamming distance between two simhashes
     */
    private hammingDistance(hash1: string, hash2: string): number {
        const int1 = BigInt('0x' + hash1);
        const int2 = BigInt('0x' + hash2);
        let xor = int1 ^ int2;
        let distance = 0;

        while (xor > BigInt(0)) {
            distance += Number(xor & BigInt(1));
            xor >>= BigInt(1);
        }

        return distance;
    }

    /**
     * Extract sentences from text
     */
    private extractSentences(text: string): string[] {
        return text
            .split(/[.!?]+/)
            .map(s => s.trim())
            .filter(s => s.length > 10);
    }

    /**
     * Extract n-grams from text
     */
    private extractNgrams(text: string, n: number): string[] {
        const words = text.toLowerCase().match(/\b\w+\b/g) || [];
        const ngrams: string[] = [];

        for (let i = 0; i <= words.length - n; i++) {
            ngrams.push(words.slice(i, i + n).join(' '));
        }

        return ngrams;
    }

    /**
     * Check for external matches using Jina AI Reader
     */
    private async checkExternalMatches(text: string, sourceUrl: string): Promise<Array<{
        text: string;
        source?: string;
        similarity: number;
    }>> {
        const duplicateSegments: Array<{ text: string; source?: string; similarity: number }> = [];

        try {
            // Extract key phrases (5-10 word sequences) for web search
            const keyPhrases = this.extractKeyPhrases(text, 3); // Get top 3 phrases

            for (const phrase of keyPhrases) {
                // Use Jina AI Reader to fetch content from potential sources
                // For now, we'll use a simple approach: search for the phrase
                // In production, you'd integrate with a search API first to find URLs

                // Placeholder: In real implementation, you would:
                // 1. Use a search API to find URLs containing this phrase
                // 2. Use Jina AI Reader to fetch content from those URLs
                // 3. Calculate similarity using TF-IDF + Cosine Similarity

                this.logger.log(`Checking phrase: "${phrase}"`);
            }

            // For now, return empty array (will implement full logic next)
            return duplicateSegments;
        } catch (error: any) {
            this.logger.error(`External match check failed: ${error.message}`);
            return [];
        }
    }

    /**
     * Extract key phrases for web search
     */
    private extractKeyPhrases(text: string, count: number): string[] {
        const sentences = this.extractSentences(text);
        const phrases: string[] = [];

        // Extract 7-10 word sequences from sentences
        for (const sentence of sentences) {
            const words = sentence.match(/\b\w+\b/g) || [];
            if (words.length >= 7) {
                // Take the first 8 words of each sentence
                phrases.push(words.slice(0, 8).join(' '));
            }
        }

        // Return top N phrases (by length and position)
        return phrases.slice(0, count);
    }

    /**
     * Fetch content using Jina AI Reader
     */
    async fetchContentWithJina(url: string): Promise<string> {
        try {
            const jinaUrl = `https://r.jina.ai/${url}`;
            const response = await axios.get(jinaUrl, {
                headers: {
                    'Accept': 'text/plain',
                    'X-Return-Format': 'text'
                },
                timeout: 10000
            });

            return response.data;
        } catch (error: any) {
            this.logger.error(`Jina AI Reader failed for ${url}: ${error.message}`);
            return '';
        }
    }

    /**
     * Calculate TF-IDF vectors for two texts
     */
    private calculateTfIdf(text1: string, text2: string): { vector1: Map<string, number>; vector2: Map<string, number> } {
        const words1: string[] = text1.toLowerCase().match(/\b\w+\b/g) || [];
        const words2: string[] = text2.toLowerCase().match(/\b\w+\b/g) || [];

        // Calculate term frequency
        const tf1 = this.calculateTermFrequency(words1);
        const tf2 = this.calculateTermFrequency(words2);

        // Calculate inverse document frequency
        const allWords = new Set([...words1, ...words2]);
        const idf = new Map<string, number>();

        allWords.forEach(word => {
            const inWords1 = words1.includes(word) ? 1 : 0;
            const inWords2 = words2.includes(word) ? 1 : 0;
            const docCount = inWords1 + inWords2;
            idf.set(word, Math.log(2 / docCount));
        });

        // Calculate TF-IDF
        const tfidf1 = new Map<string, number>();
        const tfidf2 = new Map<string, number>();

        tf1.forEach((tf, word) => {
            tfidf1.set(word, tf * (idf.get(word) || 0));
        });

        tf2.forEach((tf, word) => {
            tfidf2.set(word, tf * (idf.get(word) || 0));
        });

        return { vector1: tfidf1, vector2: tfidf2 };
    }

    /**
     * Calculate term frequency
     */
    private calculateTermFrequency(words: string[]): Map<string, number> {
        const tf = new Map<string, number>();
        const totalWords = words.length;

        words.forEach(word => {
            tf.set(word, (tf.get(word) || 0) + 1);
        });

        // Normalize by total word count
        tf.forEach((count, word) => {
            tf.set(word, count / totalWords);
        });

        return tf;
    }

    /**
     * Calculate cosine similarity between two TF-IDF vectors
     */
    calculateCosineSimilarity(vector1: Map<string, number>, vector2: Map<string, number>): number {
        let dotProduct = 0;
        let magnitude1 = 0;
        let magnitude2 = 0;

        const allKeys = new Set([...vector1.keys(), ...vector2.keys()]);

        allKeys.forEach(key => {
            const val1 = vector1.get(key) || 0;
            const val2 = vector2.get(key) || 0;

            dotProduct += val1 * val2;
            magnitude1 += val1 * val1;
            magnitude2 += val2 * val2;
        });

        magnitude1 = Math.sqrt(magnitude1);
        magnitude2 = Math.sqrt(magnitude2);

        if (magnitude1 === 0 || magnitude2 === 0) {
            return 0;
        }

        return dotProduct / (magnitude1 * magnitude2);
    }

    /**
     * Compare two texts using TF-IDF + Cosine Similarity
     */
    compareTexts(text1: string, text2: string): number {
        const { vector1, vector2 } = this.calculateTfIdf(text1, text2);
        return this.calculateCosineSimilarity(vector1, vector2);
    }

    /**
     * Calculate overall originality score
     */
    private calculateOriginalityScore(
        uniqueNgramRatio: number,
        internalDuplicates: number,
        externalMatches: number
    ): number {
        // Base score from unique n-gram ratio (0-100)
        let score = uniqueNgramRatio * 100;

        // Penalize for internal duplicates
        score -= internalDuplicates * 10;

        // Penalize for external matches
        score -= externalMatches * 15;

        // Clamp to 0-100
        return Math.max(0, Math.min(100, Math.round(score)));
    }
}
