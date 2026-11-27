export const localMetricsBatch1 = [
  // Category 1: Google Business Profile (GBP)
  // Subcategory: Profile Completeness
  {
    metricId: 'local_gbp_completeness_gbp_claimed',
    name: 'GBP Listing Claimed',
    module: 'local',
    category: 'Google Business Profile',
    subCategory: 'Profile Completeness',
    type: 'boolean',
    weight: 100,
    impactLevel: 'critical',
    description: 'GBP listing claimed by business.',
    whyItMatters: 'Essential for business control and visibility.'
  },
  {
    metricId: 'local_gbp_completeness_gbp_completeness_score',
    name: 'GBP Completeness Score',
    module: 'local',
    category: 'Google Business Profile',
    subCategory: 'Profile Completeness',
    type: 'score',
    weight: 90,
    impactLevel: 'high',
    description: 'How complete the GBP listing is (0–100).',
    whyItMatters: 'Complete profiles rank higher and convert better.'
  },
  {
    metricId: 'local_gbp_completeness_business_name_present',
    name: 'Business Name Present',
    module: 'local',
    category: 'Google Business Profile',
    subCategory: 'Profile Completeness',
    type: 'boolean',
    weight: 100,
    impactLevel: 'critical',
    description: 'Business name set correctly.',
    whyItMatters: 'Matches business identity.'
  },
  {
    metricId: 'local_gbp_completeness_address_present',
    name: 'Address Present',
    module: 'local',
    category: 'Google Business Profile',
    subCategory: 'Profile Completeness',
    type: 'boolean',
    weight: 100,
    impactLevel: 'critical',
    description: 'Business address filled in.',
    whyItMatters: 'Crucial for proximity-based local ranking.'
  },
  {
    metricId: 'local_gbp_completeness_phone_present',
    name: 'Phone Present',
    module: 'local',
    category: 'Google Business Profile',
    subCategory: 'Profile Completeness',
    type: 'boolean',
    weight: 95,
    impactLevel: 'high',
    description: 'Phone number set.',
    whyItMatters: 'Essential contact mechanism for customers.'
  },
  {
    metricId: 'local_gbp_completeness_website_link_present',
    name: 'Website Link Present',
    module: 'local',
    category: 'Google Business Profile',
    subCategory: 'Profile Completeness',
    type: 'boolean',
    weight: 90,
    impactLevel: 'high',
    description: 'Website URL in GBP.',
    whyItMatters: 'Directs traffic from GBP to your site.'
  },
  {
    metricId: 'local_gbp_completeness_business_hours_set',
    name: 'Business Hours Set',
    module: 'local',
    category: 'Google Business Profile',
    subCategory: 'Profile Completeness',
    type: 'boolean',
    weight: 85,
    impactLevel: 'high',
    description: 'Operating hours set.',
    whyItMatters: 'Informs customers of business availability.'
  },
  {
    metricId: 'local_gbp_completeness_business_category_set',
    name: 'Business Category Set',
    module: 'local',
    category: 'Google Business Profile',
    subCategory: 'Profile Completeness',
    type: 'boolean',
    weight: 100,
    impactLevel: 'critical',
    description: 'Primary category set.',
    whyItMatters: 'Drives relevance for local search queries.'
  }
];
