import { Injectable, Logger } from '@nestjs/common';
import * as cheerio from 'cheerio';
import axios from 'axios';
import { GbpService, GBPProfile, GBPInsights, GBPReviews } from '../integrations/gbp.service';
import { YelpService, YelpBusiness, YelpReviews } from '../integrations/yelp.service';
import { CitationScraperService, CitationSource, NAPData } from '../integrations/citation-scraper.service';
import { DataForSeoService } from '../common/services/dataforseo.service';

export interface LocalSEOMetrics {
    // Category 1: Google Business Profile (24 metrics)
    local_gbp_completeness_gbp_claimed: boolean;
    local_gbp_completeness_gbp_completeness_score: number;
    local_gbp_completeness_business_name_present: boolean;
    local_gbp_completeness_address_present: boolean;
    local_gbp_completeness_phone_present: boolean;
    local_gbp_completeness_website_link_present: boolean;
    local_gbp_completeness_business_hours_set: boolean;
    local_gbp_completeness_business_category_set: boolean;
    local_gbp_completeness_secondary_categories_count: number;
    local_gbp_completeness_business_description_present: boolean;
    local_gbp_completeness_description_keyword_alignment: boolean;
    local_gbp_completeness_attributes_set: number;
    local_gbp_completeness_products_services_listed: boolean;
    local_gbp_completeness_photos_uploaded: number;
    local_gbp_performance_gbp_views_total: number;
    local_gbp_performance_website_click_count: number;
    local_gbp_performance_direction_request_count: number;
    local_gbp_performance_phone_call_count: number;
    local_gbp_performance_message_count: number;
    local_gbp_performance_gbp_post_count: number;
    local_gbp_performance_gbp_post_frequency: number;
    local_gbp_performance_qa_responses_count: number;
    local_reviews_google_google_review_count: number;
    local_reviews_google_google_avg_rating: number;

    // Category 2: NAP Consistency (7 metrics)
    local_nap_consistency_nap_consistency_score: number;
    local_nap_consistency_name_consistency: boolean;
    local_nap_consistency_address_consistency: boolean;
    local_nap_consistency_phone_consistency: boolean;
    local_nap_consistency_website_consistency: boolean;
    local_nap_consistency_nap_errors_detected: number;
    local_nap_consistency_duplicate_listings_detected: number;

    // Category 3: Citation Building (7 metrics)
    local_citation_quantity_total_citations: number;
    local_citation_quantity_high_authority_citations: number;
    local_citation_quantity_missing_major_directories: number;
    local_citation_quality_citation_quality_score: number;
    local_citation_quality_structured_citation_count: number;
    local_citation_quality_unstructured_citation_count: number;
    local_citation_quality_data_aggregator_presence: boolean;

    // Category 4: Reviews & Reputation (13 metrics)
    local_reviews_google_review_velocity: number;
    local_reviews_google_review_response_rate: number;
    local_reviews_google_review_response_time: number;
    local_reviews_google_review_sentiment_score: number;
    local_reviews_cross_yelp_rating: number;
    local_reviews_cross_yelp_review_count: number;
    local_reviews_cross_facebook_rating: number;
    local_reviews_cross_tripadvisor_rating: number;
    local_reviews_cross_review_platform_coverage: number;
    local_reviews_cross_overall_reputation_score: number;

    // Category 5: Local Rankings (7 metrics)
    local_rankings_pack_local_pack_rank: number;
    local_rankings_pack_local_pack_presence: boolean;
    local_rankings_pack_local_serp_visibility_score: number;
    local_rankings_keywords_local_keyword_count: number;
    local_rankings_keywords_avg_local_rank: number;
    local_rankings_keywords_top_3_local_keywords: number;
    local_rankings_keywords_local_keyword_growth: number;

    // Category 6: On-Page Local SEO Signals (9 metrics)
    local_onpage_signals_local_schema_present: boolean;
    local_onpage_signals_service_area_schema: boolean;
    local_onpage_signals_geo_coordinates_in_schema: boolean;
    local_onpage_signals_nap_in_html: boolean;
    local_onpage_signals_location_page_present: boolean;
    local_onpage_signals_map_embed_present: boolean;
    local_onpage_signals_local_keyword_in_title: boolean;
    local_onpage_signals_local_keyword_in_h1: boolean;
    local_onpage_signals_local_keyword_in_meta: boolean;
}

export interface LocalSEOIssue {
    severity: 'critical' | 'high' | 'medium' | 'low';
    category: string;
    title: string;
    description: string;
    impact: string;
    metricId: string;
}

export interface LocalSEORecommendation {
    priority: 'critical' | 'high' | 'medium' | 'low';
    category: string;
    title: string;
    description: string;
    steps: string[];
    estimatedImpact: string;
    relatedIssues: string[];
}

export interface LocalSEOResult {
    metrics: LocalSEOMetrics;
    issues: LocalSEOIssue[];
    recommendations: LocalSEORecommendation[];
}

@Injectable()
export class LocalScannerService {
    private readonly logger = new Logger(LocalScannerService.name);

    constructor(
        private gbpService: GbpService,
        private yelpService: YelpService,
        private citationScraperService: CitationScraperService,
        private dataForSeoService: DataForSeoService,
    ) {}

    /**
     * Main Local SEO scan
     */
    async scanLocalSEO(
        url: string,
        html: string,
        accessToken?: string,
        gbpLocationName?: string,
        businessName?: string,
        location?: string
    ): Promise<LocalSEOResult> {
        this.logger.log(`Starting Local SEO scan for: ${url}`);

        const $ = cheerio.load(html);

        // Extract website NAP
        const websiteNAP = this.extractNAPFromWebsite($, html);

        // Get GBP data if connected
        let gbpProfile: GBPProfile | null = null;
        let gbpInsights: GBPInsights | null = null;
        let gbpReviews: GBPReviews | null = null;

        if (accessToken && gbpLocationName) {
            try {
                gbpProfile = await this.gbpService.getProfile(accessToken, gbpLocationName);

                // Get insights for last 30 days
                const endDate = new Date().toISOString();
                const startDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();
                gbpInsights = await this.gbpService.getInsights(accessToken, gbpLocationName, startDate, endDate);

                gbpReviews = await this.gbpService.getReviews(accessToken, gbpLocationName);
            } catch (error: any) {
                this.logger.error(`GBP data fetch failed: ${error.message}`);
            }
        }

        // Get Yelp data
        let yelpBusiness: YelpBusiness | null = null;
        let yelpReviews: YelpReviews | null = null;

        if (businessName && location && this.yelpService.isConfigured()) {
            try {
                yelpBusiness = await this.yelpService.searchBusiness(businessName, location);
                if (yelpBusiness) {
                    yelpReviews = await this.yelpService.getReviews(yelpBusiness.id);
                }
            } catch (error: any) {
                this.logger.error(`Yelp data fetch failed: ${error.message}`);
            }
        }

        // Scrape citations from major directories
        let citations: CitationSource[] = [];
        if (businessName && location) {
            try {
                citations = await this.citationScraperService.scrapeAllCitations(businessName, location);
            } catch (error: any) {
                this.logger.error(`Citation scraping failed: ${error.message}`);
            }
        }

        // Calculate NAP consistency
        const napConsistency = websiteNAP.name && websiteNAP.address && websiteNAP.phone
            ? this.citationScraperService.calculateNAPConsistency(citations, websiteNAP)
            : { consistencyScore: 0, nameConsistency: false, addressConsistency: false, phoneConsistency: false, inconsistencies: [] };

        // Get local rankings (if keywords provided)
        const localRankings = await this.getLocalRankings(url, businessName, location);

        // Extract on-page local signals
        const onPageSignals = this.extractOnPageLocalSignals($, html, location);

        // Build metrics object
        const metrics: LocalSEOMetrics = {
            // GBP Completeness
            local_gbp_completeness_gbp_claimed: gbpProfile?.claimed || false,
            local_gbp_completeness_gbp_completeness_score: gbpProfile?.completenessScore || 0,
            local_gbp_completeness_business_name_present: !!gbpProfile?.businessName,
            local_gbp_completeness_address_present: !!gbpProfile?.address.addressLines.length,
            local_gbp_completeness_phone_present: !!gbpProfile?.phoneNumber,
            local_gbp_completeness_website_link_present: !!gbpProfile?.websiteUrl,
            local_gbp_completeness_business_hours_set: !!gbpProfile?.businessHours,
            local_gbp_completeness_business_category_set: !!gbpProfile?.primaryCategory,
            local_gbp_completeness_secondary_categories_count: gbpProfile?.additionalCategories.length || 0,
            local_gbp_completeness_business_description_present: !!gbpProfile?.description,
            local_gbp_completeness_description_keyword_alignment: this.checkKeywordAlignment(gbpProfile?.description || '', businessName || ''),
            local_gbp_completeness_attributes_set: gbpProfile?.attributes.length || 0,
            local_gbp_completeness_products_services_listed: gbpProfile?.productsServicesListed || false,
            local_gbp_completeness_photos_uploaded: gbpProfile?.photos || 0,

            // GBP Performance
            local_gbp_performance_gbp_views_total: gbpInsights?.viewsTotal || 0,
            local_gbp_performance_website_click_count: gbpInsights?.websiteClicks || 0,
            local_gbp_performance_direction_request_count: gbpInsights?.directionsRequests || 0,
            local_gbp_performance_phone_call_count: gbpInsights?.phoneCalls || 0,
            local_gbp_performance_message_count: gbpInsights?.messages || 0,
            local_gbp_performance_gbp_post_count: gbpInsights?.postCount || 0,
            local_gbp_performance_gbp_post_frequency: gbpInsights?.postFrequency || 0,
            local_gbp_performance_qa_responses_count: gbpInsights?.qaResponsesCount || 0,

            // Google Reviews
            local_reviews_google_google_review_count: gbpReviews?.totalCount || 0,
            local_reviews_google_google_avg_rating: gbpReviews?.averageRating || 0,
            local_reviews_google_review_velocity: gbpReviews?.reviewVelocity || 0,
            local_reviews_google_review_response_rate: gbpReviews?.responseRate || 0,
            local_reviews_google_review_response_time: gbpReviews?.averageResponseTime || 0,
            local_reviews_google_review_sentiment_score: 0, // TODO: Implement sentiment analysis

            // NAP Consistency
            local_nap_consistency_nap_consistency_score: napConsistency.consistencyScore,
            local_nap_consistency_name_consistency: napConsistency.nameConsistency,
            local_nap_consistency_address_consistency: napConsistency.addressConsistency,
            local_nap_consistency_phone_consistency: napConsistency.phoneConsistency,
            local_nap_consistency_website_consistency: true, // TODO: Check website consistency across citations
            local_nap_consistency_nap_errors_detected: napConsistency.inconsistencies.length,
            local_nap_consistency_duplicate_listings_detected: 0, // TODO: Detect duplicate listings

            // Citations
            local_citation_quantity_total_citations: citations.length,
            local_citation_quantity_high_authority_citations: this.countHighAuthorityCitations(citations),
            local_citation_quantity_missing_major_directories: this.countMissingMajorDirectories(citations),
            local_citation_quality_citation_quality_score: this.calculateCitationQualityScore(citations),
            local_citation_quality_structured_citation_count: citations.length,
            local_citation_quality_unstructured_citation_count: 0, // TODO: Detect unstructured mentions
            local_citation_quality_data_aggregator_presence: false, // TODO: Check Localeze, Foursquare, Data Axle

            // Cross-platform Reviews
            local_reviews_cross_yelp_rating: yelpBusiness?.rating || 0,
            local_reviews_cross_yelp_review_count: yelpBusiness?.reviewCount || 0,
            local_reviews_cross_facebook_rating: 0, // TODO: Facebook Graph API
            local_reviews_cross_tripadvisor_rating: 0, // TODO: TripAdvisor scraping
            local_reviews_cross_review_platform_coverage: this.countReviewPlatforms(gbpReviews, yelpReviews),
            local_reviews_cross_overall_reputation_score: this.calculateReputationScore(gbpReviews, yelpBusiness),

            // Local Rankings
            local_rankings_pack_local_pack_rank: localRankings.packRank,
            local_rankings_pack_local_pack_presence: localRankings.packPresence,
            local_rankings_pack_local_serp_visibility_score: localRankings.visibilityScore,
            local_rankings_keywords_local_keyword_count: localRankings.keywordCount,
            local_rankings_keywords_avg_local_rank: localRankings.avgRank,
            local_rankings_keywords_top_3_local_keywords: localRankings.top3Count,
            local_rankings_keywords_local_keyword_growth: 0, // TODO: Track month-over-month

            // On-Page Local Signals
            local_onpage_signals_local_schema_present: onPageSignals.localSchemaPresent,
            local_onpage_signals_service_area_schema: onPageSignals.serviceAreaSchema,
            local_onpage_signals_geo_coordinates_in_schema: onPageSignals.geoCoordinates,
            local_onpage_signals_nap_in_html: onPageSignals.napInHtml,
            local_onpage_signals_location_page_present: onPageSignals.locationPage,
            local_onpage_signals_map_embed_present: onPageSignals.mapEmbed,
            local_onpage_signals_local_keyword_in_title: onPageSignals.localKeywordInTitle,
            local_onpage_signals_local_keyword_in_h1: onPageSignals.localKeywordInH1,
            local_onpage_signals_local_keyword_in_meta: onPageSignals.localKeywordInMeta,
        };

        // Detect issues
        const issues = this.detectIssues(metrics, napConsistency.inconsistencies);

        // Generate recommendations
        const recommendations = this.generateRecommendations(metrics, issues);

        this.logger.log(`Local SEO scan completed for: ${url}`);
        return { metrics, issues, recommendations };
    }

    /**
     * Detect issues from metrics
     */
    private detectIssues(metrics: LocalSEOMetrics, napInconsistencies: string[]): LocalSEOIssue[] {
        const issues: LocalSEOIssue[] = [];

        // GBP Issues
        if (!metrics.local_gbp_completeness_gbp_claimed) {
            issues.push({
                severity: 'critical',
                category: 'Google Business Profile',
                title: 'Google Business Profile Not Claimed',
                description: 'Your business listing on Google is not claimed, which means you have no control over the information displayed.',
                impact: 'Missing out on local search visibility, customer reviews, and insights. Competitors may outrank you in local searches.',
                metricId: 'local_gbp_completeness_gbp_claimed'
            });
        }

        if (metrics.local_gbp_completeness_gbp_completeness_score < 80) {
            issues.push({
                severity: metrics.local_gbp_completeness_gbp_completeness_score < 50 ? 'high' : 'medium',
                category: 'Google Business Profile',
                title: 'Incomplete Google Business Profile',
                description: `Your GBP profile is only ${metrics.local_gbp_completeness_gbp_completeness_score}% complete. Missing information reduces local search visibility.`,
                impact: 'Lower rankings in local pack, reduced customer trust, fewer conversions.',
                metricId: 'local_gbp_completeness_gbp_completeness_score'
            });
        }

        if (!metrics.local_gbp_completeness_business_description_present) {
            issues.push({
                severity: 'medium',
                category: 'Google Business Profile',
                title: 'Missing Business Description',
                description: 'Your GBP listing lacks a business description, which helps customers understand your offerings.',
                impact: 'Reduced click-through rates and customer engagement.',
                metricId: 'local_gbp_completeness_business_description_present'
            });
        }

        if (metrics.local_gbp_completeness_photos_uploaded < 5) {
            issues.push({
                severity: 'medium',
                category: 'Google Business Profile',
                title: 'Insufficient Photos',
                description: `Your GBP has only ${metrics.local_gbp_completeness_photos_uploaded} photos. Businesses with 5+ photos get more engagement.`,
                impact: 'Lower customer engagement and trust.',
                metricId: 'local_gbp_completeness_photos_uploaded'
            });
        }

        // NAP Consistency Issues
        if (metrics.local_nap_consistency_nap_consistency_score < 80) {
            issues.push({
                severity: metrics.local_nap_consistency_nap_consistency_score < 50 ? 'critical' : 'high',
                category: 'NAP Consistency',
                title: 'NAP Inconsistencies Detected',
                description: `Your business Name, Address, and Phone are inconsistent across ${metrics.local_nap_consistency_nap_errors_detected} sources. This confuses search engines and customers.`,
                impact: 'Lower local rankings, customer confusion, lost business opportunities.',
                metricId: 'local_nap_consistency_nap_consistency_score'
            });
        }

        if (!metrics.local_nap_consistency_name_consistency) {
            issues.push({
                severity: 'high',
                category: 'NAP Consistency',
                title: 'Business Name Inconsistent',
                description: 'Your business name varies across different directories and platforms.',
                impact: 'Dilutes brand authority and confuses search engines.',
                metricId: 'local_nap_consistency_name_consistency'
            });
        }

        if (!metrics.local_nap_consistency_address_consistency) {
            issues.push({
                severity: 'high',
                category: 'NAP Consistency',
                title: 'Address Inconsistent',
                description: 'Your business address is listed differently across citation sources.',
                impact: 'Customers may get lost, search engines may doubt your location.',
                metricId: 'local_nap_consistency_address_consistency'
            });
        }

        if (!metrics.local_nap_consistency_phone_consistency) {
            issues.push({
                severity: 'medium',
                category: 'NAP Consistency',
                title: 'Phone Number Inconsistent',
                description: 'Your phone number varies across directories.',
                impact: 'Missed customer calls, lower trust signals.',
                metricId: 'local_nap_consistency_phone_consistency'
            });
        }

        // Citation Issues
        if (metrics.local_citation_quantity_total_citations < 10) {
            issues.push({
                severity: 'high',
                category: 'Citations',
                title: 'Insufficient Citations',
                description: `You only have ${metrics.local_citation_quantity_total_citations} citations. Competitors typically have 20+.`,
                impact: 'Lower local search rankings and reduced online visibility.',
                metricId: 'local_citation_quantity_total_citations'
            });
        }

        if (metrics.local_citation_quantity_missing_major_directories > 0) {
            issues.push({
                severity: 'high',
                category: 'Citations',
                title: 'Missing from Major Directories',
                description: `Your business is not listed on ${metrics.local_citation_quantity_missing_major_directories} major directories (Yelp, Bing Places, Apple Maps, etc.).`,
                impact: 'Missing out on potential customers searching on these platforms.',
                metricId: 'local_citation_quantity_missing_major_directories'
            });
        }

        if (metrics.local_citation_quality_citation_quality_score < 60) {
            issues.push({
                severity: 'medium',
                category: 'Citations',
                title: 'Low Citation Quality',
                description: 'Your citations lack presence on high-authority directories.',
                impact: 'Weaker local SEO authority and trust signals.',
                metricId: 'local_citation_quality_citation_quality_score'
            });
        }

        // Review Issues
        if (metrics.local_reviews_google_google_review_count < 10) {
            issues.push({
                severity: 'high',
                category: 'Reviews',
                title: 'Insufficient Google Reviews',
                description: `You only have ${metrics.local_reviews_google_google_review_count} Google reviews. Aim for 20+ to build trust.`,
                impact: 'Lower local pack rankings, reduced customer trust.',
                metricId: 'local_reviews_google_google_review_count'
            });
        }

        if (metrics.local_reviews_google_google_avg_rating < 4.0 && metrics.local_reviews_google_google_review_count > 0) {
            issues.push({
                severity: 'critical',
                category: 'Reviews',
                title: 'Low Average Rating',
                description: `Your average rating is ${metrics.local_reviews_google_google_avg_rating}/5. This significantly hurts conversions.`,
                impact: 'Customers choose competitors, lower click-through rates.',
                metricId: 'local_reviews_google_google_avg_rating'
            });
        }

        if (metrics.local_reviews_google_review_response_rate < 50 && metrics.local_reviews_google_google_review_count > 0) {
            issues.push({
                severity: 'medium',
                category: 'Reviews',
                title: 'Low Review Response Rate',
                description: `You're only responding to ${metrics.local_reviews_google_review_response_rate}% of reviews. Customers expect engagement.`,
                impact: 'Reduced customer loyalty and trust.',
                metricId: 'local_reviews_google_review_response_rate'
            });
        }

        if (metrics.local_reviews_google_review_velocity === 0 && metrics.local_reviews_google_google_review_count > 0) {
            issues.push({
                severity: 'medium',
                category: 'Reviews',
                title: 'No Recent Reviews',
                description: 'You haven\'t received any reviews in the last 30 days.',
                impact: 'Signals to search engines that your business may be inactive.',
                metricId: 'local_reviews_google_review_velocity'
            });
        }

        // On-Page Local Issues
        if (!metrics.local_onpage_signals_local_schema_present) {
            issues.push({
                severity: 'high',
                category: 'On-Page SEO',
                title: 'Missing LocalBusiness Schema',
                description: 'Your website lacks LocalBusiness structured data, which helps search engines understand your location.',
                impact: 'Lower local search rankings and reduced rich snippet opportunities.',
                metricId: 'local_onpage_signals_local_schema_present'
            });
        }

        if (!metrics.local_onpage_signals_nap_in_html) {
            issues.push({
                severity: 'medium',
                category: 'On-Page SEO',
                title: 'NAP Not in Website HTML',
                description: 'Your Name, Address, and Phone are not visible in your website\'s HTML text.',
                impact: 'Search engines may not associate your website with your physical location.',
                metricId: 'local_onpage_signals_nap_in_html'
            });
        }

        if (!metrics.local_onpage_signals_map_embed_present) {
            issues.push({
                severity: 'low',
                category: 'On-Page SEO',
                title: 'No Google Maps Embed',
                description: 'Your website doesn\'t have an embedded Google Map showing your location.',
                impact: 'Missed opportunity for better user experience and local signals.',
                metricId: 'local_onpage_signals_map_embed_present'
            });
        }

        if (!metrics.local_onpage_signals_geo_coordinates_in_schema) {
            issues.push({
                severity: 'medium',
                category: 'On-Page SEO',
                title: 'Missing Geo Coordinates in Schema',
                description: 'Your LocalBusiness schema lacks latitude/longitude coordinates.',
                impact: 'Reduced precision in location-based search results.',
                metricId: 'local_onpage_signals_geo_coordinates_in_schema'
            });
        }

        return issues;
    }

    /**
     * Generate recommendations based on issues
     */
    private generateRecommendations(metrics: LocalSEOMetrics, issues: LocalSEOIssue[]): LocalSEORecommendation[] {
        const recommendations: LocalSEORecommendation[] = [];

        // GBP Recommendations
        if (!metrics.local_gbp_completeness_gbp_claimed) {
            recommendations.push({
                priority: 'critical',
                category: 'Google Business Profile',
                title: 'Claim Your Google Business Profile',
                description: 'Take ownership of your business listing on Google to control your information and engage with customers.',
                steps: [
                    'Go to https://business.google.com',
                    'Search for your business name',
                    'Click "Claim this business"',
                    'Verify via postcard, phone, or email',
                    'Complete your profile with accurate information'
                ],
                estimatedImpact: '+40% increase in local search visibility',
                relatedIssues: ['local_gbp_completeness_gbp_claimed']
            });
        }

        if (metrics.local_gbp_completeness_gbp_completeness_score < 80) {
            recommendations.push({
                priority: 'high',
                category: 'Google Business Profile',
                title: 'Complete Your GBP Profile',
                description: 'Fill in all missing fields to maximize your local search presence.',
                steps: [
                    'Add business description (750 characters max)',
                    'Set business hours (including special hours)',
                    'Add all relevant categories',
                    'Upload 10+ high-quality photos',
                    'List all services/products',
                    'Add business attributes (wheelchair accessible, free Wi-Fi, etc.)'
                ],
                estimatedImpact: '+25% increase in customer engagement',
                relatedIssues: ['local_gbp_completeness_gbp_completeness_score']
            });
        }

        // NAP Consistency Recommendations
        if (metrics.local_nap_consistency_nap_consistency_score < 80) {
            recommendations.push({
                priority: 'critical',
                category: 'NAP Consistency',
                title: 'Fix NAP Inconsistencies',
                description: 'Standardize your business Name, Address, and Phone across all platforms.',
                steps: [
                    'Choose one canonical NAP format',
                    'Update your website to match exactly',
                    'Update Google Business Profile',
                    'Update Yelp, Bing Places, Apple Maps',
                    'Update Yellow Pages, BBB, and other directories',
                    'Use exactly the same format everywhere (including punctuation)'
                ],
                estimatedImpact: '+30% improvement in local rankings',
                relatedIssues: ['local_nap_consistency_nap_consistency_score', 'local_nap_consistency_name_consistency', 'local_nap_consistency_address_consistency']
            });
        }

        // Citation Recommendations
        if (metrics.local_citation_quantity_total_citations < 10 || metrics.local_citation_quantity_missing_major_directories > 0) {
            recommendations.push({
                priority: 'high',
                category: 'Citations',
                title: 'Build More Citations',
                description: 'Get listed on major directories to improve local search authority.',
                steps: [
                    'Create listings on Yelp, Bing Places, Apple Maps',
                    'List on Yellow Pages and BBB',
                    'Add to industry-specific directories',
                    'Submit to data aggregators (Localeze, Data Axle)',
                    'Ensure NAP consistency across all listings'
                ],
                estimatedImpact: '+20% increase in local search visibility',
                relatedIssues: ['local_citation_quantity_total_citations', 'local_citation_quantity_missing_major_directories']
            });
        }

        // Review Recommendations
        if (metrics.local_reviews_google_google_review_count < 10) {
            recommendations.push({
                priority: 'high',
                category: 'Reviews',
                title: 'Build Review Velocity',
                description: 'Implement a systematic review generation strategy.',
                steps: [
                    'Ask satisfied customers to leave reviews',
                    'Send follow-up emails after service/purchase',
                    'Create a Google review link shortcut',
                    'Train staff to request reviews',
                    'Add "Leave a Review" CTAs on website and receipts',
                    'Aim for 2-4 new reviews per month'
                ],
                estimatedImpact: '+35% increase in conversion rate',
                relatedIssues: ['local_reviews_google_google_review_count']
            });
        }

        if (metrics.local_reviews_google_review_response_rate < 50 && metrics.local_reviews_google_google_review_count > 0) {
            recommendations.push({
                priority: 'medium',
                category: 'Reviews',
                title: 'Respond to All Reviews',
                description: 'Engage with customers by responding to both positive and negative reviews.',
                steps: [
                    'Set up review notifications',
                    'Respond within 24-48 hours',
                    'Thank positive reviewers',
                    'Address negative reviews professionally',
                    'Offer solutions to complaints',
                    'Use keywords naturally in responses'
                ],
                estimatedImpact: '+15% improvement in reputation score',
                relatedIssues: ['local_reviews_google_review_response_rate']
            });
        }

        // On-Page Recommendations
        if (!metrics.local_onpage_signals_local_schema_present) {
            recommendations.push({
                priority: 'high',
                category: 'On-Page SEO',
                title: 'Add LocalBusiness Schema',
                description: 'Implement structured data to help search engines understand your location.',
                steps: [
                    'Add LocalBusiness schema to your homepage',
                    'Include name, address, phone, geo coordinates',
                    'Add business hours, price range, payment methods',
                    'Include image and logo URLs',
                    'Validate with Google\'s Rich Results Test',
                    'Use schema.org/LocalBusiness documentation'
                ],
                estimatedImpact: '+20% increase in local SERP features',
                relatedIssues: ['local_onpage_signals_local_schema_present']
            });
        }

        if (!metrics.local_onpage_signals_nap_in_html || !metrics.local_onpage_signals_map_embed_present) {
            recommendations.push({
                priority: 'medium',
                category: 'On-Page SEO',
                title: 'Optimize Contact Page',
                description: 'Create a dedicated location/contact page with full NAP and map embed.',
                steps: [
                    'Create or update /contact or /location page',
                    'Display NAP in visible HTML text (not just images)',
                    'Embed Google Maps iframe',
                    'Add LocalBusiness schema with geo coordinates',
                    'Include city/region keywords in title and H1',
                    'Add directions and parking information'
                ],
                estimatedImpact: '+10% improvement in local relevance',
                relatedIssues: ['local_onpage_signals_nap_in_html', 'local_onpage_signals_map_embed_present']
            });
        }

        return recommendations;
    }

    /**
     * Extract NAP from website HTML
     */
    private extractNAPFromWebsite($: cheerio.CheerioAPI, html: string): NAPData {
        // Extract from LocalBusiness schema
        const schemaScripts = $('script[type="application/ld+json"]');
        let schemaName = '';
        let schemaAddress = '';
        let schemaPhone = '';
        let schemaWebsite = '';

        schemaScripts.each((_, elem) => {
            try {
                const schema = JSON.parse($(elem).html() || '{}');
                if (schema['@type'] === 'LocalBusiness' || schema['@type'] === 'Organization') {
                    schemaName = schema.name || '';
                    schemaAddress = schema.address
                        ? `${schema.address.streetAddress || ''}, ${schema.address.addressLocality || ''}, ${schema.address.addressRegion || ''} ${schema.address.postalCode || ''}`
                        : '';
                    schemaPhone = schema.telephone || '';
                    schemaWebsite = schema.url || '';
                }
            } catch (e) {
                // Invalid JSON, skip
            }
        });

        // Fallback: Extract from HTML text
        const bodyText = $('body').text();

        // Extract phone from text or tel: links
        const phoneMatch = bodyText.match(/\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/) ||
                          $('a[href^="tel:"]').first().text().match(/\d+/g)?.join('');
        const htmlPhone = typeof phoneMatch === 'string' ? phoneMatch : (Array.isArray(phoneMatch) ? phoneMatch[0] : '');

        // Extract address patterns
        const addressMatch = bodyText.match(/\d+\s+[A-Z][a-z]+\s+(Street|St|Avenue|Ave|Road|Rd|Boulevard|Blvd|Lane|Ln|Drive|Dr)[,\s]+[A-Z][a-z]+[,\s]+[A-Z]{2}\s+\d{5}/i);
        const htmlAddress = addressMatch ? addressMatch[0] : '';

        return {
            name: schemaName || $('meta[property="og:site_name"]').attr('content') || '',
            address: schemaAddress || htmlAddress,
            phone: schemaPhone || htmlPhone,
            website: schemaWebsite
        };
    }

    /**
     * Check if description contains target keywords
     */
    private checkKeywordAlignment(description: string, businessName: string): boolean {
        const lowerDesc = description.toLowerCase();
        const lowerName = businessName.toLowerCase();
        return lowerDesc.includes(lowerName);
    }

    /**
     * Count high authority citations (Yelp, BBB, etc.)
     */
    private countHighAuthorityCitations(citations: CitationSource[]): number {
        const highAuthoritySources = ['Yelp', 'Better Business Bureau', 'Yellow Pages'];
        return citations.filter(c => highAuthoritySources.includes(c.source)).length;
    }

    /**
     * Count missing major directories
     */
    private countMissingMajorDirectories(citations: CitationSource[]): number {
        const majorDirectories = ['Yelp', 'Bing Places', 'Apple Maps', 'Yellow Pages', 'Better Business Bureau', 'MapQuest'];
        const foundSources = citations.map(c => c.source);
        return majorDirectories.filter(dir => !foundSources.includes(dir)).length;
    }

    /**
     * Calculate citation quality score
     */
    private calculateCitationQualityScore(citations: CitationSource[]): number {
        if (citations.length === 0) return 0;

        const highAuthoritySources = ['Yelp', 'Better Business Bureau'];
        let score = citations.length * 10; // Base score

        citations.forEach(citation => {
            if (highAuthoritySources.includes(citation.source)) {
                score += 20; // Bonus for high authority
            }
        });

        return Math.min(100, score);
    }

    /**
     * Count review platforms
     */
    private countReviewPlatforms(gbpReviews: GBPReviews | null, yelpReviews: YelpReviews | null): number {
        let count = 0;
        if (gbpReviews && gbpReviews.totalCount > 0) count++;
        if (yelpReviews && yelpReviews.reviews.length > 0) count++;
        return count;
    }

    /**
     * Calculate overall reputation score
     */
    private calculateReputationScore(gbpReviews: GBPReviews | null, yelpBusiness: YelpBusiness | null): number {
        let totalRating = 0;
        let totalReviews = 0;
        let platformCount = 0;

        if (gbpReviews && gbpReviews.totalCount > 0) {
            totalRating += gbpReviews.averageRating * gbpReviews.totalCount;
            totalReviews += gbpReviews.totalCount;
            platformCount++;
        }

        if (yelpBusiness && yelpBusiness.reviewCount > 0) {
            totalRating += yelpBusiness.rating * yelpBusiness.reviewCount;
            totalReviews += yelpBusiness.reviewCount;
            platformCount++;
        }

        if (totalReviews === 0) return 0;

        const avgRating = totalRating / totalReviews;
        return Math.round((avgRating / 5) * 100);
    }

    /**
     * Get local rankings from DataForSEO
     */
    private async getLocalRankings(url: string, businessName?: string, location?: string): Promise<{
        packRank: number;
        packPresence: boolean;
        visibilityScore: number;
        keywordCount: number;
        avgRank: number;
        top3Count: number;
    }> {
        // TODO: Implement DataForSEO Local Pack tracking
        return {
            packRank: 0,
            packPresence: false,
            visibilityScore: 0,
            keywordCount: 0,
            avgRank: 0,
            top3Count: 0
        };
    }

    /**
     * Extract on-page local SEO signals
     */
    private extractOnPageLocalSignals($: cheerio.CheerioAPI, html: string, location?: string): {
        localSchemaPresent: boolean;
        serviceAreaSchema: boolean;
        geoCoordinates: boolean;
        napInHtml: boolean;
        locationPage: boolean;
        mapEmbed: boolean;
        localKeywordInTitle: boolean;
        localKeywordInH1: boolean;
        localKeywordInMeta: boolean;
    } {
        // Check for LocalBusiness schema
        let localSchemaPresent = false;
        let serviceAreaSchema = false;
        let geoCoordinates = false;

        const schemaScripts = $('script[type="application/ld+json"]');
        schemaScripts.each((_, elem) => {
            try {
                const schema = JSON.parse($(elem).html() || '{}');
                if (schema['@type'] === 'LocalBusiness') {
                    localSchemaPresent = true;
                    if (schema.areaServed) serviceAreaSchema = true;
                    if (schema.geo && schema.geo.latitude && schema.geo.longitude) geoCoordinates = true;
                }
            } catch (e) {
                // Invalid JSON
            }
        });

        // Check for NAP in HTML text
        const bodyText = $('body').text();
        const hasPhone = /\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/.test(bodyText);
        const hasAddress = /\d+\s+[A-Z][a-z]+\s+(Street|St|Avenue|Ave|Road|Rd)/i.test(bodyText);
        const napInHtml = hasPhone && hasAddress;

        // Check for location/contact page
        const links = $('a[href]').map((_, el) => $(el).attr('href')?.toLowerCase()).get();
        const locationPage = links.some(href => href?.includes('contact') || href?.includes('location') || href?.includes('about'));

        // Check for Google Maps embed
        const mapEmbed = $('iframe[src*="google.com/maps"]').length > 0;

        // Check for local keywords
        const title = $('title').text().toLowerCase();
        const h1 = $('h1').first().text().toLowerCase();
        const metaDesc = $('meta[name="description"]').attr('content')?.toLowerCase() || '';

        const localKeyword = location?.toLowerCase() || '';
        const localKeywordInTitle = localKeyword ? title.includes(localKeyword) : false;
        const localKeywordInH1 = localKeyword ? h1.includes(localKeyword) : false;
        const localKeywordInMeta = localKeyword ? metaDesc.includes(localKeyword) : false;

        return {
            localSchemaPresent,
            serviceAreaSchema,
            geoCoordinates,
            napInHtml,
            locationPage,
            mapEmbed,
            localKeywordInTitle,
            localKeywordInH1,
            localKeywordInMeta
        };
    }
}
