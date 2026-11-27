export const socialMetricsBatch5 = [
  // Category 6: Open Graph & Social Integration
  // Subcategory: Technical Social SEO
  {
    metricId: 'social_technical_og_open_graph_tags_present',
    name: 'Open Graph Tags Present',
    module: 'social',
    category: 'Open Graph & Social Integration',
    subCategory: 'Technical Social SEO',
    type: 'boolean',
    weight: 85,
    impactLevel: 'high',
    description: 'Checks if Open Graph tags are implemented.',
    whyItMatters: 'OG tags control how content appears when shared on social media.'
  },
  {
    metricId: 'social_technical_og_og_title_present',
    name: 'OG Title Present',
    module: 'social',
    category: 'Open Graph & Social Integration',
    subCategory: 'Technical Social SEO',
    type: 'boolean',
    weight: 90,
    impactLevel: 'critical',
    description: 'Checks if og:title tag is present.',
    whyItMatters: 'OG Title is crucial for social sharing accuracy.'
  },
  {
    metricId: 'social_technical_og_og_description_present',
    name: 'OG Description Present',
    module: 'social',
    category: 'Open Graph & Social Integration',
    subCategory: 'Technical Social SEO',
    type: 'boolean',
    weight: 85,
    impactLevel: 'high',
    description: 'Checks if og:description tag is present.',
    whyItMatters: 'OG Description provides a compelling snippet for social shares.'
  },
  {
    metricId: 'social_technical_og_og_image_present',
    name: 'OG Image Present',
    module: 'social',
    category: 'Open Graph & Social Integration',
    subCategory: 'Technical Social SEO',
    type: 'boolean',
    weight: 80,
    impactLevel: 'high',
    description: 'Checks if og:image tag is present.',
    whyItMatters: 'OG Image is vital for visual appeal in social shares.'
  },
  {
    metricId: 'social_technical_og_twitter_card_present',
    name: 'Twitter Card Tags Present',
    module: 'social',
    category: 'Open Graph & Social Integration',
    subCategory: 'Technical Social SEO',
    type: 'boolean',
    weight: 75,
    impactLevel: 'high',
    description: 'Checks if Twitter Card tags are present.',
    whyItMatters: 'Twitter Cards optimize content display on Twitter.'
  },
  {
    metricId: 'social_technical_og_twitter_card_type',
    name: 'Twitter Card Type',
    module: 'social',
    category: 'Open Graph & Social Integration',
    subCategory: 'Technical Social SEO',
    type: 'categorical',
    weight: 70,
    impactLevel: 'medium',
    description: 'Type of Twitter card used (e.g., summary, summary_large_image).',
    whyItMatters: 'Card type affects visual presentation on Twitter.'
  },
  {
    metricId: 'social_technical_og_og_url_matches_canonical',
    name: 'OG URL Matches Canonical',
    module: 'social',
    category: 'Open Graph & Social Integration',
    subCategory: 'Technical Social SEO',
    type: 'boolean',
    weight: 80,
    impactLevel: 'high',
    description: 'Checks if og:url matches canonical URL.',
    whyItMatters: 'Ensures correct URL is used in social shares.'
  },
  {
    metricId: 'social_technical_og_og_image_dimensions',
    name: 'OG Image Dimensions Correct',
    module: 'social',
    category: 'Open Graph & Social Integration',
    subCategory: 'Technical Social SEO',
    type: 'boolean',
    weight: 75,
    impactLevel: 'high',
    description: 'Checks if OG image meets size requirements.',
    whyItMatters: 'Correct dimensions ensure proper display across platforms.'
  },
  // Category 7: Brand Mentions & Sentiment (continued for completeness of categories)
  // Subcategory: Sentiment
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
  }
];
