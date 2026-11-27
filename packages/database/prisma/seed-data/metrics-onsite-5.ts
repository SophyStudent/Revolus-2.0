export const onsiteMetricsBatch5 = [
  {
    metricId: 'onsite_visibility_paid_traffic',
    name: 'Paid Traffic Signal',
    module: 'onsite',
    category: 'Visibility',
    subCategory: 'Traffic',
    type: 'numeric',
    weight: 40,
    impactLevel: 'low',
    description: 'Detects presence of paid traffic campaigns.',
    whyItMatters: 'Indicates investment in paid acquisition channels.'
  },
  {
    metricId: 'onsite_visibility_keyword_rankings',
    name: 'Keyword Rankings',
    module: 'onsite',
    category: 'Visibility',
    subCategory: 'Rankings',
    type: 'numeric',
    weight: 85,
    impactLevel: 'high',
    description: 'Tracks keyword ranking positions.',
    whyItMatters: 'Direct indicator of organic search visibility.'
  },
  {
    metricId: 'onsite_visibility_serp_simulation',
    name: 'SERP Simulation',
    module: 'onsite',
    category: 'Visibility',
    subCategory: 'SERP',
    type: 'categorical',
    weight: 60,
    impactLevel: 'medium',
    description: 'Simulates how the page appears in search results.',
    whyItMatters: 'Helps optimize title and description for click-through rate.'
  }
];
