export const socialMetricsBatch4 = [
  // Category 4: Brand Mentions & Sentiment
  // Subcategory: Mentions
  {
    metricId: 'social_brand_mentions_total_mention_count',
    name: 'Total Brand Mentions',
    module: 'social',
    category: 'Brand Mentions & Sentiment',
    subCategory: 'Mentions',
    type: 'numeric',
    weight: 80,
    impactLevel: 'high',
    description: 'Total brand mentions tracked.',
    whyItMatters: 'Mentions indicate brand awareness and online chatter.'
  },
  {
    metricId: 'social_brand_mentions_brand_mention_growth',
    name: 'Brand Mention Growth',
    module: 'social',
    category: 'Brand Mentions & Sentiment',
    subCategory: 'Mentions',
    type: 'percentage',
    weight: 75,
    impactLevel: 'medium',
    description: 'Month-over-month mention growth.',
    whyItMatters: 'Growth shows increasing brand relevance and market interest.'
  },
  {
    metricId: 'social_brand_mentions_unlinked_mention_count',
    name: 'Unlinked Mention Count',
    module: 'social',
    category: 'Brand Mentions & Sentiment',
    subCategory: 'Mentions',
    type: 'numeric',
    weight: 70,
    impactLevel: 'medium',
    description: 'Mentions without backlinks.',
    whyItMatters: 'Identifies opportunities to convert brand mentions into valuable backlinks.'
  },
  {
    metricId: 'social_brand_mentions_competitor_mention_ratio',
    name: 'Competitor Mention Ratio',
    module: 'social',
    category: 'Brand Mentions & Sentiment',
    subCategory: 'Mentions',
    type: 'percentage',
    weight: 75,
    impactLevel: 'medium',
    description: 'Your mentions vs top 3 competitors.',
    whyItMatters: 'Measures competitive brand authority.'
  },
  // Subcategory: Sentiment
  {
    metricId: 'social_brand_sentiment_positive_sentiment_rate',
    name: 'Positive Sentiment Rate',
    module: 'social',
    category: 'Brand Mentions & Sentiment',
    subCategory: 'Sentiment',
    type: 'percentage',
    weight: 85,
    impactLevel: 'high',
    description: 'Percentage of positive brand mentions.',
    whyItMatters: 'Positive sentiment builds trust and brand loyalty.'
  },
  {
    metricId: 'social_brand_sentiment_negative_sentiment_rate',
    name: 'Negative Sentiment Rate',
    module: 'social',
    category: 'Brand Mentions & Sentiment',
    subCategory: 'Sentiment',
    type: 'percentage',
    weight: 85,
    impactLevel: 'high',
    description: 'Percentage of negative brand mentions.',
    whyItMatters: 'Negative sentiment requires immediate attention and crisis management.'
  },
  {
    metricId: 'social_brand_sentiment_neutral_sentiment_rate',
    name: 'Neutral Sentiment Rate',
    module: 'social',
    category: 'Brand Mentions & Sentiment',
    subCategory: 'Sentiment',
    type: 'percentage',
    weight: 60,
    impactLevel: 'low',
    description: 'Percentage of neutral brand mentions.',
    whyItMatters: 'Provides context on neutral brand awareness.'
  },
  {
    metricId: 'social_brand_sentiment_net_sentiment_score',
    name: 'Net Sentiment Score',
    module: 'social',
    category: 'Brand Mentions & Sentiment',
    subCategory: 'Sentiment',
    type: 'score',
    weight: 90,
    impactLevel: 'critical',
    description: 'Overall brand sentiment score.',
    whyItMatters: 'Single source-of-truth for brand perception.'
  },
  // Category 5: Social-to-Website Signals
  // Subcategory: Traffic from Social
  {
    metricId: 'social_traffic_referral_social_referral_traffic',
    name: 'Social Referral Traffic',
    module: 'social',
    category: 'Social-to-Website Signals',
    subCategory: 'Traffic from Social',
    type: 'numeric',
    weight: 85,
    impactLevel: 'high',
    description: 'Website sessions from social platforms.',
    whyItMatters: 'Direct attribution of social ROI.'
  },
  {
    metricId: 'social_traffic_referral_social_referral_ctr',
    name: 'Social Referral CTR',
    module: 'social',
    category: 'Social-to-Website Signals',
    subCategory: 'Traffic from Social',
    type: 'percentage',
    weight: 80,
    impactLevel: 'high',
    description: 'Click rate from social posts.',
    whyItMatters: 'Efficiency of driving traffic from social to website.'
  },
  {
    metricId: 'social_traffic_referral_top_social_traffic_source',
    name: 'Top Social Traffic Source',
    module: 'social',
    category: 'Social-to-Website Signals',
    subCategory: 'Traffic from Social',
    type: 'categorical',
    weight: 70,
    impactLevel: 'medium',
    description: 'Platform driving most traffic.',
    whyItMatters: 'Optimizes resource allocation for channel-specific strategies.'
  },
  {
    metricId: 'social_traffic_referral_social_bounce_rate',
    name: 'Social Referral Bounce Rate',
    module: 'social',
    category: 'Social-to-Website Signals',
    subCategory: 'Traffic from Social',
    type: 'percentage',
    weight: 75,
    impactLevel: 'medium',
    description: 'Bounce rate from social visitors.',
    whyItMatters: 'Quality of traffic arriving from social.'
  },
  {
    metricId: 'social_traffic_referral_social_conversion_rate',
    name: 'Social Referral Conversion Rate',
    module: 'social',
    category: 'Social-to-Website Signals',
    subCategory: 'Traffic from Social',
    type: 'percentage',
    weight: 90,
    impactLevel: 'critical',
    description: 'Conversions from social traffic.',
    whyItMatters: 'Core business value attribution.'
  }
];
