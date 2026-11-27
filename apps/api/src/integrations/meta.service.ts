import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';

export interface MetaProfile {
  platform: 'facebook' | 'instagram';
  id: string;
  username?: string;
  name?: string;
  followers_count?: number;
  following_count?: number;
  media_count?: number;
  biography?: string;
  website?: string;
  profile_picture_url?: string;
  is_verified?: boolean;
  is_business_account?: boolean;
}

export interface MetaEngagementMetrics {
  avg_likes: number;
  avg_comments: number;
  avg_shares: number;
  engagement_rate: number;
  recent_posts_analyzed: number;
}

export interface MetaAudienceMetrics {
  // Profile completeness
  profile_completeness_score: number;
  website_link_in_bio: boolean;
  profile_photo_present: boolean;
  cover_photo_present: boolean;
  bio_keyword_alignment: boolean;
  contact_info_present: boolean;

  // Follower metrics
  total_follower_count: number;
  instagram_followers: number;
  facebook_followers: number;
  follower_growth_rate: number;

  // Engagement metrics
  avg_post_reach: number;
  avg_impressions_per_post: number;
  engagement_rate: number;
  avg_likes: number;
  avg_comments: number;
  avg_shares: number;
  avg_saves: number;

  // Profile data
  profiles: MetaProfile[];
}

@Injectable()
export class MetaService {
  private readonly logger = new Logger(MetaService.name);
  private readonly accessToken: string;
  private readonly apiVersion = 'v18.0';
  private readonly baseUrl = `https://graph.facebook.com/${this.apiVersion}`;

  constructor() {
    this.accessToken = process.env.META_ACCESS_TOKEN || '';
    if (!this.accessToken) {
      this.logger.warn(
        'Meta API access token not configured. Service will return empty results.',
      );
    }
  }

  /**
   * Get Facebook Page metrics
   */
  async getFacebookPageMetrics(pageId: string): Promise<MetaProfile> {
    try {
      this.logger.log(`Fetching Facebook page metrics for: ${pageId}`);

      if (!this.accessToken) {
        throw new Error('Meta API access token not configured');
      }

      const response = await axios.get(`${this.baseUrl}/${pageId}`, {
        params: {
          fields:
            'id,name,username,followers_count,fan_count,about,website,picture,is_verified,category',
          access_token: this.accessToken,
        },
        timeout: 10000,
      });

      const data = response.data;

      return {
        platform: 'facebook',
        id: data.id,
        username: data.username,
        name: data.name,
        followers_count: data.fan_count || data.followers_count || 0,
        biography: data.about,
        website: data.website,
        profile_picture_url: data.picture?.data?.url,
        is_verified: data.is_verified,
        is_business_account: !!data.category,
      };
    } catch (error) {
      this.logger.error(
        `Error fetching Facebook page metrics: ${error.message}`,
      );
      throw error;
    }
  }

  /**
   * Get Instagram Business Account metrics
   */
  async getInstagramAccountMetrics(
    instagramBusinessAccountId: string,
  ): Promise<MetaProfile> {
    try {
      this.logger.log(
        `Fetching Instagram account metrics for: ${instagramBusinessAccountId}`,
      );

      if (!this.accessToken) {
        throw new Error('Meta API access token not configured');
      }

      const response = await axios.get(
        `${this.baseUrl}/${instagramBusinessAccountId}`,
        {
          params: {
            fields:
              'id,username,name,biography,website,profile_picture_url,followers_count,follows_count,media_count,ig_id',
            access_token: this.accessToken,
          },
          timeout: 10000,
        },
      );

      const data = response.data;

      return {
        platform: 'instagram',
        id: data.id,
        username: data.username,
        name: data.name,
        followers_count: data.followers_count || 0,
        following_count: data.follows_count || 0,
        media_count: data.media_count || 0,
        biography: data.biography,
        website: data.website,
        profile_picture_url: data.profile_picture_url,
        is_business_account: true,
      };
    } catch (error) {
      this.logger.error(
        `Error fetching Instagram account metrics: ${error.message}`,
      );
      throw error;
    }
  }

  /**
   * Get Instagram engagement metrics from recent posts
   */
  async getInstagramEngagementMetrics(
    instagramBusinessAccountId: string,
  ): Promise<MetaEngagementMetrics> {
    try {
      this.logger.log(
        `Fetching Instagram engagement metrics for: ${instagramBusinessAccountId}`,
      );

      if (!this.accessToken) {
        throw new Error('Meta API access token not configured');
      }

      // Get recent media
      const mediaResponse = await axios.get(
        `${this.baseUrl}/${instagramBusinessAccountId}/media`,
        {
          params: {
            fields: 'id,like_count,comments_count,timestamp',
            limit: 25,
            access_token: this.accessToken,
          },
          timeout: 10000,
        },
      );

      const posts = mediaResponse.data.data || [];

      if (posts.length === 0) {
        return {
          avg_likes: 0,
          avg_comments: 0,
          avg_shares: 0,
          engagement_rate: 0,
          recent_posts_analyzed: 0,
        };
      }

      const totalLikes = posts.reduce(
        (sum: number, post: any) => sum + (post.like_count || 0),
        0,
      );
      const totalComments = posts.reduce(
        (sum: number, post: any) => sum + (post.comments_count || 0),
        0,
      );

      const avgLikes = totalLikes / posts.length;
      const avgComments = totalComments / posts.length;

      // Get follower count for engagement rate calculation
      const profileData = await this.getInstagramAccountMetrics(
        instagramBusinessAccountId,
      );
      const followers = profileData.followers_count || 1;

      const engagementRate =
        ((avgLikes + avgComments) / followers) * 100;

      return {
        avg_likes: Math.round(avgLikes),
        avg_comments: Math.round(avgComments),
        avg_shares: 0, // Instagram API doesn't provide share count
        engagement_rate: parseFloat(engagementRate.toFixed(2)),
        recent_posts_analyzed: posts.length,
      };
    } catch (error) {
      this.logger.error(
        `Error fetching Instagram engagement metrics: ${error.message}`,
      );
      throw error;
    }
  }

  /**
   * Get comprehensive audience metrics for both platforms
   */
  async getAudienceMetrics(
    facebookPageId?: string,
    instagramBusinessAccountId?: string,
  ): Promise<MetaAudienceMetrics> {
    try {
      const profiles: MetaProfile[] = [];
      let totalFollowers = 0;
      let instagramFollowers = 0;
      let facebookFollowers = 0;

      // Fetch Facebook metrics
      if (facebookPageId && this.accessToken) {
        try {
          const fbProfile = await this.getFacebookPageMetrics(facebookPageId);
          profiles.push(fbProfile);
          facebookFollowers = fbProfile.followers_count || 0;
          totalFollowers += facebookFollowers;
        } catch (error) {
          this.logger.warn(`Failed to fetch Facebook metrics: ${error.message}`);
        }
      }

      // Fetch Instagram metrics
      let instagramEngagement: MetaEngagementMetrics | null = null;
      if (instagramBusinessAccountId && this.accessToken) {
        try {
          const igProfile = await this.getInstagramAccountMetrics(
            instagramBusinessAccountId,
          );
          profiles.push(igProfile);
          instagramFollowers = igProfile.followers_count || 0;
          totalFollowers += instagramFollowers;

          instagramEngagement = await this.getInstagramEngagementMetrics(
            instagramBusinessAccountId,
          );
        } catch (error) {
          this.logger.warn(`Failed to fetch Instagram metrics: ${error.message}`);
        }
      }

      // Calculate profile completeness
      const profileCompletenessScore = this.calculateProfileCompleteness(profiles);

      return {
        profile_completeness_score: profileCompletenessScore,
        website_link_in_bio: profiles.some((p) => !!p.website),
        profile_photo_present: profiles.some((p) => !!p.profile_picture_url),
        cover_photo_present: false, // Requires additional API call
        bio_keyword_alignment: profiles.some((p) => !!p.biography),
        contact_info_present: profiles.some((p) => !!p.website),

        total_follower_count: totalFollowers,
        instagram_followers: instagramFollowers,
        facebook_followers: facebookFollowers,
        follower_growth_rate: 0, // Requires historical data

        avg_post_reach: 0, // Requires insights API
        avg_impressions_per_post: 0, // Requires insights API
        engagement_rate: instagramEngagement?.engagement_rate || 0,
        avg_likes: instagramEngagement?.avg_likes || 0,
        avg_comments: instagramEngagement?.avg_comments || 0,
        avg_shares: 0,
        avg_saves: 0, // Requires insights API

        profiles,
      };
    } catch (error) {
      this.logger.error(`Error fetching audience metrics: ${error.message}`);
      return this.getDefaultAudienceMetrics();
    }
  }

  private calculateProfileCompleteness(profiles: MetaProfile[]): number {
    if (profiles.length === 0) return 0;

    let totalScore = 0;
    profiles.forEach((profile) => {
      let score = 0;
      if (profile.name) score += 20;
      if (profile.username) score += 20;
      if (profile.biography) score += 20;
      if (profile.website) score += 20;
      if (profile.profile_picture_url) score += 20;
      totalScore += score;
    });

    return Math.round(totalScore / profiles.length);
  }

  private getDefaultAudienceMetrics(): MetaAudienceMetrics {
    return {
      profile_completeness_score: 0,
      website_link_in_bio: false,
      profile_photo_present: false,
      cover_photo_present: false,
      bio_keyword_alignment: false,
      contact_info_present: false,
      total_follower_count: 0,
      instagram_followers: 0,
      facebook_followers: 0,
      follower_growth_rate: 0,
      avg_post_reach: 0,
      avg_impressions_per_post: 0,
      engagement_rate: 0,
      avg_likes: 0,
      avg_comments: 0,
      avg_shares: 0,
      avg_saves: 0,
      profiles: [],
    };
  }
}
