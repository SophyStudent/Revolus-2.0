import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Logger } from '@nestjs/common';
import { Job } from 'bullmq';
import { ScannerService } from '../scanner/scanner.service';

@Processor('scanner')
export class ScannerProcessor extends WorkerHost {
    private readonly logger = new Logger(ScannerProcessor.name);

    constructor(private readonly scannerService: ScannerService) {
        super();
    }

    async process(job: Job): Promise<any> {
        this.logger.log(`Processing scanner job ${job.id} with type: ${job.name}`);

        const { url } = job.data;
        const scanType = job.name.replace('scan:', '');

        try {
            let result;

            switch (scanType) {
                case 'indexation':
                    result = await this.scannerService.checkIndexation(url);
                    break;
                case 'sitemap':
                    result = await this.scannerService.checkSitemap(url);
                    break;
                case 'robots':
                    result = await this.scannerService.checkRobotsTxt(url);
                    break;
                case 'ssl':
                    result = await this.scannerService.checkSSL(url);
                    break;
                case 'domain':
                    result = await this.scannerService.checkDomain(url);
                    break;
                case 'authority':
                    result = await this.scannerService.checkAuthority(url);
                    break;
                case 'trust':
                    result = await this.scannerService.checkTrustPages(url);
                    break;
                case 'seo':
                    result = await this.scannerService.checkSEO(url);
                    break;
                case 'mobile':
                    result = await this.scannerService.checkMobile(url);
                    break;
                default:
                    throw new Error(`Unknown scan type: ${scanType}`);
            }

            this.logger.log(`Scanner job ${job.id} completed successfully`);
            return result;
        } catch (error: any) {
            this.logger.error(`Scanner job ${job.id} failed: ${error.message}`);
            throw error;
        }
    }
}
