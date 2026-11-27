export const paidTrafficMetricsBatch3 = [
  // Category 5: SERP Feature Coverage
  // Subcategory: SERP Presence
  {
    metricId: 'paid_serp_shopping_ads_detected',
    name: 'Shopping Ads Detected',
    module: 'paid_traffic',
    category: 'SERP Feature Coverage',
    subCategory: 'SERP Presence',
    type: 'boolean',
    weight: 80,
    impactLevel: 'high',
    description: 'Google Shopping ads appearing for product keywords.',
    whyItMatters: 'Shopping ads dominate e-commerce SERP real estate.'
  },
  {
    metricId: 'paid_serp_local_service_ads_detected',
    name: 'Local Service Ads Detected',
    module: 'paid_traffic',
    category: 'SERP Feature Coverage',
    subCategory: 'SERP Presence',
    type: 'boolean',
    weight: 75,
    impactLevel: 'high',
    description: 'Local Service Ads detected.',
    whyItMatters: 'LSAs appear above traditional paid ads for local services.'
  },
  {
    metricId: 'paid_serp_pmax_campaigns_detected',
    name: 'Performance Max Campaigns Detected',
    module: 'paid_traffic',
    category: 'SERP Feature Coverage',
    subCategory: 'SERP Presence',
    type: 'boolean',
    weight: 70,
    impactLevel: 'medium',
    description: 'Performance Max campaigns evident.',
    whyItMatters: 'PMax campaigns indicate advanced paid strategy.'
  },
  {
    metricId: 'paid_serp_paid_serp_coverage_score',
    name: 'Paid SERP Coverage Score',
    module: 'paid_traffic',
    category: 'SERP Feature Coverage',
    subCategory: 'SERP Presence',
    type: 'score',
    weight: 85,
    impactLevel: 'high',
    description: 'Composite paid SERP presence score.',
    whyItMatters: 'Overall measure of paid visibility across SERP features.'
  },
  {
    metricId: 'paid_serp_impression_share_estimate',
    name: 'Impression Share Estimate',
    module: 'paid_traffic',
    category: 'SERP Feature Coverage',
    subCategory: 'SERP Presence',
    type: 'percentage',
    weight: 90,
    impactLevel: 'critical',
    description: 'Estimated impression share for category.',
    whyItMatters: 'Impression share indicates paid market dominance.'
  }
];
