export const competitionMetricsBatch1 = [
  // Category 1: Competitor Identification & Profiling
  // Subcategory: Discovery
  {
    metricId: 'comp_profile_discovery_serp_competitors_detected',
    name: 'SERP Competitors Detected',
    module: 'competition',
    category: 'Competitor Identification & Profiling',
    subCategory: 'Discovery',
    type: 'numeric',
    weight: 80,
    impactLevel: 'medium',
    description: 'Number of unique SERP competitors found.',
    whyItMatters: 'Establishes the competitive scope for target keywords.'
  },
  {
    metricId: 'comp_profile_discovery_direct_competitors_count',
    name: 'Direct Competitors Count',
    module: 'competition',
    category: 'Competitor Identification & Profiling',
    subCategory: 'Discovery',
    type: 'numeric',
    weight: 90,
    impactLevel: 'high',
    description: 'True business competitors in target SERPs.',
    whyItMatters: 'Business competitors are the highest priority for market share.'
  },
  {
    metricId: 'comp_profile_discovery_indirect_competitors_count',
    name: 'Indirect Competitors Count',
    module: 'competition',
    category: 'Competitor Identification & Profiling',
    subCategory: 'Discovery',
    type: 'numeric',
    weight: 60,
    impactLevel: 'low',
    description: 'Publishers/aggregators competing on same keywords.',
    whyItMatters: 'Shows broader search landscape context.'
  },
  {
    metricId: 'comp_profile_discovery_competitor_domain_list',
    name: 'Competitor Domain List',
    module: 'competition',
    category: 'Competitor Identification & Profiling',
    subCategory: 'Discovery',
    type: 'categorical',
    weight: 80,
    impactLevel: 'medium',
    description: 'Top 10 competitor domains detected.',
    whyItMatters: 'Provides the list of entities for deeper competitive analysis.'
  },
  // Subcategory: Authority Benchmarking
  {
    metricId: 'comp_profile_authority_competitor_avg_domain_rating',
    name: 'Competitor Avg Domain Rating',
    module: 'competition',
    category: 'Competitor Identification & Profiling',
    subCategory: 'Authority Benchmarking',
    type: 'numeric',
    weight: 85,
    impactLevel: 'high',
    description: 'Average DR/DA of top competitors.',
    whyItMatters: 'Benchmarks required authority level for competitive ranking.'
  },
  {
    metricId: 'comp_profile_authority_authority_gap_score',
    name: 'Authority Gap Score',
    module: 'competition',
    category: 'Competitor Identification & Profiling',
    subCategory: 'Authority Benchmarking',
    type: 'score',
    weight: 90,
    impactLevel: 'high',
    description: 'How much stronger/weaker you are vs competitors.',
    whyItMatters: 'Quantifies the SEO mountain you need to climb.'
  },
  {
    metricId: 'comp_profile_authority_competitor_page_authority_avg',
    name: 'Competitor Page Authority Avg',
    module: 'competition',
    category: 'Competitor Identification & Profiling',
    subCategory: 'Authority Benchmarking',
    type: 'numeric',
    weight: 75,
    impactLevel: 'medium',
    description: 'Average page-level authority.',
    whyItMatters: 'Measures page-specific competitive strength.'
  },
  {
    metricId: 'comp_profile_authority_referring_domains_gap',
    name: 'Referring Domains Gap',
    module: 'competition',
    category: 'Competitor Identification & Profiling',
    subCategory: 'Authority Benchmarking',
    type: 'numeric',
    weight: 80,
    impactLevel: 'high',
    description: 'Competitor referring domains vs yours.',
    whyItMatters: 'Identifies backlink volume deficiency.'
  },
  {
    metricId: 'comp_profile_authority_total_backlinks_gap',
    name: 'Total Backlinks Gap',
    module: 'competition',
    category: 'Competitor Identification & Profiling',
    subCategory: 'Authority Benchmarking',
    type: 'numeric',
    weight: 75,
    impactLevel: 'medium',
    description: 'Competitor backlinks vs yours.',
    whyItMatters: 'Highlights potential backlink quantity advantage of competitors.'
  }
];
