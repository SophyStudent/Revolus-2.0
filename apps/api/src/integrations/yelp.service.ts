import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';

export interface YelpBusiness {
    id: string;
    name: string;
    rating: number;
    reviewCount: number;
    url: string;
    phone: string;
    address: {
        address1: string;
        city: string;
        state: string;
        zipCode: string;
        country: string;
    };
    categories: string[];
    photos: string[];
    hours: any[];
    isClaimedByOwner: boolean;
}

export interface YelpReviews {
    reviews: Array<{
        id: string;
        rating: number;
        text: string;
        timeCreated: string;
        user: {
            name: string;
            imageUrl: string;
        };
    }>;
    total: number;
    possibleLanguages: string[];
}

@Injectable()
export class YelpService {
    private readonly logger = new Logger(YelpService.name);
    private readonly apiKey: string;
    private readonly baseUrl = 'https://api.yelp.com/v3';

    constructor(private configService: ConfigService) {
        this.apiKey = this.configService.get<string>('YELP_API_KEY') || '';
    }

    /**
     * Search for a business by name and location
     */
    async searchBusiness(businessName: string, location: string): Promise<YelpBusiness | null> {
        if (!this.apiKey) {
            this.logger.warn('Yelp API key not configured');
            return null;
        }

        try {
            const response = await axios.get(`${this.baseUrl}/businesses/search`, {
                headers: {
                    Authorization: `Bearer ${this.apiKey}`
                },
                params: {
                    term: businessName,
                    location: location,
                    limit: 1
                }
            });

            if (!response.data.businesses || response.data.businesses.length === 0) {
                this.logger.log(`No Yelp business found for: ${businessName}`);
                return null;
            }

            const business = response.data.businesses[0];
            return this.mapYelpBusiness(business);
        } catch (error: any) {
            this.logger.error(`Yelp business search failed: ${error.message}`);
            return null;
        }
    }

    /**
     * Get business details by Yelp business ID
     */
    async getBusinessById(businessId: string): Promise<YelpBusiness | null> {
        if (!this.apiKey) {
            this.logger.warn('Yelp API key not configured');
            return null;
        }

        try {
            const response = await axios.get(`${this.baseUrl}/businesses/${businessId}`, {
                headers: {
                    Authorization: `Bearer ${this.apiKey}`
                }
            });

            return this.mapYelpBusiness(response.data);
        } catch (error: any) {
            this.logger.error(`Yelp business details failed: ${error.message}`);
            return null;
        }
    }

    /**
     * Get reviews for a business
     */
    async getReviews(businessId: string): Promise<YelpReviews | null> {
        if (!this.apiKey) {
            this.logger.warn('Yelp API key not configured');
            return null;
        }

        try {
            const response = await axios.get(`${this.baseUrl}/businesses/${businessId}/reviews`, {
                headers: {
                    Authorization: `Bearer ${this.apiKey}`
                },
                params: {
                    limit: 50,
                    sort_by: 'yelp_sort'
                }
            });

            return {
                reviews: response.data.reviews.map((review: any) => ({
                    id: review.id,
                    rating: review.rating,
                    text: review.text,
                    timeCreated: review.time_created,
                    user: {
                        name: review.user.name,
                        imageUrl: review.user.image_url
                    }
                })),
                total: response.data.total,
                possibleLanguages: response.data.possible_languages || []
            };
        } catch (error: any) {
            this.logger.error(`Yelp reviews fetch failed: ${error.message}`);
            return null;
        }
    }

    /**
     * Map Yelp API response to our interface
     */
    private mapYelpBusiness(business: any): YelpBusiness {
        return {
            id: business.id,
            name: business.name,
            rating: business.rating || 0,
            reviewCount: business.review_count || 0,
            url: business.url,
            phone: business.phone || business.display_phone || '',
            address: {
                address1: business.location?.address1 || '',
                city: business.location?.city || '',
                state: business.location?.state || '',
                zipCode: business.location?.zip_code || '',
                country: business.location?.country || ''
            },
            categories: (business.categories || []).map((cat: any) => cat.title),
            photos: business.photos || [],
            hours: business.hours || [],
            isClaimedByOwner: business.is_claimed || false
        };
    }

    /**
     * Check if Yelp API is configured
     */
    isConfigured(): boolean {
        return !!this.apiKey;
    }
}
