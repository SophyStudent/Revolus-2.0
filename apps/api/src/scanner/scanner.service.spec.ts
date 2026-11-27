import { Test, TestingModule } from '@nestjs/testing';
import { ScannerService } from './scanner.service';
import axios from 'axios';
import * as robotsParser from 'robots-parser';
import { getQueueToken } from '@nestjs/bullmq';
import { DataForSeoService } from '../common/services/dataforseo.service';
import { NlpScannerService } from './nlp-scanner.service';
import { PlaywrightService } from './playwright.service';

jest.mock('axios');
jest.mock('robots-parser', () => {
    return jest.fn((url, content) => ({
        isDisallowed: jest.fn((checkUrl) => {
            // Simple mock logic: if checkUrl contains "private", it's disallowed
            return checkUrl.includes('private');
        }),
        getSitemaps: jest.fn(() => []),
        isAllowed: jest.fn((checkUrl) => !checkUrl.includes('private')),
        getMatchingLineNumber: jest.fn(() => null),
    }));
});

describe('ScannerService', () => {
    let service: ScannerService;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                ScannerService,
                {
                    provide: getQueueToken('scanner'),
                    useValue: { add: jest.fn() },
                },
                {
                    provide: 'PRISMA_SERVICE',
                    useValue: {},
                },
                {
                    provide: DataForSeoService,
                    useValue: {},
                },
                {
                    provide: NlpScannerService,
                    useValue: {},
                },
                {
                    provide: PlaywrightService,
                    useValue: {},
                },
            ],
        }).compile();
        service = module.get<ScannerService>(ScannerService);
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('should return found robots.txt', async () => {
        (axios.get as jest.Mock).mockResolvedValue({ status: 200, data: 'User-agent: *\nDisallow:' });
        const result = await service.checkRobotsTxt('https://example.com');
        expect(result.status).toBe('found');
        expect(result.valid).toBe(true);
        expect(result.content).toContain('User-agent');
    });

    it('should handle missing robots.txt', async () => {
        (axios.get as jest.Mock).mockResolvedValue({ status: 404 });
        const result = await service.checkRobotsTxt('https://example.com');
        expect(result.status).toBe('not_found');
        expect(result.valid).toBe(false);
    });

    it('should index a page when no blockers', async () => {
        // mock robots txt
        (axios.get as jest.Mock)
            .mockResolvedValueOnce({ status: 200, data: 'User-agent: *\nDisallow:' }) // robots.txt
            .mockResolvedValueOnce({ // page fetch
                status: 200,
                headers: {},
                data: '<html><head></head><body></body></html>',
            });
        const result = await service.checkIndexation('https://example.com');
        expect(result.status).toBe('indexed');
        expect(result.isIndexed).toBe(true);
    });

    it('should categorize sitemap URLs correctly', async () => {
        // robots.txt fetch (no sitemaps)
        (axios.get as jest.Mock)
            .mockResolvedValueOnce({ status: 200, data: 'User-agent: *\nDisallow:' }) // robots.txt
            .mockResolvedValueOnce({ // sitemap fetch
                status: 200,
                data: `<?xml version="1.0" encoding="UTF-8"?>
        <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
          <url><loc>https://example.com/page1.html</loc></url>
          <url><loc>https://example.com/image.jpg</loc></url>
          <url><loc>https://example.com/other</loc></url>
        </urlset>`,
            });
        const result = await service.checkSitemap('https://example.com');
        expect(result.status).toBe('success');
        expect(result.analysis?.byType.page).toBe(2); // page1.html and other (no ext) counted as page
        expect(result.analysis?.byType.image).toBe(1);
    });
    it('should return specific fixes when blocked by robots.txt', async () => {
        (axios.get as jest.Mock).mockResolvedValueOnce({ status: 200, data: 'User-agent: *\nDisallow: /private' }); // robots.txt
        const result = await service.checkIndexation('https://example.com/private');

        expect(result.status).toBe('blocked');
        expect(result.fixes).toBeDefined();
        // Should have robotsTxt fix
        expect(result.fixes?.robotsTxt).toBeDefined();
        // Should NOT have other fixes
        expect(result.fixes?.metaRobots).toBeUndefined();
        expect(result.fixes?.xRobotsTag).toBeUndefined();
        expect(result.fixes?.canonical).toBeUndefined();
    });
});
