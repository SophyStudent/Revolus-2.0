import { Module } from '@nestjs/common';
import { GoogleNlpService } from './google-nlp.service';
import { TextRazorService } from './textrazor.service';
import { OpenRouterService } from './openrouter.service';
import { PlagiarismService } from './plagiarism.service';
import { OriginalityService } from './originality.service';

@Module({
    providers: [GoogleNlpService, TextRazorService, OpenRouterService, PlagiarismService, OriginalityService],
    exports: [GoogleNlpService, TextRazorService, OpenRouterService, PlagiarismService, OriginalityService],
})
export class NlpModule {}
