# Meta Graph API Integration - Setup Guide

## Overview
Task 23 implements Facebook and Instagram audience metrics via Meta Graph API.

## Required Setup

### 1. Create Meta App
1. Go to https://developers.facebook.com/apps
2. Click "Create App"
3. Select "Business" type
4. Fill in app details and create

### 2. Get Access Token
**For Testing (Short-lived):**
1. Go to Graph API Explorer: https://developers.facebook.com/tools/explorer
2. Select your app
3. Generate User Access Token with permissions:
   - `pages_read_engagement`
   - `pages_show_list`
   - `instagram_basic`
   - `instagram_manage_insights`

**For Production (Long-lived):**
1. Exchange short-lived token for long-lived token
2. Use OAuth flow for user authorization
3. Store tokens securely

### 3. Get Page/Account IDs

**Facebook Page ID:**
```bash
curl "https://graph.facebook.com/v18.0/me/accounts?access_token=YOUR_TOKEN"
```

**Instagram Business Account ID:**
```bash
curl "https://graph.facebook.com/v18.0/{PAGE_ID}?fields=instagram_business_account&access_token=YOUR_TOKEN"
```

### 4. Configure Environment Variable
Add to `.env`:
```
META_ACCESS_TOKEN=your_access_token_here
```

---

## API Endpoints

### Get Meta Audience Metrics
```bash
GET /scan/meta-audience?facebookPageId=123&instagramBusinessAccountId=456
```

**Response:**
```json
{
  "profile_completeness_score": 80,
  "website_link_in_bio": true,
  "profile_photo_present": true,
  "cover_photo_present": false,
  "bio_keyword_alignment": true,
  "contact_info_present": true,
  
  "total_follower_count": 15000,
  "instagram_followers": 10000,
  "facebook_followers": 5000,
  "follower_growth_rate": 0,
  
  "avg_post_reach": 0,
  "avg_impressions_per_post": 0,
  "engagement_rate": 3.5,
  "avg_likes": 300,
  "avg_comments": 50,
  "avg_shares": 0,
  "avg_saves": 0,
  
  "profiles": [
    {
      "platform": "instagram",
      "id": "17841400008460056",
      "username": "nike",
      "name": "Nike",
      "followers_count": 10000,
      "following_count": 500,
      "media_count": 1200,
      "biography": "Just Do It",
      "website": "https://nike.com",
      "profile_picture_url": "https://...",
      "is_business_account": true
    },
    {
      "platform": "facebook",
      "id": "123456789",
      "username": "nike",
      "name": "Nike",
      "followers_count": 5000,
      "biography": "Just Do It",
      "website": "https://nike.com",
      "profile_picture_url": "https://...",
      "is_verified": true,
      "is_business_account": true
    }
  ]
}
```

---

## Metrics Covered (15 total)

### Profile Quality (5 metrics)
- `profile_completeness_score` - Calculated score 0-100
- `website_link_in_bio` - Boolean
- `profile_photo_present` - Boolean
- `bio_keyword_alignment` - Boolean (bio exists)
- `contact_info_present` - Boolean

### Audience (3 metrics)
- `total_follower_count` - Sum across platforms
- `instagram_followers` - Instagram count
- `facebook_followers` - Facebook count

### Engagement (7 metrics)
- `engagement_rate` - (Likes + Comments) / Followers * 100
- `avg_likes` - Average likes per post
- `avg_comments` - Average comments per post
- `avg_shares` - Placeholder (not available)
- `avg_saves` - Placeholder (requires insights API)
- `avg_post_reach` - Placeholder (requires insights API)
- `avg_impressions_per_post` - Placeholder (requires insights API)

---

## Limitations

### API Restrictions
- **Instagram:** Only works with Business/Creator accounts
- **Facebook:** Requires page admin access
- **Rate Limits:** 200 calls per hour per user token
- **Insights:** Requires additional permissions for reach/impressions

### Not Implemented (Requires OAuth Flow)
- User authentication
- Token refresh
- Long-lived token generation
- Multi-user support

### Metrics Not Available
- `follower_growth_rate` - Requires historical data storage
- `avg_post_reach` - Requires insights API permission
- `avg_impressions_per_post` - Requires insights API permission
- `avg_saves` - Requires insights API permission
- `avg_shares` - Not exposed by Instagram API
- `cover_photo_present` - Requires additional API call

---

## Testing Without API Credentials

If `META_ACCESS_TOKEN` is not set, the service will:
- Log a warning on startup
- Return empty/zero values for all metrics
- Not crash the application

---

## Next Steps for Production

1. **Implement OAuth Flow:**
   - Add login with Facebook button
   - Store user tokens in database
   - Implement token refresh logic

2. **Add Webhook Listeners:**
   - Real-time follower updates
   - New post notifications
   - Engagement updates

3. **Historical Data Tracking:**
   - Store daily follower counts
   - Calculate growth rates
   - Track engagement trends

4. **Additional Platforms:**
   - LinkedIn API (separate implementation)
   - YouTube Data API (separate implementation)
   - Twitter/X API v2 (separate implementation)
   - TikTok API (separate implementation)

---

## Resources

- [Meta Graph API Docs](https://developers.facebook.com/docs/graph-api)
- [Instagram Basic Display API](https://developers.facebook.com/docs/instagram-basic-display-api)
- [Instagram Graph API](https://developers.facebook.com/docs/instagram-api)
- [Facebook Pages API](https://developers.facebook.com/docs/pages)
