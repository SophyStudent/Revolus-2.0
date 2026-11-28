import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Logger } from '@nestjs/common';
import { Job } from 'bullmq';
import { CompetitionScannerService } from '../scanner/competition-scanner.service';

@Processor('intelligence')
export class IntelligenceProcessor extends WorkerHost {
  private readonly logger = new Logger(IntelligenceProcessor.name);

  constructor(private readonly competitionScanner: CompetitionScannerService) {
    super();
  }

  async process(job: Job<{ domain: string; workspaceId: string }>): Promise<any> {
    this.logger.log(`Running Studio 1 background intelligence job ${job.id} for ${job.data.domain}`);
    const result = await this.competitionScanner
      .analyzeCompetition(`https://${job.data.domain}`, [])
      .catch((err) => ({ error: err?.message }));
    return { domain: job.data.domain, completedAt: new Date().toISOString(), hasData: Boolean(result) };
  }
}
