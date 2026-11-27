import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';

export interface GBPProfile {
    locationName: string;
    claimed: boolean;
    verified: boolean;
    completenessScore: number;
    businessName: string;
    address: {
        addressLines: string[];
        locality: string;
        administrativeArea: string;
        postalCode: string;
        country: string;
    };
    phoneNumber: string;
    websiteUrl: string;
    primaryCategory: string;
    additionalCategories: string[];
    businessHours: any;
    description: string;
    attributes: string[];
    photos: number;
    productsServicesListed: boolean;
}

export interface GBPInsights {
    viewsTotal: number;
    viewsSearch: number;
    viewsMaps: number;
    websiteClicks: number;
    directionsRequests: number;
    phoneCalls: number;
    messages: number;
    postCount: number;
    postFrequency: number;
    qaResponsesCount: number;
}

export interface GBPReviews {
    totalCount: number;
    averageRating: number;
    reviewVelocity: number; // reviews per month
    responseRate: number; // percentage
    averageResponseTime: number; // days
}

@Injectable()
export class GbpService {
    private readonly logger = new Logger(GbpService.name);
    private readonly clientId: string;
    private readonly clientSecret: string;
    private readonly redirectUri: string;

    constructor(private configService: ConfigService) {
        this.clientId = this.configService.get<string>('GBP_CLIENT_ID') || '';
        this.clientSecret = this.configService.get<string>('GBP_CLIENT_SECRET') || '';
        this.redirectUri = this.configService.get<string>('GBP_REDIRECT_URI') || 'http://localhost:3005/api/integrations/gbp/callback';
    }

    /**
     * Generate OAuth URL for user to connect their GBP
     */
    getOAuthUrl(state: string): string {
        if (!this.clientId) {
            throw new Error('GBP_CLIENT_ID not configured');
        }

        const params = new URLSearchParams({
            client_id: this.clientId,
            redirect_uri: this.redirectUri,
            response_type: 'code',
            scope: 'https://www.googleapis.com/auth/business.manage',
            access_type: 'offline',
            state,
            prompt: 'consent'
        });

        return `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
    }

    /**
     * Exchange authorization code for access token
     */
    async getAccessToken(code: string): Promise<{ accessToken: string; refreshToken: string; expiresIn: number }> {
        if (!this.clientId || !this.clientSecret) {
            throw new Error('GBP OAuth credentials not configured');
        }

        try {
            const response = await axios.post('https://oauth2.googleapis.com/token', {
                code,
                client_id: this.clientId,
                client_secret: this.clientSecret,
                redirect_uri: this.redirectUri,
                grant_type: 'authorization_code'
            });

            return {
                accessToken: response.data.access_token,
                refreshToken: response.data.refresh_token,
                expiresIn: response.data.expires_in
            };
        } catch (error: any) {
            this.logger.error(`GBP token exchange failed: ${error.message}`);
            throw error;
        }
    }

    /**
     * Refresh access token using refresh token
     */
    async refreshAccessToken(refreshToken: string): Promise<{ accessToken: string; expiresIn: number }> {
        if (!this.clientId || !this.clientSecret) {
            throw new Error('GBP OAuth credentials not configured');
        }

        try {
            const response = await axios.post('https://oauth2.googleapis.com/token', {
                refresh_token: refreshToken,
                client_id: this.clientId,
                client_secret: this.clientSecret,
                grant_type: 'refresh_token'
            });

            return {
                accessToken: response.data.access_token,
                expiresIn: response.data.expires_in
            };
        } catch (error: any) {
            this.logger.error(`GBP token refresh failed: ${error.message}`);
            throw error;
        }
    }

    /**
     * Get business account ID
     */
    async getAccountId(accessToken: string): Promise<string> {
        try {
            const response = await axios.get('https://mybusinessaccountmanagement.googleapis.com/v1/accounts', {
                headers: {
                    Authorization: `Bearer ${accessToken}`
                }
            });

            if (!response.data.accounts || response.data.accounts.length === 0) {
                throw new Error('No GBP accounts found');
            }

            // Return first account (most users have only one)
            return response.data.accounts[0].name;
        } catch (error: any) {
            this.logger.error(`Failed to get GBP account: ${error.message}`);
            throw error;
        }
    }

    /**
     * Get all locations for an account
     */
    async getLocations(accessToken: string, accountId: string): Promise<any[]> {
        try {
            const response = await axios.get(`https://mybusinessbusinessinformation.googleapis.com/v1/${accountId}/locations`, {
                headers: {
                    Authorization: `Bearer ${accessToken}`
                }
            });

            return response.data.locations || [];
        } catch (error: any) {
            this.logger.error(`Failed to get GBP locations: ${error.message}`);
            throw error;
        }
    }

    /**
     * Get GBP profile completeness and details
     */
    async getProfile(accessToken: string, locationName: string): Promise<GBPProfile> {
        try {
            const response = await axios.get(`https://mybusinessbusinessinformation.googleapis.com/v1/${locationName}`, {
                headers: {
                    Authorization: `Bearer ${accessToken}`
                }
            });

            const location = response.data;

            // Calculate completeness score
            const completenessScore = this.calculateCompletenessScore(location);

            return {
                locationName: location.name,
                claimed: location.metadata?.mapsUrl ? true : false,
                verified: location.metadata?.verification?.state === 'VERIFIED',
                completenessScore,
                businessName: location.title || '',
                address: {
                    addressLines: location.storefrontAddress?.addressLines || [],
                    locality: location.storefrontAddress?.locality || '',
                    administrativeArea: location.storefrontAddress?.administrativeArea || '',
                    postalCode: location.storefrontAddress?.postalCode || '',
                    country: location.storefrontAddress?.regionCode || ''
                },
                phoneNumber: location.phoneNumbers?.primaryPhone || '',
                websiteUrl: location.websiteUri || '',
                primaryCategory: location.categories?.primaryCategory?.displayName || '',
                additionalCategories: (location.categories?.additionalCategories || []).map((cat: any) => cat.displayName),
                businessHours: location.regularHours || null,
                description: location.profile?.description || '',
                attributes: (location.attributes || []).map((attr: any) => attr.attributeId),
                photos: location.media?.length || 0,
                productsServicesListed: (location.serviceItems?.length || 0) > 0
            };
        } catch (error: any) {
            this.logger.error(`Failed to get GBP profile: ${error.message}`);
            throw error;
        }
    }

    /**
     * Get GBP insights (performance metrics)
     */
    async getInsights(accessToken: string, locationName: string, startDate: string, endDate: string): Promise<GBPInsights> {
        try {
            const response = await axios.post(
                `https://mybusiness.googleapis.com/v4/${locationName}/locations:reportInsights`,
                {
                    locationNames: [locationName],
                    basicRequest: {
                        metricRequests: [
                            { metric: 'ALL' }
                        ],
                        timeRange: {
                            startTime: startDate,
                            endTime: endDate
                        }
                    }
                },
                {
                    headers: {
                        Authorization: `Bearer ${accessToken}`
                    }
                }
            );

            const metrics = response.data.locationMetrics?.[0]?.metricValues || [];

            return {
                viewsTotal: this.extractMetricValue(metrics, 'VIEWS_MAPS') + this.extractMetricValue(metrics, 'VIEWS_SEARCH'),
                viewsSearch: this.extractMetricValue(metrics, 'VIEWS_SEARCH'),
                viewsMaps: this.extractMetricValue(metrics, 'VIEWS_MAPS'),
                websiteClicks: this.extractMetricValue(metrics, 'ACTIONS_WEBSITE'),
                directionsRequests: this.extractMetricValue(metrics, 'ACTIONS_DRIVING_DIRECTIONS'),
                phoneCalls: this.extractMetricValue(metrics, 'ACTIONS_PHONE'),
                messages: this.extractMetricValue(metrics, 'ACTIONS_CHAT'),
                postCount: 0, // Requires separate API call
                postFrequency: 0, // Calculated separately
                qaResponsesCount: 0 // Requires separate API call
            };
        } catch (error: any) {
            this.logger.error(`Failed to get GBP insights: ${error.message}`);
            throw error;
        }
    }

    /**
     * Get GBP reviews
     */
    async getReviews(accessToken: string, locationName: string): Promise<GBPReviews> {
        try {
            const response = await axios.get(`https://mybusiness.googleapis.com/v4/${locationName}/reviews`, {
                headers: {
                    Authorization: `Bearer ${accessToken}`
                }
            });

            const reviews = response.data.reviews || [];

            // Calculate average rating
            const totalRating = reviews.reduce((sum: number, review: any) => sum + (review.starRating || 0), 0);
            const averageRating = reviews.length > 0 ? totalRating / reviews.length : 0;

            // Calculate review velocity (last 30 days)
            const thirtyDaysAgo = new Date();
            thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
            const recentReviews = reviews.filter((review: any) => new Date(review.createTime) > thirtyDaysAgo);
            const reviewVelocity = recentReviews.length;

            // Calculate response rate
            const respondedReviews = reviews.filter((review: any) => review.reviewReply);
            const responseRate = reviews.length > 0 ? (respondedReviews.length / reviews.length) * 100 : 0;

            // Calculate average response time
            let totalResponseTime = 0;
            let responseCount = 0;
            reviews.forEach((review: any) => {
                if (review.reviewReply) {
                    const reviewDate = new Date(review.createTime);
                    const replyDate = new Date(review.reviewReply.updateTime);
                    const diffDays = Math.abs((replyDate.getTime() - reviewDate.getTime()) / (1000 * 60 * 60 * 24));
                    totalResponseTime += diffDays;
                    responseCount++;
                }
            });
            const averageResponseTime = responseCount > 0 ? totalResponseTime / responseCount : 0;

            return {
                totalCount: reviews.length,
                averageRating: Math.round(averageRating * 10) / 10,
                reviewVelocity,
                responseRate: Math.round(responseRate),
                averageResponseTime: Math.round(averageResponseTime * 10) / 10
            };
        } catch (error: any) {
            this.logger.error(`Failed to get GBP reviews: ${error.message}`);
            throw error;
        }
    }

    /**
     * Calculate GBP profile completeness score (0-100)
     */
    private calculateCompletenessScore(location: any): number {
        let score = 0;
        const maxScore = 14;

        if (location.title) score++;
        if (location.storefrontAddress?.addressLines?.length) score++;
        if (location.phoneNumbers?.primaryPhone) score++;
        if (location.websiteUri) score++;
        if (location.regularHours) score++;
        if (location.categories?.primaryCategory) score++;
        if (location.categories?.additionalCategories?.length) score++;
        if (location.profile?.description) score++;
        if (location.attributes?.length > 0) score++;
        if (location.serviceItems?.length > 0) score++;
        if (location.media?.length > 0) score++;
        if (location.media?.length >= 5) score++; // Bonus for 5+ photos
        if (location.metadata?.verification?.state === 'VERIFIED') score++;
        if (location.moreHours) score++; // Special hours set

        return Math.round((score / maxScore) * 100);
    }

    /**
     * Extract metric value from GBP insights response
     */
    private extractMetricValue(metrics: any[], metricName: string): number {
        const metric = metrics.find((m: any) => m.metric === metricName);
        if (!metric || !metric.totalValue) return 0;
        return parseInt(metric.totalValue.value || '0', 10);
    }

    /**
     * Check if GBP credentials are configured
     */
    isConfigured(): boolean {
        return !!(this.clientId && this.clientSecret);
    }
}
