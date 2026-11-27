import { Controller, Get, Post, Body, Query, Param, Delete, BadRequestException } from '@nestjs/common';
import { ScannerService } from './scanner.service';
import { SocialScannerService } from './social-scanner.service';
import { AiVisibilityScannerService } from './ai-visibility-scanner.service';
import { PaidTrafficScannerService } from './paid-traffic-scanner.service';
import { CompetitionScannerService } from './competition-scanner.service';
import { LocalScannerService } from './local-scanner.service';
import { AiApisService } from '../integrations/ai-apis.service';

@Controller('scan')
export class ScannerController {
    constructor(
        private readonly scannerService: ScannerService,
        private readonly socialScannerService: SocialScannerService,
        private readonly aiVisibilityScannerService: AiVisibilityScannerService,
        private readonly paidTrafficScannerService: PaidTrafficScannerService,
        private readonly competitionScannerService: CompetitionScannerService,
        private readonly localScannerService: LocalScannerService,
        private readonly aiApisService: AiApisService,
    ) { }

    @Post('ai-visibility')
    async checkAiVisibility(@Body() body: { url: string }) {
        if (!body.url) throw new BadRequestException('URL is required');
        try { new URL(body.url); } catch { throw new BadRequestException('Invalid URL'); }
        const result = await this.aiVisibilityScannerService.checkAiCrawlerPermissions(body.url);
        return result;
    }

    @Post('ai-content-structure')
    async checkAiContentStructure(@Body() body: { url: string }) {
        if (!body.url) throw new BadRequestException('URL is required');
        try { new URL(body.url); } catch { throw new BadRequestException('Invalid URL'); }
        const result = await this.aiVisibilityScannerService.analyzeContentStructure(body.url);
        return result;
    }

    @Post('ai-citations')
    async checkAiBrandCitations(@Body() body: { url: string; brandName: string }) {
        if (!body.url || !body.brandName) throw new BadRequestException('URL and brandName are required');
        try { new URL(body.url); } catch { throw new BadRequestException('Invalid URL'); }
        const result = await this.aiApisService.analyzeBrandCitations(body.url, body.brandName);
        return result;
    }

    @Post('queue')
    async queueScan(@Body() body: { url: string; type: 'indexation' | 'sitemap' | 'robots' }) {
        const jobId = await this.scannerService.queueScan(body.url, body.type);
        return { jobId, status: 'queued' };
    }

    @Post('init')
    async initScan(@Body() body: { url: string; projectId?: string }) {
        if (!body.url) throw new BadRequestException('URL is required');
        const scanId = await this.scannerService.createScan(body.url, body.projectId);
        return { scanId };
    }

    @Get('indexation')
    async checkIndexation(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) {
            throw new BadRequestException('URL is required');
        }
        try {
            new URL(url);
        } catch {
            throw new BadRequestException('Invalid URL format');
        }

        return this.scannerService.checkIndexation(url, projectId, scanId);
    }

    @Get('sitemap')
    async checkSitemap(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) {
            throw new BadRequestException('URL is required');
        }
        try {
            new URL(url);
        } catch {
            throw new BadRequestException('Invalid URL format');
        }
        return this.scannerService.checkSitemap(url, projectId, scanId);
    }

    @Get('robots')
    async checkRobotsTxt(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        try { new URL(url); } catch { throw new BadRequestException('Invalid URL'); }
        return this.scannerService.checkRobotsTxt(url, projectId, scanId);
    }

    @Post('robots/test')
    async testRobotsRule(@Body() body: { url: string; ua: string; path: string; content?: string }) {
        const { url, ua, path, content } = body;
        if (!url || !path) throw new BadRequestException('URL and Path are required');
        return this.scannerService.testRobotsRule(url, ua || 'Googlebot', path, content);
    }

    @Get('ssl')
    async checkSSL(@Query('url') url: string) {
        if (!url) throw new BadRequestException('URL is required');
        try { new URL(url); } catch { throw new BadRequestException('Invalid URL'); }
        return this.scannerService.checkSSL(url);
    }

    @Get('domain')
    async checkDomain(@Query('url') url: string) {
        if (!url) throw new BadRequestException('URL is required');
        try { new URL(url); } catch { throw new BadRequestException('Invalid URL'); }
        return this.scannerService.checkDomain(url);
    }

    @Get('authority')
    async checkAuthority(@Query('url') url: string) {
        if (!url) throw new BadRequestException('URL is required');
        try { new URL(url); } catch { throw new BadRequestException('Invalid URL'); }
        return this.scannerService.checkAuthority(url);
    }

    @Get('trust')
    async checkTrustPages(@Query('url') url: string) {
        if (!url) throw new BadRequestException('URL is required');
        try { new URL(url); } catch { throw new BadRequestException('Invalid URL'); }
        return this.scannerService.checkTrustPages(url);
    }
    @Get('seo')
    async checkSEO(@Query('url') url: string) {
        if (!url) throw new BadRequestException('URL is required');
        try { new URL(url); } catch { throw new BadRequestException('Invalid URL'); }
        return this.scannerService.checkSEO(url);
    }

    @Get('mobile')
    async checkMobile(@Query('url') url: string) {
        if (!url) throw new BadRequestException('URL is required');
        try { new URL(url); } catch { throw new BadRequestException('Invalid URL'); }
        return this.scannerService.checkMobile(url);
    }

    @Get('performance')
    async checkPerformance(@Query('url') url: string) {
        if (!url) throw new BadRequestException('URL is required');
        try { new URL(url); } catch { throw new BadRequestException('Invalid URL'); }
        return this.scannerService.checkPerformance(url);
    }

    @Get('security')
    async checkSecurity(@Query('url') url: string) {
        if (!url) throw new BadRequestException('URL is required');
        try { new URL(url); } catch { throw new BadRequestException('Invalid URL'); }
        return this.scannerService.checkSecurity(url);
    }

    @Get('images')
    async checkImages(@Query('url') url: string) {
        if (!url) throw new BadRequestException('URL is required');
        try { new URL(url); } catch { throw new BadRequestException('Invalid URL'); }
        return this.scannerService.checkImages(url);
    }

    @Get('canonicals')
    async checkCanonicals(@Query('url') url: string) {
        if (!url) throw new BadRequestException('URL is required');
        try { new URL(url); } catch { throw new BadRequestException('Invalid URL'); }
        return this.scannerService.checkCanonicals(url);
    }

    @Get('redirects')
    async checkRedirects(@Query('url') url: string) {
        if (!url) throw new BadRequestException('URL is required');
        try { new URL(url); } catch { throw new BadRequestException('Invalid URL'); }
        return this.scannerService.checkRedirects(url);
    }

    @Get('url-structure')
    async checkUrlStructure(@Query('url') url: string) {
        if (!url) throw new BadRequestException('URL is required');
        try { new URL(url); } catch { throw new BadRequestException('Invalid URL'); }
        return this.scannerService.checkUrlStructure(url);
    }

    @Get('broken-links')
    async checkBrokenLinks(@Query('url') url: string) {
        if (!url) throw new BadRequestException('URL is required');
        try { new URL(url); } catch { throw new BadRequestException('Invalid URL'); }
        return this.scannerService.checkBrokenLinks(url);
    }

    @Get('tech-stack')
    async checkTechStack(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        try { new URL(url); } catch { throw new BadRequestException('Invalid URL'); }
        return this.scannerService.checkTechStack(url, projectId, scanId);
    }

    @Get('structured-data')
    async checkStructuredData(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        try { new URL(url); } catch { throw new BadRequestException('Invalid URL'); }
        return this.scannerService.checkStructuredData(url, projectId, scanId);
    }

    @Get('design')
    async checkDesign(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        try { new URL(url); } catch { throw new BadRequestException('Invalid URL'); }
        return this.scannerService.checkDesign(url, projectId, scanId);
    }

    @Get('visibility')
    async checkVisibility(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        try { new URL(url); } catch { throw new BadRequestException('Invalid URL'); }
        return this.scannerService.checkVisibility(url, projectId, scanId);
    }

    @Get('http-protocol')
    async checkHttpProtocol(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        return this.scannerService.checkHttpProtocol(url, projectId, scanId);
    }

    @Get('dns')
    async checkDns(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        return this.scannerService.checkDns(url, projectId, scanId);
    }

    @Get('ip')
    async checkIp(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        return this.scannerService.checkIp(url, projectId, scanId);
    }

    @Get('charset')
    async checkCharset(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        return this.scannerService.checkCharset(url, projectId, scanId);
    }

    @Get('hreflang')
    async checkHreflang(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        return this.scannerService.checkHreflang(url, projectId, scanId);
    }

    @Get('iframe-flash')
    async checkIframeFlash(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        return this.scannerService.checkIframeFlash(url, projectId, scanId);
    }

    @Get('deprecated-html')
    async checkDeprecatedHtml(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        return this.scannerService.checkDeprecatedHtml(url, projectId, scanId);
    }

    @Get('pagespeed')
    async checkPageSpeed(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        try { new URL(url); } catch { throw new BadRequestException('Invalid URL'); }
        return this.scannerService.checkPageSpeed(url, projectId, scanId);
    }

    @Get('pagespeed/lcp')
    async checkLcp(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        return this.scannerService.checkLcp(url, projectId, scanId);
    }

    @Get('pagespeed/fid')
    async checkFid(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        return this.scannerService.checkFid(url, projectId, scanId);
    }

    @Get('pagespeed/cls')
    async checkCls(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        return this.scannerService.checkCls(url, projectId, scanId);
    }

    @Get('pagespeed/fcp')
    async checkFcp(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        return this.scannerService.checkFcp(url, projectId, scanId);
    }

    @Get('pagespeed/speed-index')
    async checkSpeedIndex(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        return this.scannerService.checkSpeedIndex(url, projectId, scanId);
    }

    @Get('pagespeed/tti')
    async checkTti(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        return this.scannerService.checkTti(url, projectId, scanId);
    }

    @Get('performance/size')
    async checkPageSize(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        return this.scannerService.checkPageSize(url, projectId, scanId);
    }

    @Get('performance/payload')
    async checkPayloadBreakdown(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        return this.scannerService.checkPayloadBreakdown(url, projectId, scanId);
    }

    @Get('performance/requests')
    async checkRequestCount(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        return this.scannerService.checkRequestCount(url, projectId, scanId);
    }

    @Get('compression')
    async checkCompression(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        return this.scannerService.checkCompression(url, projectId, scanId);
    }

    @Get('inline-css')
    async checkInlineCss(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        return this.scannerService.checkInlineCss(url, projectId, scanId);
    }

    @Get('touch-targets')
    async checkTouchTargets(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        return this.scannerService.checkTouchTargets(url, projectId, scanId);
    }

    @Get('pagespeed/mobile')
    async checkMobilePageSpeed(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        return this.scannerService.checkMobilePageSpeed(url, projectId, scanId);
    }

    @Get('favicon')
    async checkFavicon(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        return this.scannerService.checkFavicon(url, projectId, scanId);
    }

    @Get('images/alt-text')
    async checkAltText(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        return this.scannerService.checkAltText(url, projectId, scanId);
    }

    @Get('contrast')
    async checkContrast(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        return this.scannerService.checkContrast(url, projectId, scanId);
    }

    @Get('open-graph')
    async checkOpenGraph(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        try { new URL(url); } catch { throw new BadRequestException('Invalid URL'); }
        const result = await this.socialScannerService.analyzeOpenGraphTags(url);
        return result;
    }

    @Get('rendered-content')
    async checkRenderedContent(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        return this.scannerService.checkRenderedContent(url, projectId, scanId);
    }

    @Get('serp-simulation')
    async checkSerpSimulation(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        return this.scannerService.checkSerpSimulation(url, projectId, scanId);
    }

    @Get('backlinks/referring')
    async checkReferringDomains(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        return this.scannerService.checkReferringDomains(url, projectId, scanId);
    }

    @Get('backlinks/edugov')
    async checkEduGovLinks(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        return this.scannerService.checkEduGovLinks(url, projectId, scanId);
    }

    @Get('backlinks/subnets')
    async checkSubnetDiversity(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        return this.scannerService.checkSubnetDiversity(url, projectId, scanId);
    }

    @Get('backlinks/anchors')
    async checkAnchorTextDistribution(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        return this.scannerService.checkAnchorTextDistribution(url, projectId, scanId);
    }

    @Get('backlinks/top-pages')
    async checkTopLinkedPages(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        return this.scannerService.checkTopLinkedPages(url, projectId, scanId);
    }

    @Get('email-security')
    async checkEmailSecurity(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        return this.scannerService.checkEmailSecurity(url, projectId, scanId);
    }

    @Get('emails-exposed')
    async checkEmailsExposed(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        return this.scannerService.checkEmailsExposed(url, projectId, scanId);
    }

    @Get('core-web-vitals')
    async checkCoreWebVitals(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        try { new URL(url); } catch { throw new BadRequestException('Invalid URL'); }
        return this.scannerService.checkCoreWebVitals(url, projectId, scanId);
    }

    @Get('backlinks')
    async checkBacklinks(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        try { new URL(url); } catch { throw new BadRequestException('Invalid URL'); }
        return this.scannerService.checkBacklinks(url, projectId, scanId);
    }

    @Get('onpage')
    async checkOnPageSEO(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        try { new URL(url); } catch { throw new BadRequestException('Invalid URL'); }
        return this.scannerService.checkOnPageSEO(url, projectId, scanId);
    }

    @Get('faq-schema')
    async checkFaqSchema(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        try { new URL(url); } catch { throw new BadRequestException('Invalid URL'); }
        return this.scannerService.checkFaqSchema(url, projectId, scanId);
    }

    @Get(':id')
    async getScan(@Param('id') id: string) {
        return this.scannerService.getScan(id);
    }

    @Delete(':id')
    async deleteScan(@Param('id') id: string) {
        return this.scannerService.deleteScan(id);
    }

    @Delete('project/:projectId')
    async clearProjectScans(@Param('projectId') projectId: string) {
        return this.scannerService.clearProjectScans(projectId);
    }

    @Get('social-profiles')
    async checkSocialProfiles(@Query('url') url: string, @Query('projectId') projectId?: string, @Query('scanId') scanId?: string) {
        if (!url) throw new BadRequestException('URL is required');
        try { new URL(url); } catch { throw new BadRequestException('Invalid URL'); }
        const result = await this.socialScannerService.detectSocialProfiles(url);
        return result;
    }

    @Get('meta-audience')
    async getMetaAudienceMetrics(
        @Query('facebookPageId') facebookPageId?: string,
        @Query('instagramBusinessAccountId') instagramBusinessAccountId?: string,
    ) {
        if (!facebookPageId && !instagramBusinessAccountId) {
            throw new BadRequestException('At least one platform ID is required');
        }
        const result = await this.socialScannerService.getMetaAudienceMetrics(
            facebookPageId,
            instagramBusinessAccountId,
        );
        return result;
    }

    @Post('paid-traffic')
    async scanPaidTraffic(@Body() body: { url: string; scanId: string }): Promise<import('./paid-traffic-scanner.service').PaidTrafficMetrics> {
        if (!body.url || !body.scanId) {
            throw new BadRequestException('URL and scanId are required');
        }
        try {
            new URL(body.url);
        } catch {
            throw new BadRequestException('Invalid URL format');
        }
        const result = await this.paidTrafficScannerService.scanPaidTraffic(body.url, body.scanId);
        return result;
    }

    @Post('competition')
    async analyzeCompetition(@Body() body: { url: string; targetKeywords?: string[]; manualCompetitors?: string[] }): Promise<any> {
        if (!body.url) throw new BadRequestException('URL is required');
        try { new URL(body.url); } catch { throw new BadRequestException('Invalid URL'); }

        const domain = new URL(body.url).hostname.replace('www.', '');
        const result = await this.competitionScannerService.analyzeCompetition(
            domain,
            body.targetKeywords || [],
            body.manualCompetitors || []
        );
        return result;
    }

    @Post('local-seo')
    async analyzeLocalSEO(@Body() body: {
        url: string;
        accessToken?: string;
        gbpLocationName?: string;
        businessName?: string;
        location?: string;
    }): Promise<any> {
        if (!body.url) throw new BadRequestException('URL is required');
        try { new URL(body.url); } catch { throw new BadRequestException('Invalid URL'); }

        // Fetch HTML
        const axios = require('axios');
        const response = await axios.get(body.url);
        const html = response.data;

        const result = await this.localScannerService.scanLocalSEO(
            body.url,
            html,
            body.accessToken,
            body.gbpLocationName,
            body.businessName,
            body.location
        );
        return result;
    }

    @Get('gbp/oauth-url')
    async getGBPOAuthUrl(@Query('state') state: string): Promise<{ url: string }> {
        const { GbpService } = require('../integrations/gbp.service');
        const { ConfigService } = require('@nestjs/config');
        const gbpService = new GbpService(new ConfigService());
        const url = gbpService.getOAuthUrl(state || 'default');
        return { url };
    }

    @Post('gbp/callback')
    async handleGBPCallback(@Body() body: { code: string }): Promise<any> {
        if (!body.code) throw new BadRequestException('Authorization code is required');
        const { GbpService } = require('../integrations/gbp.service');
        const { ConfigService } = require('@nestjs/config');
        const gbpService = new GbpService(new ConfigService());
        const tokens = await gbpService.getAccessToken(body.code);
        return tokens;
    }
}
