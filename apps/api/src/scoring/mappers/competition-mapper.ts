interface CompetitionAnalysisResult {
  serp_competitors_detected: number;
  direct_competitors_count: number;
  indirect_competitors_count: number;
  competitor_domain_list: string[];
  competitor_avg_domain_rating: number;
  authority_gap_score: number;
  competitor_page_authority_avg: number;
  referring_domains_gap: number;
  total_backlinks_gap: number;
  missing_keywords_count: number;
  shared_keywords_count: number;
  exclusive_keywords_count: number;
  top_opportunity_keywords: string[];
  keyword_gap_score: number;
  competitor_position_avg: number;
  head_to_head_ranking_wins: number;
  head_to_head_ranking_losses: number;
  ranking_win_rate: number;
  serp_visibility_score: number;
  topics_competitors_cover: number;
  content_depth_comparison: number;
  content_format_variety: string[];
  competitor_top_pages: string[];
  pillar_content_gap: boolean;
  content_freshness_comparison: number;
  linking_domains_competitors_have: number;
  backlink_gap_score: number;
  top_link_opportunities: string[];
  competitor_new_links_rate: number;
  anchor_text_strategy_comparison: string;
  organic_traffic_share: number;
  competitor_traffic_estimate: number;
  traffic_growth_comparison: number;
  top_traffic_pages_comparison: string[];
  featured_snippet_wins: number;
  featured_snippet_losses: number;
  paa_presence: number;
  local_pack_competition: boolean;
  serp_feature_coverage_score: number;
}

interface MetricMapping {
  metricId: string;
  name: string;
  type: 'NUMERIC' | 'PERCENTAGE' | 'BOOLEAN' | 'CATEGORICAL' | 'SCORE';
  value: any;
  score: number;
  details?: any;
}

export function mapCompetitionMetrics(data: CompetitionAnalysisResult): MetricMapping[] {
  const metrics: MetricMapping[] = [];

  // Category 1: Competitor Identification & Profiling
  metrics.push({
    metricId: 'comp_profile_discovery_serp_competitors_detected',
    name: 'SERP Competitors Detected',
    type: 'NUMERIC',
    value: data.serp_competitors_detected,
    score: data.serp_competitors_detected > 0 ? 100 : 0,
    details: { competitors: data.competitor_domain_list },
  });

  metrics.push({
    metricId: 'comp_profile_discovery_direct_competitors_count',
    name: 'Direct Competitors Count',
    type: 'NUMERIC',
    value: data.direct_competitors_count,
    score: 100,
  });

  metrics.push({
    metricId: 'comp_profile_discovery_indirect_competitors_count',
    name: 'Indirect Competitors Count',
    type: 'NUMERIC',
    value: data.indirect_competitors_count,
    score: 100,
  });

  metrics.push({
    metricId: 'comp_profile_discovery_competitor_domain_list',
    name: 'Competitor Domain List',
    type: 'CATEGORICAL',
    value: data.competitor_domain_list.join(', '),
    score: 100,
    details: { list: data.competitor_domain_list },
  });

  metrics.push({
    metricId: 'comp_profile_authority_competitor_avg_domain_rating',
    name: 'Competitor Avg Domain Rating',
    type: 'NUMERIC',
    value: data.competitor_avg_domain_rating,
    score: 100,
  });

  metrics.push({
    metricId: 'comp_profile_authority_authority_gap_score',
    name: 'Authority Gap Score',
    type: 'SCORE',
    value: data.authority_gap_score,
    score: Math.max(0, 100 - Math.abs(data.authority_gap_score)),
  });

  metrics.push({
    metricId: 'comp_profile_authority_competitor_page_authority_avg',
    name: 'Competitor Page Authority Avg',
    type: 'NUMERIC',
    value: data.competitor_page_authority_avg,
    score: 100,
  });

  metrics.push({
    metricId: 'comp_profile_authority_referring_domains_gap',
    name: 'Referring Domains Gap',
    type: 'NUMERIC',
    value: data.referring_domains_gap,
    score: data.referring_domains_gap <= 0 ? 100 : Math.max(0, 100 - Math.min(100, data.referring_domains_gap / 10)),
  });

  metrics.push({
    metricId: 'comp_profile_authority_total_backlinks_gap',
    name: 'Total Backlinks Gap',
    type: 'NUMERIC',
    value: data.total_backlinks_gap,
    score: data.total_backlinks_gap <= 0 ? 100 : Math.max(0, 100 - Math.min(100, data.total_backlinks_gap / 100)),
  });

  // Category 2: Keyword Gap Analysis
  metrics.push({
    metricId: 'comp_keyword_gap_missing_keywords_count',
    name: 'Missing Keywords Count',
    type: 'NUMERIC',
    value: data.missing_keywords_count,
    score: Math.max(0, 100 - data.missing_keywords_count),
  });

  metrics.push({
    metricId: 'comp_keyword_gap_shared_keywords_count',
    name: 'Shared Keywords Count',
    type: 'NUMERIC',
    value: data.shared_keywords_count,
    score: Math.min(100, data.shared_keywords_count * 2),
  });

  metrics.push({
    metricId: 'comp_keyword_gap_your_exclusive_keywords',
    name: 'Your Exclusive Keywords',
    type: 'NUMERIC',
    value: data.exclusive_keywords_count,
    score: Math.min(100, data.exclusive_keywords_count * 2),
  });

  metrics.push({
    metricId: 'comp_keyword_gap_top_opportunity_keywords',
    name: 'Top Opportunity Keywords',
    type: 'CATEGORICAL',
    value: data.top_opportunity_keywords.join(', '),
    score: 100,
    details: { keywords: data.top_opportunity_keywords },
  });

  metrics.push({
    metricId: 'comp_keyword_gap_keyword_gap_score',
    name: 'Keyword Gap Score',
    type: 'SCORE',
    value: data.keyword_gap_score,
    score: Math.max(0, 100 - data.keyword_gap_score),
  });

  metrics.push({
    metricId: 'comp_keyword_gap_competitor_position_avg',
    name: 'Competitor Position Avg',
    type: 'NUMERIC',
    value: data.competitor_position_avg,
    score: 100,
  });

  // Category 3: Ranking Comparison
  metrics.push({
    metricId: 'comp_keyword_rank_head_to_head_ranking_wins',
    name: 'Head-to-Head Ranking Wins',
    type: 'NUMERIC',
    value: data.head_to_head_ranking_wins,
    score: Math.min(100, data.head_to_head_ranking_wins * 5),
  });

  metrics.push({
    metricId: 'comp_keyword_rank_head_to_head_ranking_losses',
    name: 'Head-to-Head Ranking Losses',
    type: 'NUMERIC',
    value: data.head_to_head_ranking_losses,
    score: Math.max(0, 100 - data.head_to_head_ranking_losses * 2),
  });

  metrics.push({
    metricId: 'comp_keyword_rank_ranking_win_rate',
    name: 'Ranking Win Rate',
    type: 'PERCENTAGE',
    value: data.ranking_win_rate,
    score: data.ranking_win_rate,
  });

  metrics.push({
    metricId: 'comp_keyword_rank_serp_visibility_score',
    name: 'SERP Visibility Score',
    type: 'SCORE',
    value: data.serp_visibility_score,
    score: data.serp_visibility_score,
  });

  // Category 4: Content Gap Analysis
  metrics.push({
    metricId: 'comp_content_gap_topics_competitors_cover',
    name: 'Topics Competitors Cover',
    type: 'NUMERIC',
    value: data.topics_competitors_cover,
    score: Math.max(0, 100 - data.topics_competitors_cover * 5),
  });

  metrics.push({
    metricId: 'comp_content_gap_content_depth_comparison',
    name: 'Content Depth Comparison',
    type: 'SCORE',
    value: data.content_depth_comparison,
    score: data.content_depth_comparison,
  });

  metrics.push({
    metricId: 'comp_content_gap_content_format_variety',
    name: 'Content Format Variety',
    type: 'CATEGORICAL',
    value: data.content_format_variety.join(', '),
    score: Math.min(100, data.content_format_variety.length * 20),
    details: { formats: data.content_format_variety },
  });

  metrics.push({
    metricId: 'comp_content_gap_competitor_top_pages',
    name: 'Competitor Top Pages',
    type: 'CATEGORICAL',
    value: data.competitor_top_pages.join(', '),
    score: 100,
    details: { pages: data.competitor_top_pages },
  });

  metrics.push({
    metricId: 'comp_content_gap_pillar_content_gap',
    name: 'Pillar Content Gap',
    type: 'BOOLEAN',
    value: data.pillar_content_gap,
    score: data.pillar_content_gap ? 0 : 100,
  });

  metrics.push({
    metricId: 'comp_content_gap_content_freshness_comparison',
    name: 'Content Freshness Comparison',
    type: 'SCORE',
    value: data.content_freshness_comparison,
    score: data.content_freshness_comparison,
  });

  // Category 5: Backlink Gap Analysis
  metrics.push({
    metricId: 'comp_backlink_gap_linking_domains_competitors_have',
    name: 'Linking Domains Competitors Have',
    type: 'NUMERIC',
    value: data.linking_domains_competitors_have,
    score: Math.max(0, 100 - data.linking_domains_competitors_have),
  });

  metrics.push({
    metricId: 'comp_backlink_gap_backlink_gap_score',
    name: 'Backlink Gap Score',
    type: 'SCORE',
    value: data.backlink_gap_score,
    score: Math.max(0, 100 - data.backlink_gap_score),
  });

  metrics.push({
    metricId: 'comp_backlink_gap_top_link_opportunities',
    name: 'Top Link Opportunities',
    type: 'CATEGORICAL',
    value: data.top_link_opportunities.join(', '),
    score: 100,
    details: { opportunities: data.top_link_opportunities },
  });

  metrics.push({
    metricId: 'comp_backlink_gap_competitor_new_links_rate',
    name: 'Competitor New Links Rate',
    type: 'NUMERIC',
    value: data.competitor_new_links_rate,
    score: 100,
  });

  metrics.push({
    metricId: 'comp_backlink_gap_anchor_text_strategy_comparison',
    name: 'Anchor Text Strategy Comparison',
    type: 'CATEGORICAL',
    value: data.anchor_text_strategy_comparison,
    score: 100,
  });

  // Category 6: Traffic Share Analysis
  metrics.push({
    metricId: 'comp_traffic_share_organic_traffic_share',
    name: 'Organic Traffic Share',
    type: 'PERCENTAGE',
    value: data.organic_traffic_share,
    score: Math.min(100, data.organic_traffic_share * 2),
  });

  metrics.push({
    metricId: 'comp_traffic_share_competitor_traffic_estimate',
    name: 'Competitor Traffic Estimate',
    type: 'NUMERIC',
    value: data.competitor_traffic_estimate,
    score: 100,
  });

  metrics.push({
    metricId: 'comp_traffic_share_traffic_growth_comparison',
    name: 'Traffic Growth Comparison',
    type: 'PERCENTAGE',
    value: data.traffic_growth_comparison,
    score: Math.min(100, 50 + data.traffic_growth_comparison * 5),
  });

  metrics.push({
    metricId: 'comp_traffic_share_top_traffic_pages_comparison',
    name: 'Top Traffic Pages Comparison',
    type: 'CATEGORICAL',
    value: data.top_traffic_pages_comparison.join(', '),
    score: 100,
    details: { pages: data.top_traffic_pages_comparison },
  });

  // Category 7: SERP Feature Competition
  metrics.push({
    metricId: 'comp_serp_features_featured_snippet_wins',
    name: 'Featured Snippet Wins',
    type: 'NUMERIC',
    value: data.featured_snippet_wins,
    score: Math.min(100, data.featured_snippet_wins * 10),
  });

  metrics.push({
    metricId: 'comp_serp_features_featured_snippet_losses',
    name: 'Featured Snippet Losses',
    type: 'NUMERIC',
    value: data.featured_snippet_losses,
    score: Math.max(0, 100 - data.featured_snippet_losses * 5),
  });

  metrics.push({
    metricId: 'comp_serp_features_paa_presence',
    name: 'PAA Presence',
    type: 'PERCENTAGE',
    value: data.paa_presence,
    score: data.paa_presence,
  });

  metrics.push({
    metricId: 'comp_serp_features_local_pack_competition',
    name: 'Local Pack Competition',
    type: 'BOOLEAN',
    value: data.local_pack_competition,
    score: data.local_pack_competition ? 50 : 100,
  });

  metrics.push({
    metricId: 'comp_serp_features_serp_feature_coverage_score',
    name: 'SERP Feature Coverage Score',
    type: 'SCORE',
    value: data.serp_feature_coverage_score,
    score: data.serp_feature_coverage_score,
  });

  return metrics;
}

export function detectCompetitionIssues(metrics: MetricMapping[]): Array<{
  metricId: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  title: string;
  description: string;
}> {
  const issues: Array<{
    metricId: string;
    severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
    title: string;
    description: string;
  }> = [];

  const authorityGap = metrics.find(m => m.metricId === 'comp_profile_authority_authority_gap_score');
  if (authorityGap && Math.abs(authorityGap.value as number) > 30) {
    issues.push({
      metricId: authorityGap.metricId,
      severity: 'HIGH',
      title: 'Significant Authority Gap',
      description: `Your domain authority is significantly ${authorityGap.value > 0 ? 'lower' : 'higher'} than competitors (gap: ${Math.abs(authorityGap.value as number)}%). ${authorityGap.value > 0 ? 'Focus on building high-quality backlinks.' : 'Maintain your authority advantage.'}`,
    });
  }

  const keywordGap = metrics.find(m => m.metricId === 'comp_keyword_gap_keyword_gap_score');
  if (keywordGap && (keywordGap.value as number) > 50) {
    issues.push({
      metricId: keywordGap.metricId,
      severity: 'CRITICAL',
      title: 'Large Keyword Gap',
      description: `Competitors rank for ${keywordGap.value}% more keywords than you. Review top opportunity keywords and create content targeting these gaps.`,
    });
  }

  const winRate = metrics.find(m => m.metricId === 'comp_keyword_rank_ranking_win_rate');
  if (winRate && (winRate.value as number) < 30) {
    issues.push({
      metricId: winRate.metricId,
      severity: 'HIGH',
      title: 'Low Ranking Win Rate',
      description: `You're only winning ${winRate.value}% of head-to-head keyword battles. Improve content quality and on-page SEO for shared keywords.`,
    });
  }

  const backlinkGap = metrics.find(m => m.metricId === 'comp_backlink_gap_backlink_gap_score');
  if (backlinkGap && (backlinkGap.value as number) > 60) {
    issues.push({
      metricId: backlinkGap.metricId,
      severity: 'HIGH',
      title: 'Significant Backlink Gap',
      description: `Competitors have substantially more high-quality backlinks. Focus on link building campaigns targeting the identified opportunities.`,
    });
  }

  const pillarGap = metrics.find(m => m.metricId === 'comp_content_gap_pillar_content_gap');
  if (pillarGap && pillarGap.value === true) {
    issues.push({
      metricId: pillarGap.metricId,
      severity: 'MEDIUM',
      title: 'Missing Pillar Content',
      description: 'Competitors have comprehensive pillar content that you lack. Develop topic cluster strategies to compete effectively.',
    });
  }

  const trafficShare = metrics.find(m => m.metricId === 'comp_traffic_share_organic_traffic_share');
  if (trafficShare && (trafficShare.value as number) < 20) {
    issues.push({
      metricId: trafficShare.metricId,
      severity: 'HIGH',
      title: 'Low Organic Traffic Share',
      description: `You only capture ${trafficShare.value}% of organic traffic in your market. Implement comprehensive SEO improvements across all modules.`,
    });
  }

  const snippetLosses = metrics.find(m => m.metricId === 'comp_serp_features_featured_snippet_losses');
  if (snippetLosses && (snippetLosses.value as number) > 5) {
    issues.push({
      metricId: snippetLosses.metricId,
      severity: 'MEDIUM',
      title: 'Missing Featured Snippets',
      description: `Competitors own ${snippetLosses.value} featured snippets for your target keywords. Optimize content structure to capture these positions.`,
    });
  }

  return issues;
}
