// Scanner result type definitions
import { ScannerCheck, FixRecommendation } from "./scanner-types";
export interface IndexationResult {
    url: string;
    isIndexed: boolean;
    status: 'success' | 'warning' | 'error' | 'indexed' | 'noindex' | 'blocked';
    httpStatus: number;
    message: string;
    details: {
        robotsTxtBlocked: boolean;
        metaNoIndex: boolean;
        xRobotsTagNoIndex: boolean;
        canonicalMatches: boolean;
        canonicalUrl?: string;
    };
    checks?: any[];
    educational?: any;
    fixes?: any;
}

export interface WhoisResult {
    domain: string;
    registrar?: string;
    creationDate?: string | null;
    expiryDate?: string | null;
    age?: number | null;
    status: 'success' | 'info' | 'warning' | 'error';
    message: string;
    score: number;
}

export interface TrustPageResult {
    found: { type: string; url: string }[];
    missing: string[];
    score: number;
    status: 'success' | 'warning' | 'error';
    message: string;
    checks?: ScannerCheck[];
    fixes?: FixRecommendation[];
    details?: any[]; // optional discovery URLs
}

export interface PageSpeedResult {
    url: string;
    loadTime: number;
    score: number;
    metrics: {
        ttfb: number;
        domContentLoaded: number;
        fullyLoaded: number;
        pageSize: number;
    };
    status: 'success' | 'warning' | 'error';
    message: string;
}

export interface CoreWebVitalsResult {
    url: string;
    score: number;
    metrics: {
        lcp: string;
        cls: string;
        inp: string;
        lcpScore: 'good' | 'needs-improvement' | 'poor';
        clsScore: 'good' | 'needs-improvement' | 'poor';
        inpScore: 'good' | 'needs-improvement' | 'poor';
    };
    status: 'success' | 'warning' | 'error';
    message: string;
}

export interface BacklinksResult {
    domain: string;
    totalBacklinks: number;
    referringDomains: number;
    topBacklinks?: any[];
    onPageLinks?: {
        total: number;
        internal: number;
        external: number;
    };
    analysis?: {
        internal: { url: string; text: string }[];
        external: { url: string; text: string }[];
    };
    status: 'success' | 'info' | 'error' | 'warning';
    message: string;
    score: number;
    checks?: ScannerCheck[];
    fixes?: FixRecommendation[];
}

export interface FaqSchemaResult {
    url: string;
    hasFaqSchema: boolean;
    faqCount?: number;
    schemas?: Array<{
        type: string;
        questions: number;
    }>;
    status: 'success' | 'warning' | 'error';
    message: string;
}
