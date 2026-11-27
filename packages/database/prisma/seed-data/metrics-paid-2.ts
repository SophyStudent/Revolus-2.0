export const paidTrafficMetricsBatch2 = [
  // Category 2: Ad Intelligence (continued)
  // Subcategory: Landing Page Quality
  {
    metricId: 'paid_ads_landing_landing_page_relevance',
    name: 'Landing Page Relevance',
    module: 'paid_traffic',
    category: 'Ad Intelligence',
    subCategory: 'Landing Page Quality',
    type: 'score',
    weight: 85,
    impactLevel: 'high',
    description: 'Ad-to-landing-page message match.',
    whyItMatters: 'Message match improves Quality Score and conversion rates.'
  },
  {
    metricId: 'paid_ads_landing_landing_page_speed',
    name: 'Landing Page Speed',
    module: 'paid_traffic',
    category: 'Ad Intelligence',
    subCategory: 'Landing Page Quality',
    type: 'score',
    weight: 80,
    impactLevel: 'high',
    description: 'PageSpeed score of primary landing pages.',
    whyItMatters: 'Fast landing pages reduce bounce and improve conversion.'
  },
  {
    metricId: 'paid_ads_landing_landing_page_mobile_score',
    name: 'Landing Page Mobile Score',
    module: 'paid_traffic',
    category: 'Ad Intelligence',
    subCategory: 'Landing Page Quality',
    type: 'score',
    weight: 85,
    impactLevel: 'high',
    description: 'Mobile usability of landing pages.',
    whyItMatters: 'Most paid traffic comes from mobile devices.'
  },
  {
    metricId: 'paid_ads_landing_landing_page_conversion_elements',
    name: 'Landing Page Conversion Elements',
    module: 'paid_traffic',
    category: 'Ad Intelligence',
    subCategory: 'Landing Page Quality',
    type: 'boolean',
    weight: 80,
    impactLevel: 'high',
    description: 'Clear CTA, form, trust signals present.',
    whyItMatters: 'Conversion elements directly impact ROI.'
  },
  // Category 3: Cost & Efficiency Metrics
  // Subcategory: CPC & Budget Intelligence
  {
    metricId: 'paid_efficiency_cpc_avg_cpc_estimate',
    name: 'Average CPC Estimate',
    module: 'paid_traffic',
    category: 'Cost & Efficiency Metrics',
    subCategory: 'CPC & Budget Intelligence',
    type: 'numeric',
    weight: 85,
    impactLevel: 'high',
    description: 'Average estimated CPC for target keywords.',
    whyItMatters: 'CPC determines budget requirements and ROI potential.'
  },
  {
    metricId: 'paid_efficiency_cpc_high_cpc_keyword_count',
    name: 'High CPC Keyword Count',
    module: 'paid_traffic',
    category: 'Cost & Efficiency Metrics',
    subCategory: 'CPC & Budget Intelligence',
    type: 'numeric',
    weight: 75,
    impactLevel: 'medium',
    description: 'Number of keywords with CPC > $5.',
    whyItMatters: 'High CPC keywords require strong organic presence to reduce costs.'
  },
  {
    metricId: 'paid_efficiency_cpc_low_cpc_opportunity_count',
    name: 'Low CPC Opportunity Count',
    module: 'paid_traffic',
    category: 'Cost & Efficiency Metrics',
    subCategory: 'CPC & Budget Intelligence',
    type: 'numeric',
    weight: 80,
    impactLevel: 'high',
    description: 'High-value, low-competition keywords.',
    whyItMatters: 'Low CPC opportunities maximize ROI.'
  },
  {
    metricId: 'paid_efficiency_cpc_competitor_ad_spend_estimate',
    name: 'Competitor Ad Spend Estimate',
    module: 'paid_traffic',
    category: 'Cost & Efficiency Metrics',
    subCategory: 'CPC & Budget Intelligence',
    type: 'numeric',
    weight: 75,
    impactLevel: 'medium',
    description: 'Estimated monthly competitor ad spend.',
    whyItMatters: 'Competitor spend indicates market competitiveness.'
  },
  {
    metricId: 'paid_efficiency_cpc_domain_ad_spend_estimate',
    name: 'Domain Ad Spend Estimate',
    module: 'paid_traffic',
    category: 'Cost & Efficiency Metrics',
    subCategory: 'CPC & Budget Intelligence',
    type: 'numeric',
    weight: 70,
    impactLevel: 'medium',
    description: 'Estimated own ad spend (if detectable).',
    whyItMatters: 'Tracks paid investment levels.'
  },
  // Category 4: Competitor Paid Strategy
  // Subcategory: Competitor Ads
  {
    metricId: 'paid_competitor_ads_competitor_paid_keyword_count',
    name: 'Competitor Paid Keyword Count',
    module: 'paid_traffic',
    category: 'Competitor Paid Strategy',
    subCategory: 'Competitor Ads',
    type: 'numeric',
    weight: 75,
    impactLevel: 'high',
    description: 'Number of keywords top competitors bid on.',
    whyItMatters: 'Reveals competitor paid strategy breadth.'
  },
  {
    metricId: 'paid_competitor_ads_shared_paid_keywords',
    name: 'Shared Paid Keywords',
    module: 'paid_traffic',
    category: 'Competitor Paid Strategy',
    subCategory: 'Competitor Ads',
    type: 'numeric',
    weight: 80,
    impactLevel: 'high',
    description: 'Keywords where both you and competitors bid.',
    whyItMatters: 'Identifies direct competitive battlegrounds.'
  },
  {
    metricId: 'paid_competitor_ads_competitor_exclusive_keywords',
    name: 'Competitor Exclusive Keywords',
    module: 'paid_traffic',
    category: 'Competitor Paid Strategy',
    subCategory: 'Competitor Ads',
    type: 'numeric',
    weight: 85,
    impactLevel: 'high',
    description: 'Keywords competitors bid on but you don\'t.',
    whyItMatters: 'Uncovers missed paid opportunities.'
  },
  {
    metricId: 'paid_competitor_ads_top_competitor_by_ad_spend',
    name: 'Top Competitor by Ad Spend',
    module: 'paid_traffic',
    category: 'Competitor Paid Strategy',
    subCategory: 'Competitor Ads',
    type: 'categorical',
    weight: 70,
    impactLevel: 'medium',
    description: 'Competitor with highest estimated paid spend.',
    whyItMatters: 'Identifies dominant paid competitor.'
  },
  {
    metricId: 'paid_competitor_ads_competitor_ad_copy_themes',
    name: 'Competitor Ad Copy Themes',
    module: 'paid_traffic',
    category: 'Competitor Paid Strategy',
    subCategory: 'Competitor Ads',
    type: 'categorical',
    weight: 75,
    impactLevel: 'medium',
    description: 'Recurring themes in competitor ads.',
    whyItMatters: 'Reveals competitor messaging strategies.'
  }
];
