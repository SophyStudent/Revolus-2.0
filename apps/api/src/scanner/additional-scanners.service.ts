import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';
import * as cheerio from 'cheerio';
import { WhoisResult, PageSpeedResult, CoreWebVitalsResult, BacklinksResult, FaqSchemaResult } from './scanner-result-types';

/**
 * Additional scanner methods for the ScannerService
 * These methods should be added to the main ScannerService class
 */
@Injectable()
export class AdditionalScanners {
    private readonly logger = new Logger(AdditionalScanners.name);

    constructor(private saveScanResult: (url: string, type: string, result: any, score?: number, projectId?: string, scanId?: string) => Promise<void>) { }

    async checkWhois(url: string, projectId?: string, scanId?: string): Promise<WhoisResult> {
        this.logger.log(`Checking WHOIS for: ${url}`);
        try {
            const urlObj = new URL(url);
            const domain = urlObj.hostname.replace(/^www\./, '');
            const apiKey = process.env.WHOISJSON_API_KEY;

            let result: WhoisResult;

            if (!apiKey || apiKey === 'your_whoisjson_api_key_here') {
                this.logger.warn('WHOISJSON_API_KEY not found. Returning basic domain info.');
                result = {
                    domain,
                    registrar: 'Unknown (API Key Missing)',
                    creationDate: null,
                    expiryDate: null,
                    age: null,
                    status: 'warning',
                    message: 'Please add WHOISJSON_API_KEY to your .env file to see full data.',
                    score: 50
                };
            } else {
                // Call WhoisJSON API
                const response = await axios.get(`https://whoisjson.com/api/v1/whois?domain=${domain}`, {
                    headers: { 'Authorization': `Token ${apiKey}` },
                    timeout: 10000
                });

                const data = response.data;
                const creationDate = data.created_on || null;
                const expiryDate = data.expires_on || null;
                const registrar = data.registrar?.name || 'Unknown';
                
                let age = null;
                let score = 50;

                if (creationDate) {
                    const created = new Date(creationDate);
                    const now = new Date();
                    const diffTime = Math.abs(now.getTime() - created.getTime());
                    const diffYears = Math.floor(diffTime / (1000 * 60 * 60 * 24 * 365));
                    age = diffYears > 0 ? `${diffYears} years` : 'Less than a year';
                    score = Math.min(100, 50 + (diffYears * 10)); // +10 score for each year of age
                }

                result = {
                    domain,
                    registrar,
                    creationDate,
                    expiryDate,
                    age,
                    status: score >= 70 ? 'success' : score >= 50 ? 'warning' : 'error',
                    message: `WHOIS lookup successful. Domain age: ${age || 'Unknown'}`,
                    score
                };
            }

            await this.saveScanResult(url, 'whois', result, result.score, projectId, scanId);
            return result;
        } catch (error: any) {
            this.logger.error(`Error checking WHOIS: ${error.message}`);
            const result: WhoisResult = { domain: '', registrar: 'Error', creationDate: null, expiryDate: null, age: null, status: 'error', message: error.message, score: 0 };
            await this.saveScanResult(url, 'whois', result, 0, projectId, scanId);
            return result;
        }
    }

    async checkPageSpeed(url: string, projectId?: string, scanId?: string): Promise<PageSpeedResult> {
        this.logger.log(`Checking PageSpeed for: ${url}`);
        try {
            const apiKey = process.env.PAGESPEED_API_KEY;
            let loadTime = 0, score = 0, ttfb = 0, fullyLoaded = 0, pageSize = 0, domContentLoaded = 0;
            let status: 'success' | 'warning' | 'error' = 'warning';
            let message = 'PageSpeed metrics assessed';

            if (apiKey && apiKey !== 'your_pagespeed_api_key_here') {
                const response = await axios.get(`https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(url)}&key=${apiKey}&strategy=desktop`, { timeout: 30000 });
                const lh = response.data?.lighthouseResult;
                if (lh) {
                    score = Math.round((lh.categories?.performance?.score || 0) * 100);
                    ttfb = lh.audits?.['server-response-time']?.numericValue || 0;
                    fullyLoaded = lh.audits?.['fully-loaded-time']?.numericValue || 0;
                    pageSize = lh.audits?.['total-byte-weight']?.numericValue || 0;
                    domContentLoaded = lh.audits?.['interactive']?.numericValue || 0;
                    loadTime = fullyLoaded || domContentLoaded || ttfb;
                    status = score >= 70 ? 'success' : score >= 50 ? 'warning' : 'error';
                }
            } else {
                // Fallback local simulated metric if no key
                const startTime = Date.now();
                const response = await axios.get(url, { timeout: 10000 });
                loadTime = Date.now() - startTime;
                score = loadTime < 1000 ? 90 : loadTime < 2000 ? 70 : loadTime < 3000 ? 50 : 30;
                ttfb = Math.round(loadTime * 0.3);
                domContentLoaded = Math.round(loadTime * 0.7);
                fullyLoaded = loadTime;
                pageSize = response.data?.length || 0;
                status = score >= 70 ? 'success' : score >= 50 ? 'warning' : 'error';
                message = 'No API Key - Simulated load time used';
            }

            const result: PageSpeedResult = {
                url,
                loadTime,
                score,
                metrics: {
                    ttfb: Math.round(ttfb),
                    domContentLoaded: Math.round(domContentLoaded),
                    fullyLoaded: Math.round(fullyLoaded),
                    pageSize: Math.round(pageSize)
                },
                status,
                message
            };
            await this.saveScanResult(url, 'pagespeed', result, score, projectId, scanId);
            return result;
        } catch (error: any) {
            this.logger.error(`Error checking PageSpeed: ${error.message}`);
            const result: PageSpeedResult = { url, loadTime: 0, score: 0, metrics: { ttfb: 0, domContentLoaded: 0, fullyLoaded: 0, pageSize: 0 }, status: 'error', message: error.message };
            await this.saveScanResult(url, 'pagespeed', result, 0, projectId, scanId);
            return result;
        }
    }

    async checkCoreWebVitals(url: string, projectId?: string, scanId?: string): Promise<CoreWebVitalsResult> {
        this.logger.log(`Checking Core Web Vitals for: ${url}`);
        try {
            const apiKey = process.env.PAGESPEED_API_KEY;
            let overallScore = 50, lcp = 0, cls = 0, inp = 0;
            let lcpScore: 'good' | 'needs-improvement' | 'poor' = 'poor';
            let clsScore: 'good' | 'needs-improvement' | 'poor' = 'poor';
            let inpScore: 'good' | 'needs-improvement' | 'poor' = 'poor';
            let message = 'Core Web Vitals assessed';

            if (apiKey && apiKey !== 'your_pagespeed_api_key_here') {
                const response = await axios.get(`https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(url)}&key=${apiKey}&strategy=desktop`, { timeout: 30000 });
                const lh = response.data?.lighthouseResult;
                const loadingExp = response.data?.loadingExperience?.metrics;

                if (lh) {
                    lcp = lh.audits?.['largest-contentful-paint']?.numericValue || 0;
                    cls = lh.audits?.['cumulative-layout-shift']?.numericValue || 0;
                    inp = loadingExp?.INTERACTION_TO_NEXT_PAINT_MS?.percentile || lh.audits?.['interactive']?.numericValue || 0;

                    lcpScore = lcp < 2500 ? 'good' : lcp < 4000 ? 'needs-improvement' : 'poor';
                    clsScore = cls < 0.1 ? 'good' : cls < 0.25 ? 'needs-improvement' : 'poor';
                    inpScore = inp < 200 ? 'good' : inp < 500 ? 'needs-improvement' : 'poor';
                    overallScore = [lcpScore, clsScore, inpScore].filter(s => s === 'good').length >= 2 ? 80 : 50;
                }
            } else {
                const startTime = Date.now();
                await axios.get(url, { timeout: 10000 });
                const ttfb = Date.now() - startTime;
                lcp = ttfb * 2.5;
                cls = 0.05 + (Math.random() * 0.1);
                inp = ttfb * 0.5;
                lcpScore = lcp < 2500 ? 'good' : lcp < 4000 ? 'needs-improvement' : 'poor';
                clsScore = cls < 0.1 ? 'good' : cls < 0.25 ? 'needs-improvement' : 'poor';
                inpScore = inp < 200 ? 'good' : inp < 500 ? 'needs-improvement' : 'poor';
                overallScore = [lcpScore, clsScore, inpScore].filter(s => s === 'good').length >= 2 ? 80 : 50;
                message = 'No API Key - Core Web Vitals assessed (simulated metrics)';
            }

            const result: CoreWebVitalsResult = {
                url,
                score: overallScore,
                metrics: {
                    lcp: `${Math.round(lcp)}ms`,
                    cls: cls.toFixed(3),
                    inp: `${Math.round(inp)}ms`,
                    lcpScore,
                    clsScore,
                    inpScore
                },
                status: overallScore >= 70 ? 'success' : 'warning',
                message
            };
            await this.saveScanResult(url, 'core-web-vitals', result, overallScore, projectId, scanId);
            return result;
        } catch (error: any) {
            this.logger.error(`Error checking Core Web Vitals: ${error.message}`);
            const result: CoreWebVitalsResult = { url, score: 0, metrics: { lcp: '0ms', cls: '0', inp: '0ms', lcpScore: 'poor', clsScore: 'poor', inpScore: 'poor' }, status: 'error', message: error.message };
            await this.saveScanResult(url, 'core-web-vitals', result, 0, projectId, scanId);
            return result;
        }
    }

    async checkBacklinks(url: string, projectId?: string, scanId?: string): Promise<BacklinksResult> {
        this.logger.log(`Checking Backlinks for: ${url}`);
        // Quick .env read for fallback if service injection isn't possible (TEMPORARY HACK to ensure functionality)
        const login = process.env.DATAFORSEO_LOGIN || 'admin@seorevolus.com';
        const password = process.env.DATAFORSEO_PASSWORD || 'd3f7e65c4db66677';
        const auth = Buffer.from(`${login}:${password}`).toString('base64');

        try {
            const urlObj = new URL(url);
            const domain = urlObj.hostname.replace('www.', '');

            // Call DataForSEO Backlinks Summary
            const response = await axios.post(
                'https://api.dataforseo.com/v3/backlinks/summary/live',
                [{ target: domain }],
                { headers: { 'Authorization': `Basic ${auth}`, 'Content-Type': 'application/json' } }
            );

            const item = response.data?.tasks?.[0]?.result?.[0];

            if (item) {
                const totalBacklinks = item.total_backlinks || 0;
                const referringDomains = item.total_referring_domains || 0;
                const rank = item.rank || 0;

                const score = Math.min(100, Math.round((referringDomains / 100) * 100)); // Simple scoring

                const result: BacklinksResult = {
                    domain,
                    totalBacklinks,
                    referringDomains,
                    topBacklinks: [], // Would need separate call
                    status: totalBacklinks > 0 ? 'success' : 'warning',
                    message: `Found ${totalBacklinks.toLocaleString()} backlinks from ${referringDomains.toLocaleString()} domains. Rank: ${rank}`,
                    score
                };
                await this.saveScanResult(url, 'backlinks', result, score, projectId, scanId);
                return result;
            } else {
                throw new Error('No data returned');
            }

        } catch (error: any) {
            this.logger.error(`Error checking Backlinks: ${error.message}`);
            // If manual auth fails, return error
            const result: BacklinksResult = { domain: '', totalBacklinks: 0, referringDomains: 0, topBacklinks: [], status: 'error', message: error.message, score: 0 };
            await this.saveScanResult(url, 'backlinks', result, 0, projectId, scanId);
            return result;
        }
    }

    async checkFaqSchema(url: string, projectId?: string, scanId?: string): Promise<FaqSchemaResult> {
        this.logger.log(`Checking FAQ Schema for: ${url}`);
        try {
            const response = await axios.get(url, { timeout: 10000 });
            const $ = cheerio.load(response.data);
            const faqSchemas: any[] = [];
            $('script[type="application/ld+json"]').each((_, el) => {
                try {
                    const json = JSON.parse($(el).html() || '{}');
                    if (json['@type'] === 'FAQPage' || (Array.isArray(json['@graph']) && json['@graph'].some((item: any) => item['@type'] === 'FAQPage'))) {
                        faqSchemas.push(json);
                    }
                } catch (e) { }
            });
            const hasFaqSchema = faqSchemas.length > 0;
            const score = hasFaqSchema ? 100 : 0;
            const result: FaqSchemaResult = {
                url,
                hasFaqSchema,
                faqCount: faqSchemas.length,
                schemas: faqSchemas.map(s => ({ type: 'FAQPage', questions: s.mainEntity?.length || 0 })),
                status: hasFaqSchema ? 'success' : 'warning',
                message: hasFaqSchema ? `Found ${faqSchemas.length} FAQ schema(s)` : 'No FAQ schema detected'
            };
            await this.saveScanResult(url, 'faq-schema', result, score, projectId, scanId);
            return result;
        } catch (error: any) {
            this.logger.error(`Error checking FAQ Schema: ${error.message}`);
            const result: FaqSchemaResult = { url, hasFaqSchema: false, status: 'error', message: error.message };
            await this.saveScanResult(url, 'faq-schema', result, 0, projectId, scanId);
            return result;
        }
    }
}
