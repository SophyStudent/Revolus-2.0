export const localMetricsBatch4 = [
  // Category 4: Reviews & Reputation
  // Subcategory: Review Metrics
  {
    metricId: 'local_reviews_google_google_review_count',
    name: 'Google Review Count',
    module: 'local',
    category: 'Reviews & Reputation',
    subCategory: 'Review Metrics',
    type: 'numeric',
    weight: 90,
    impactLevel: 'critical',
    description: 'Total Google reviews.',
    whyItMatters: 'Review quantity is a major local ranking factor.'
  },
  {
    metricId: 'local_reviews_google_google_avg_rating',
    name: 'Google Average Rating',
    module: 'local',
    category: 'Reviews & Reputation',
    subCategory: 'Review Metrics',
    type: 'numeric',
    weight: 95,
    impactLevel: 'critical',
    description: 'Average star rating on Google.',
    whyItMatters: 'Rating directly impacts local pack rankings and CTR.'
  },
  {
    metricId: 'local_reviews_google_review_velocity',
    name: 'Review Velocity',
    module: 'local',
    category: 'Reviews & Reputation',
    subCategory: 'Review Metrics',
    type: 'numeric',
    weight: 85,
    impactLevel: 'high',
    description: 'New reviews per month.',
    whyItMatters: 'Fresh reviews signal active business.'
  },
  {
    metricId: 'local_reviews_google_review_response_rate',
    name: 'Review Response Rate',
    module: 'local',
    category: 'Reviews & Reputation',
    subCategory: 'Review Metrics',
    type: 'percentage',
    weight: 80,
    impactLevel: 'high',
    description: '% of reviews responded to.',
    whyItMatters: 'Responding to reviews shows customer engagement.'
  },
  {
    metricId: 'local_reviews_google_review_response_time',
    name: 'Review Response Time',
    module: 'local',
    category: 'Reviews & Reputation',
    subCategory: 'Review Metrics',
    type: 'numeric',
    weight: 75,
    impactLevel: 'medium',
    description: 'Average days to respond.',
    whyItMatters: 'Fast responses demonstrate attentiveness.'
  },
  {
    metricId: 'local_reviews_google_review_sentiment_score',
    name: 'Review Sentiment Score',
    module: 'local',
    category: 'Reviews & Reputation',
    subCategory: 'Review Metrics',
    type: 'score',
    weight: 85,
    impactLevel: 'high',
    description: 'Composite review sentiment 0–100.',
    whyItMatters: 'Sentiment reveals customer satisfaction beyond star ratings.'
  },
  // Subcategory: Cross-Platform Reviews
  {
    metricId: 'local_reviews_cross_yelp_rating',
    name: 'Yelp Rating',
    module: 'local',
    category: 'Reviews & Reputation',
    subCategory: 'Cross-Platform Reviews',
    type: 'numeric',
    weight: 80,
    impactLevel: 'high',
    description: 'Yelp average rating.',
    whyItMatters: 'Yelp is a major review platform for local businesses.'
  },
  {
    metricId: 'local_reviews_cross_yelp_review_count',
    name: 'Yelp Review Count',
    module: 'local',
    category: 'Reviews & Reputation',
    subCategory: 'Cross-Platform Reviews',
    type: 'numeric',
    weight: 75,
    impactLevel: 'medium',
    description: 'Total Yelp reviews.',
    whyItMatters: 'Yelp review volume signals business popularity.'
  },
  {
    metricId: 'local_reviews_cross_facebook_rating',
    name: 'Facebook Rating',
    module: 'local',
    category: 'Reviews & Reputation',
    subCategory: 'Cross-Platform Reviews',
    type: 'numeric',
    weight: 75,
    impactLevel: 'medium',
    description: 'Facebook rating.',
    whyItMatters: 'Facebook reviews influence social proof.'
  },
  {
    metricId: 'local_reviews_cross_tripadvisor_rating',
    name: 'TripAdvisor Rating',
    module: 'local',
    category: 'Reviews & Reputation',
    subCategory: 'Cross-Platform Reviews',
    type: 'numeric',
    weight: 70,
    impactLevel: 'medium',
    description: 'TripAdvisor rating (if applicable).',
    whyItMatters: 'Critical for hospitality and tourism businesses.'
  },
  {
    metricId: 'local_reviews_cross_review_platform_coverage',
    name: 'Review Platform Coverage',
    module: 'local',
    category: 'Reviews & Reputation',
    subCategory: 'Cross-Platform Reviews',
    type: 'numeric',
    weight: 75,
    impactLevel: 'medium',
    description: 'Number of review platforms with presence.',
    whyItMatters: 'Multi-platform presence builds comprehensive reputation.'
  },
  {
    metricId: 'local_reviews_cross_overall_reputation_score',
    name: 'Overall Reputation Score',
    module: 'local',
    category: 'Reviews & Reputation',
    subCategory: 'Cross-Platform Reviews',
    type: 'score',
    weight: 90,
    impactLevel: 'critical',
    description: 'Weighted cross-platform reputation score.',
    whyItMatters: 'Composite measure of online reputation.'
  }
];
