export const competitionMetricsBatch3 = [
  // Category 3: Content Gap Analysis
  // Subcategory: Content Gaps
  {
    metricId: 'comp_content_gap_topics_competitors_cover',
    name: 'Topics Competitors Cover',
    module: 'competition',
    category: 'Content Gap Analysis',
    subCategory: 'Content Gaps',
    type: 'numeric',
    weight: 85,
    impactLevel: 'high',
    description: 'Topics covered by competitors not by you.',
    whyItMatters: 'Identifies content gaps and opportunities for new content creation.'
  },
  {
    metricId: 'comp_content_gap_content_depth_comparison',
    name: 'Content Depth Comparison',
    module: 'competition',
    category: 'Content Gap Analysis',
    subCategory: 'Content Gaps',
    type: 'score',
    weight: 80,
    impactLevel: 'high',
    description: 'Your content depth vs competitor average.',
    whyItMatters: 'Assesses comprehensiveness against competitors.'
  },
  {
    metricId: 'comp_content_gap_content_format_variety',
    name: 'Content Format Variety',
    module: 'competition',
    category: 'Content Gap Analysis',
    subCategory: 'Content Gaps',
    type: 'categorical',
    weight: 70,
    impactLevel: 'medium',
    description: 'Formats competitors use that you don\'t.',
    whyItMatters: 'Diversified formats can appeal to different audience segments.'
  },
  {
    metricId: 'comp_content_gap_competitor_top_pages',
    name: 'Competitor Top Pages',
    module: 'competition',
    category: 'Content Gap Analysis',
    subCategory: 'Content Gaps',
    type: 'categorical',
    weight: 85,
    impactLevel: 'high',
    description: 'Top 5 competitor pages by organic traffic.',
    whyItMatters: 'Identifies high-performing content pillars.'
  },
  {
    metricId: 'comp_content_gap_pillar_content_gap',
    name: 'Pillar Content Gap',
    module: 'competition',
    category: 'Content Gap Analysis',
    subCategory: 'Content Gaps',
    type: 'boolean',
    weight: 80,
    impactLevel: 'high',
    description: 'Missing pillar content competitors have.',
    whyItMatters: 'Pillar content structures expertise and drives topical authority.'
  },
  {
    metricId: 'comp_content_gap_content_freshness_comparison',
    name: 'Content Freshness Comparison',
    module: 'competition',
    category: 'Content Gap Analysis',
    subCategory: 'Content Gaps',
    type: 'score',
    weight: 75,
    impactLevel: 'medium',
    description: 'How recently competitors update content vs you.',
    whyItMatters: 'Content freshness is a ranking factor and signals relevance.'
  },
  // Category 4: Backlink Gap Analysis
  // Subcategory: Link Gaps
  {
    metricId: 'comp_backlink_gap_linking_domains_competitors_have',
    name: 'Linking Domains Competitors Have',
    module: 'competition',
    category: 'Backlink Gap Analysis',
    subCategory: 'Link Gaps',
    type: 'numeric',
    weight: 90,
    impactLevel: 'critical',
    description: 'High-authority sites linking to competitors but not you.',
    whyItMatters: 'Identifies authoritative backlink opportunities.'
  },
  {
    metricId: 'comp_backlink_gap_backlink_gap_score',
    name: 'Backlink Gap Score',
    module: 'competition',
    category: 'Backlink Gap Analysis',
    subCategory: 'Link Gaps',
    type: 'score',
    weight: 95,
    impactLevel: 'critical',
    description: 'How large the link gap is (0–100).',
    whyItMatters: 'Quantifies the challenge of achieving competitive backlink authority.'
  },
  {
    metricId: 'comp_backlink_gap_top_link_opportunities',
    name: 'Top Link Opportunities',
    module: 'competition',
    category: 'Backlink Gap Analysis',
    subCategory: 'Link Gaps',
    type: 'categorical',
    weight: 85,
    impactLevel: 'high',
    description: 'Top 10 domains to target for link building.',
    whyItMatters: 'Prioritizes outreach for maximum backlink impact.'
  },
  {
    metricId: 'comp_backlink_gap_competitor_new_links_rate',
    name: 'Competitor New Links Rate',
    module: 'competition',
    category: 'Backlink Gap Analysis',
    subCategory: 'Link Gaps',
    type: 'numeric',
    weight: 75,
    impactLevel: 'medium',
    description: 'How fast competitors are acquiring backlinks.',
    whyItMatters: 'Indicates competitor backlink acquisition velocity.'
  },
  {
    metricId: 'comp_backlink_gap_anchor_text_strategy_comparison',
    name: 'Anchor Text Strategy Comparison',
    module: 'competition',
    category: 'Backlink Gap Analysis',
    subCategory: 'Link Gaps',
    type: 'categorical',
    weight: 70,
    impactLevel: 'medium',
    description: 'How competitor anchor text distribution compares.',
    whyItMatters: 'Reveals competitor backlink profile nuances.'
  }
];
