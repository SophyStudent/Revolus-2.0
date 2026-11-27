export const localMetricsBatch3 = [
  // Category 2: NAP Consistency
  // Subcategory: NAP Accuracy
  {
    metricId: 'local_nap_consistency_nap_consistency_score',
    name: 'NAP Consistency Score',
    module: 'local',
    category: 'NAP Consistency',
    subCategory: 'NAP Accuracy',
    type: 'score',
    weight: 95,
    impactLevel: 'critical',
    description: 'Overall NAP consistency 0–100.',
    whyItMatters: 'NAP consistency is a core local ranking factor.'
  },
  {
    metricId: 'local_nap_consistency_name_consistency',
    name: 'Name Consistency',
    module: 'local',
    category: 'NAP Consistency',
    subCategory: 'NAP Accuracy',
    type: 'boolean',
    weight: 90,
    impactLevel: 'high',
    description: 'Business name identical across all sources.',
    whyItMatters: 'Name variations confuse search engines and customers.'
  },
  {
    metricId: 'local_nap_consistency_address_consistency',
    name: 'Address Consistency',
    module: 'local',
    category: 'NAP Consistency',
    subCategory: 'NAP Accuracy',
    type: 'boolean',
    weight: 95,
    impactLevel: 'critical',
    description: 'Address identical across all sources.',
    whyItMatters: 'Address inconsistencies harm local rankings.'
  },
  {
    metricId: 'local_nap_consistency_phone_consistency',
    name: 'Phone Consistency',
    module: 'local',
    category: 'NAP Consistency',
    subCategory: 'NAP Accuracy',
    type: 'boolean',
    weight: 90,
    impactLevel: 'high',
    description: 'Phone number identical across all sources.',
    whyItMatters: 'Phone inconsistencies reduce trust signals.'
  },
  {
    metricId: 'local_nap_consistency_website_consistency',
    name: 'Website Consistency',
    module: 'local',
    category: 'NAP Consistency',
    subCategory: 'NAP Accuracy',
    type: 'boolean',
    weight: 85,
    impactLevel: 'high',
    description: 'Website URL consistent across citations.',
    whyItMatters: 'URL consistency reinforces brand identity.'
  },
  {
    metricId: 'local_nap_consistency_nap_errors_detected',
    name: 'NAP Errors Detected',
    module: 'local',
    category: 'NAP Consistency',
    subCategory: 'NAP Accuracy',
    type: 'numeric',
    weight: 90,
    impactLevel: 'high',
    description: 'Number of NAP inconsistencies found.',
    whyItMatters: 'Quantifies cleanup work required.'
  },
  {
    metricId: 'local_nap_consistency_duplicate_listings_detected',
    name: 'Duplicate Listings Detected',
    module: 'local',
    category: 'NAP Consistency',
    subCategory: 'NAP Accuracy',
    type: 'numeric',
    weight: 85,
    impactLevel: 'high',
    description: 'Duplicate GBP/citation listings found.',
    whyItMatters: 'Duplicates dilute authority and confuse customers.'
  },
  // Category 3: Citation Building
  // Subcategory: Citation Quantity & Quality
  {
    metricId: 'local_citation_quantity_total_citations',
    name: 'Total Citations',
    module: 'local',
    category: 'Citation Building',
    subCategory: 'Citation Quantity & Quality',
    type: 'numeric',
    weight: 85,
    impactLevel: 'high',
    description: 'Total number of citations found.',
    whyItMatters: 'Citation volume signals business legitimacy.'
  },
  {
    metricId: 'local_citation_quantity_high_authority_citations',
    name: 'High Authority Citations',
    module: 'local',
    category: 'Citation Building',
    subCategory: 'Citation Quantity & Quality',
    type: 'numeric',
    weight: 90,
    impactLevel: 'high',
    description: 'Citations on DA50+ directories.',
    whyItMatters: 'High-authority citations carry more weight.'
  },
  {
    metricId: 'local_citation_quantity_missing_major_directories',
    name: 'Missing Major Directories',
    module: 'local',
    category: 'Citation Building',
    subCategory: 'Citation Quantity & Quality',
    type: 'numeric',
    weight: 85,
    impactLevel: 'high',
    description: 'Missing from Yelp, Bing, Apple Maps, etc.',
    whyItMatters: 'Major directories are essential for local visibility.'
  },
  {
    metricId: 'local_citation_quality_citation_quality_score',
    name: 'Citation Quality Score',
    module: 'local',
    category: 'Citation Building',
    subCategory: 'Citation Quantity & Quality',
    type: 'score',
    weight: 90,
    impactLevel: 'high',
    description: 'Weighted quality of citation sources.',
    whyItMatters: 'Quality matters more than quantity for citations.'
  },
  {
    metricId: 'local_citation_quality_structured_citation_count',
    name: 'Structured Citation Count',
    module: 'local',
    category: 'Citation Building',
    subCategory: 'Citation Quantity & Quality',
    type: 'numeric',
    weight: 80,
    impactLevel: 'high',
    description: 'Citations in structured directories.',
    whyItMatters: 'Structured citations are easier for search engines to parse.'
  },
  {
    metricId: 'local_citation_quality_unstructured_citation_count',
    name: 'Unstructured Citation Count',
    module: 'local',
    category: 'Citation Building',
    subCategory: 'Citation Quantity & Quality',
    type: 'numeric',
    weight: 70,
    impactLevel: 'medium',
    description: 'Brand mentions in blogs, news, etc.',
    whyItMatters: 'Unstructured citations build brand awareness.'
  },
  {
    metricId: 'local_citation_quality_data_aggregator_presence',
    name: 'Data Aggregator Presence',
    module: 'local',
    category: 'Citation Building',
    subCategory: 'Citation Quantity & Quality',
    type: 'boolean',
    weight: 85,
    impactLevel: 'high',
    description: 'Listed in Localeze, Foursquare, Data Axle.',
    whyItMatters: 'Aggregators distribute data to hundreds of directories.'
  }
];
