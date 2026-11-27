export const competitionMetricsBatch2 = [
  // Category 2: Keyword Gap Analysis
  // Subcategory: Keyword Gaps
  {
    metricId: 'comp_keyword_gap_missing_keywords_count',
    name: 'Missing Keywords Count',
    module: 'competition',
    category: 'Keyword Gap Analysis',
    subCategory: 'Keyword Gaps',
    type: 'numeric',
    weight: 90,
    impactLevel: 'critical',
    description: 'Keywords competitors rank for but you don\'t.',
    whyItMatters: 'Directly identifies keywords essential for competitive ranking.'
  },
  {
    metricId: 'comp_keyword_gap_shared_keywords_count',
    name: 'Shared Keywords Count',
    module: 'competition',
    category: 'Keyword Gap Analysis',
    subCategory: 'Keyword Gaps',
    type: 'numeric',
    weight: 80,
    impactLevel: 'high',
    description: 'Keywords both you and competitors rank for.',
    whyItMatters: 'Shows competitive keyword landscape and overlap.'
  },
  {
    metricId: 'comp_keyword_gap_your_exclusive_keywords',
    name: 'Your Exclusive Keywords',
    module: 'competition',
    category: 'Keyword Gap Analysis',
    subCategory: 'Keyword Gaps',
    type: 'numeric',
    weight: 75,
    impactLevel: 'medium',
    description: 'Keywords you rank for that competitors don\'t.',
    whyItMatters: 'Highlights unique keyword opportunities and domain authority.'
  },
  {
    metricId: 'comp_keyword_gap_top_opportunity_keywords',
    name: 'Top Opportunity Keywords',
    module: 'competition',
    category: 'Keyword Gap Analysis',
    subCategory: 'Keyword Gaps',
    type: 'categorical',
    weight: 85,
    impactLevel: 'high',
    description: 'Top 10 high-value missing keywords.',
    whyItMatters: 'Prioritizes keywords for maximum impact.'
  },
  {
    metricId: 'comp_keyword_gap_keyword_gap_score',
    name: 'Keyword Gap Score',
    module: 'competition',
    category: 'Keyword Gap Analysis',
    subCategory: 'Keyword Gaps',
    type: 'score',
    weight: 90,
    impactLevel: 'critical',
    description: 'Composite keyword gap severity score.',
    whyItMatters: 'Quantifies the challenge of closing keyword gaps.'
  },
  {
    metricId: 'comp_keyword_gap_competitor_position_avg',
    name: 'Competitor Avg Position for Shared Keywords',
    module: 'competition',
    category: 'Keyword Gap Analysis',
    subCategory: 'Keyword Gaps',
    type: 'numeric',
    weight: 75,
    impactLevel: 'medium',
    description: 'Average competitor position for shared keywords.',
    whyItMatters: 'Indicates how easily you can outrank competitors for shared terms.'
  },
  // Subcategory: Ranking Comparison
  {
    metricId: 'comp_keyword_rank_head_to_head_ranking_wins',
    name: 'Head-to-Head Ranking Wins',
    module: 'competition',
    category: 'Keyword Gap Analysis',
    subCategory: 'Ranking Comparison',
    type: 'numeric',
    weight: 75,
    impactLevel: 'medium',
    description: 'Keywords where you outrank the top competitor.',
    whyItMatters: 'Shows areas of competitive strength.'
  },
  {
    metricId: 'comp_keyword_rank_head_to_head_ranking_losses',
    name: 'Head-to-Head Ranking Losses',
    module: 'competition',
    category: 'Keyword Gap Analysis',
    subCategory: 'Ranking Comparison',
    type: 'numeric',
    weight: 80,
    impactLevel: 'high',
    description: 'Keywords where top competitor outranks you.',
    whyItMatters: 'Highlights areas where competitors outperform you.'
  },
  {
    metricId: 'comp_keyword_rank_ranking_win_rate',
    name: 'Ranking Win Rate',
    module: 'competition',
    category: 'Keyword Gap Analysis',
    subCategory: 'Ranking Comparison',
    type: 'percentage',
    weight: 70,
    impactLevel: 'medium',
    description: '% of shared keywords where you\'re winning.',
    whyItMatters: 'Overall win rate indicates competitive SEO performance.'
  },
  {
    metricId: 'comp_keyword_rank_serp_visibility_score',
    name: 'SERP Visibility Score',
    module: 'competition',
    category: 'Keyword Gap Analysis',
    subCategory: 'Ranking Comparison',
    type: 'score',
    weight: 85,
    impactLevel: 'high',
    description: 'Your SERP visibility vs top competitor.',
    whyItMatters: 'Measures overall presence and share of voice in SERPs.'
  }
];
