export const competitionMetricsBatch4 = [
  // Category 5: Traffic Share Analysis
  // Subcategory: Market Share
  {
    metricId: 'comp_traffic_share_organic_traffic_share',
    name: 'Organic Traffic Share',
    module: 'competition',
    category: 'Traffic Share Analysis',
    subCategory: 'Market Share',
    type: 'percentage',
    weight: 90,
    impactLevel: 'critical',
    description: 'Your estimated organic traffic vs competitors\' combined.',
    whyItMatters: 'Measures market dominance and competitive positioning.'
  },
  {
    metricId: 'comp_traffic_share_competitor_traffic_estimate',
    name: 'Competitor Traffic Estimate',
    module: 'competition',
    category: 'Traffic Share Analysis',
    subCategory: 'Market Share',
    type: 'numeric',
    weight: 85,
    impactLevel: 'high',
    description: 'Estimated monthly organic traffic per competitor.',
    whyItMatters: 'Benchmarks competitor traffic performance.'
  },
  {
    metricId: 'comp_traffic_share_traffic_growth_comparison',
    name: 'Traffic Growth Comparison',
    module: 'competition',
    category: 'Traffic Share Analysis',
    subCategory: 'Market Share',
    type: 'percentage',
    weight: 80,
    impactLevel: 'high',
    description: 'Your traffic growth vs competitor growth.',
    whyItMatters: 'Indicates momentum and trajectory relative to competitors.'
  },
  {
    metricId: 'comp_traffic_share_top_traffic_pages_comparison',
    name: 'Top Traffic Pages Comparison',
    module: 'competition',
    category: 'Traffic Share Analysis',
    subCategory: 'Market Share',
    type: 'categorical',
    weight: 75,
    impactLevel: 'medium',
    description: 'Competitor top pages vs your top pages.',
    whyItMatters: 'Reveals which content types drive the most traffic.'
  },
  // Category 6: SERP Feature Competition
  // Subcategory: Feature Competitive Landscape
  {
    metricId: 'comp_serp_features_featured_snippet_wins',
    name: 'Featured Snippet Wins',
    module: 'competition',
    category: 'SERP Feature Competition',
    subCategory: 'Feature Competitive Landscape',
    type: 'numeric',
    weight: 85,
    impactLevel: 'high',
    description: 'Featured snippets you own vs competitors.',
    whyItMatters: 'Featured snippets capture position zero and high CTR.'
  },
  {
    metricId: 'comp_serp_features_featured_snippet_losses',
    name: 'Featured Snippet Losses',
    module: 'competition',
    category: 'SERP Feature Competition',
    subCategory: 'Feature Competitive Landscape',
    type: 'numeric',
    weight: 80,
    impactLevel: 'high',
    description: 'Snippets competitors own in your target terms.',
    whyItMatters: 'Identifies opportunities to reclaim featured snippets.'
  },
  {
    metricId: 'comp_serp_features_paa_presence',
    name: 'People Also Ask Presence',
    module: 'competition',
    category: 'SERP Feature Competition',
    subCategory: 'Feature Competitive Landscape',
    type: 'percentage',
    weight: 75,
    impactLevel: 'medium',
    description: '% of target queries where competitors own People Also Ask.',
    whyItMatters: 'PAA boxes drive additional visibility and traffic.'
  },
  {
    metricId: 'comp_serp_features_local_pack_competition',
    name: 'Local Pack Competition',
    module: 'competition',
    category: 'SERP Feature Competition',
    subCategory: 'Feature Competitive Landscape',
    type: 'boolean',
    weight: 70,
    impactLevel: 'medium',
    description: 'Competitors in local pack for same terms.',
    whyItMatters: 'Local pack dominance is critical for local businesses.'
  },
  {
    metricId: 'comp_serp_features_serp_feature_coverage_score',
    name: 'SERP Feature Coverage Score',
    module: 'competition',
    category: 'SERP Feature Competition',
    subCategory: 'Feature Competitive Landscape',
    type: 'score',
    weight: 85,
    impactLevel: 'high',
    description: 'Your SERP feature coverage vs competitors.',
    whyItMatters: 'Composite measure of SERP feature dominance.'
  }
];
