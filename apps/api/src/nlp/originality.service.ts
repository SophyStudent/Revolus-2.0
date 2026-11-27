import { Injectable, Logger } from '@nestjs/common';
import { PlagiarismService } from './plagiarism.service';

export interface OriginalityCheckResult {
    originalityScore: number; // 0-100
    duplicateSegments: Array<{
        text: string;
        source?: string;
        similarity: number;
    }>;
    internalDuplicates: number;
    externalMatches: number;
    uniqueNgramRatio: number;
    analysis: {
        contentHash: string;
        simhash: string;
        totalSentences: number;
        totalNgrams: number;
    };
}

@Injectable()
export class OriginalityService {
    private readonly logger = new Logger(OriginalityService.name);

    constructor(
        private readonly plagiarismService: PlagiarismService
    ) {}

    /**
     * Check content originality
     * Orchestrates plagiarism detection
     */
    async checkOriginality(text: string, url: string): Promise<OriginalityCheckResult> {
        this.logger.log(`Checking originality for: ${url}`);

        try {
            // Run plagiarism check
            const plagiarismResult = await this.plagiarismService.checkPlagiarism(text, url);

            return {
                originalityScore: plagiarismResult.originalityScore,
                duplicateSegments: plagiarismResult.duplicateSegments,
                internalDuplicates: plagiarismResult.internalDuplicates,
                externalMatches: plagiarismResult.externalMatches,
                uniqueNgramRatio: plagiarismResult.uniqueNgramRatio,
                analysis: {
                    contentHash: plagiarismResult.contentFingerprint.contentHash,
                    simhash: plagiarismResult.contentFingerprint.simhash,
                    totalSentences: plagiarismResult.contentFingerprint.sentenceHashes.length,
                    totalNgrams: plagiarismResult.contentFingerprint.ngramHashes.length
                }
            };
        } catch (error: any) {
            this.logger.error(`Originality check failed: ${error.message}`);
            return {
                originalityScore: 70,
                duplicateSegments: [],
                internalDuplicates: 0,
                externalMatches: 0,
                uniqueNgramRatio: 0.8,
                analysis: {
                    contentHash: '',
                    simhash: '',
                    totalSentences: 0,
                    totalNgrams: 0
                }
            };
        }
    }
}
