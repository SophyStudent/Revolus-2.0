export const paidTrafficMetricsBatch1 = [
  // Category 1: Organic vs. Paid Coverage
  // Subcategory: Keyword Coverage
  {
    metricId: 'paid_coverage_keywords_paid_keyword_count',
    name: 'Paid Keyword Count',
    module: 'paid_traffic',
    category: 'Organic vs. Paid Coverage',
    subCategory: 'Keyword Coverage',
    type: 'numeric',
    weight: 75,
    impactLevel: 'high',
    description: 'Number of keywords bid on (estimated).',
    whyItMatters: 'Indicates breadth of paid search strategy.'
  },
  {
    metricId: 'paid_coverage_keywords_organic_keyword_count',
    name: 'Organic Keyword Count',
    module: 'paid_traffic',
    category: 'Organic vs. Paid Coverage',
    subCategory: 'Keyword Coverage',
    type: 'numeric',
    weight: 70,
    impactLevel: 'medium',
    description: 'Number of organic ranking keywords.',
    whyItMatters: 'Baseline for comparing organic vs paid coverage.'
  },
  {
    metricId: 'paid_coverage_keywords_paid_organic_overlap',
    name: 'Paid-Organic Overlap',
    module: 'paid_traffic',
    category: 'Organic vs. Paid Coverage',
    subCategory: 'Keyword Coverage',
    type: 'percentage',
    weight: 80,
    impactLevel: 'high',
    description: 'Percentage of keywords active in both paid and organic.',
    whyItMatters: 'Identifies potential cannibalization or strategic reinforcement.'
  },
  {
    metricId: 'paid_coverage_keywords_paid_only_keywords',
    name: 'Paid-Only Keywords',
    module: 'paid_traffic',
    category: 'Organic vs. Paid Coverage',
    subCategory: 'Keyword Coverage',
    type: 'numeric',
    weight: 75,
    impactLevel: 'high',
    description: 'Keywords bid on but not ranking organically.',
    whyItMatters: 'Reveals organic content gaps and paid dependency.'
  },
  {
    metricId: 'paid_coverage_keywords_organic_only_keywords',
    name: 'Organic-Only Keywords',
    module: 'paid_traffic',
    category: 'Organic vs. Paid Coverage',
    subCategory: 'Keyword Coverage',
    type: 'numeric',
    weight: 70,
    impactLevel: 'medium',
    description: 'Organic keywords with no paid coverage.',
    whyItMatters: 'Identifies opportunities to amplify organic wins with paid.'
  },
  {
    metricId: 'paid_coverage_keywords_top_paid_keywords',
    name: 'Top Paid Keywords',
    module: 'paid_traffic',
    category: 'Organic vs. Paid Coverage',
    subCategory: 'Keyword Coverage',
    type: 'categorical',
    weight: 75,
    impactLevel: 'high',
    description: 'Top 10 keywords by estimated paid traffic.',
    whyItMatters: 'Highlights highest-value paid keywords.'
  },
  // Category 2: Ad Intelligence
  // Subcategory: Ad Copy Analysis
  {
    metricId: 'paid_ads_copy_ad_copy_detected',
    name: 'Ad Copy Detected',
    module: 'paid_traffic',
    category: 'Ad Intelligence',
    subCategory: 'Ad Copy Analysis',
    type: 'boolean',
    weight: 70,
    impactLevel: 'medium',
    description: 'Competitor ads detected for target keywords.',
    whyItMatters: 'Confirms competitive paid landscape.'
  },
  {
    metricId: 'paid_ads_copy_ad_headline_quality',
    name: 'Ad Headline Quality',
    module: 'paid_traffic',
    category: 'Ad Intelligence',
    subCategory: 'Ad Copy Analysis',
    type: 'score',
    weight: 75,
    impactLevel: 'high',
    description: 'Strength of ad headlines vs best practices.',
    whyItMatters: 'Strong headlines improve CTR and Quality Score.'
  },
  {
    metricId: 'paid_ads_copy_usp_in_ad_copy',
    name: 'USP in Ad Copy',
    module: 'paid_traffic',
    category: 'Ad Intelligence',
    subCategory: 'Ad Copy Analysis',
    type: 'boolean',
    weight: 80,
    impactLevel: 'high',
    description: 'Unique Selling Proposition present in ads.',
    whyItMatters: 'USP differentiates ads and improves conversion.'
  },
  {
    metricId: 'paid_ads_copy_ad_extensions_used',
    name: 'Ad Extensions Used',
    module: 'paid_traffic',
    category: 'Ad Intelligence',
    subCategory: 'Ad Copy Analysis',
    type: 'boolean',
    weight: 75,
    impactLevel: 'high',
    description: 'Ad extensions detected.',
    whyItMatters: 'Extensions increase ad real estate and CTR.'
  },
  {
    metricId: 'paid_ads_copy_cta_clarity_score',
    name: 'CTA Clarity Score',
    module: 'paid_traffic',
    category: 'Ad Intelligence',
    subCategory: 'Ad Copy Analysis',
    type: 'score',
    weight: 80,
    impactLevel: 'high',
    description: 'Clarity and strength of call-to-action.',
    whyItMatters: 'Clear CTAs drive higher conversion rates.'
  },
  {
    metricId: 'paid_ads_copy_competitor_ad_copy_gap',
    name: 'Competitor Ad Copy Gap',
    module: 'paid_traffic',
    category: 'Ad Intelligence',
    subCategory: 'Ad Copy Analysis',
    type: 'categorical',
    weight: 75,
    impactLevel: 'medium',
    description: 'Messaging gaps vs top competitor ads.',
    whyItMatters: 'Identifies differentiation opportunities.'
  }
];
