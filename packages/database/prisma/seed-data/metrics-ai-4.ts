export const aiVisibilityMetricsBatch4 = [
  // Category 4: Topic Authority for AI
  // Subcategory: Topical Coverage
  {
    metricId: 'ai_authority_topical_topical_depth_score',
    name: 'Topical Depth Score',
    module: 'ai_visibility',
    category: 'Topic Authority for AI',
    subCategory: 'Topical Coverage',
    type: 'score',
    weight: 85,
    impactLevel: 'high',
    description: 'Depth of coverage on core topic.',
    whyItMatters: 'Deep topical coverage signals expertise to AI systems.'
  },
  {
    metricId: 'ai_authority_topical_entity_authority_score',
    name: 'Entity Authority Score',
    module: 'ai_visibility',
    category: 'Topic Authority for AI',
    subCategory: 'Topical Coverage',
    type: 'score',
    weight: 90,
    impactLevel: 'critical',
    description: 'How strongly brand is associated with key entities.',
    whyItMatters: 'Entity associations determine AI citation likelihood.'
  },
  {
    metricId: 'ai_authority_topical_knowledge_graph_presence',
    name: 'Knowledge Graph Presence',
    module: 'ai_visibility',
    category: 'Topic Authority for AI',
    subCategory: 'Topical Coverage',
    type: 'boolean',
    weight: 95,
    impactLevel: 'critical',
    description: 'Brand appears in Google Knowledge Graph.',
    whyItMatters: 'Knowledge Graph presence is a strong authority signal for AI.'
  },
  {
    metricId: 'ai_authority_topical_knowledge_panel_present',
    name: 'Knowledge Panel Present',
    module: 'ai_visibility',
    category: 'Topic Authority for AI',
    subCategory: 'Topical Coverage',
    type: 'boolean',
    weight: 90,
    impactLevel: 'critical',
    description: 'Brand has a Google Knowledge Panel.',
    whyItMatters: 'Knowledge Panels indicate established brand authority.'
  },
  {
    metricId: 'ai_authority_topical_brand_search_volume',
    name: 'Brand Search Volume',
    module: 'ai_visibility',
    category: 'Topic Authority for AI',
    subCategory: 'Topical Coverage',
    type: 'numeric',
    weight: 80,
    impactLevel: 'high',
    description: 'Monthly branded keyword searches.',
    whyItMatters: 'High brand search volume signals brand authority to AI.'
  },
  // Category 5: AI Referral Traffic
  // Subcategory: AI Traffic Impact
  {
    metricId: 'ai_traffic_referral_ai_referral_traffic',
    name: 'AI Referral Traffic',
    module: 'ai_visibility',
    category: 'AI Referral Traffic',
    subCategory: 'AI Traffic Impact',
    type: 'numeric',
    weight: 85,
    impactLevel: 'high',
    description: 'Sessions from AI platforms.',
    whyItMatters: 'Direct measure of AI-driven traffic value.'
  },
  {
    metricId: 'ai_traffic_referral_perplexity_referral_traffic',
    name: 'Perplexity Referral Traffic',
    module: 'ai_visibility',
    category: 'AI Referral Traffic',
    subCategory: 'AI Traffic Impact',
    type: 'numeric',
    weight: 80,
    impactLevel: 'high',
    description: 'Traffic specifically from Perplexity.',
    whyItMatters: 'Perplexity provides attribution links in citations.'
  },
  {
    metricId: 'ai_traffic_referral_ai_traffic_conversion_rate',
    name: 'AI Traffic Conversion Rate',
    module: 'ai_visibility',
    category: 'AI Referral Traffic',
    subCategory: 'AI Traffic Impact',
    type: 'percentage',
    weight: 90,
    impactLevel: 'critical',
    description: 'Conversions from AI-referred traffic.',
    whyItMatters: 'Measures business value of AI visibility.'
  },
  {
    metricId: 'ai_traffic_referral_ai_traffic_growth_rate',
    name: 'AI Traffic Growth Rate',
    module: 'ai_visibility',
    category: 'AI Referral Traffic',
    subCategory: 'AI Traffic Impact',
    type: 'percentage',
    weight: 85,
    impactLevel: 'high',
    description: 'Month-over-month AI traffic growth.',
    whyItMatters: 'Tracks momentum in AI-driven discovery.'
  }
];
