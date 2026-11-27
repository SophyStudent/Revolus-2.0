// Issue Detection Engine for Revolus
// Analyzes metric values and generates issues

export interface IssueDetectionRule {
  metricId: string;
  condition: (value: number | boolean | string) => boolean;
  severity: 'critical' | 'high' | 'medium' | 'low';
  title: string;
  description: string;
  impact: string;
}

export interface DetectedIssue {
  metricId: string;
  module: string;
  category: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  title: string;
  description: string;
  impact: string;
  value: number | boolean | string;
}

/**
 * Define detection rules for each metric
 */
export const issueDetectionRules: IssueDetectionRule[] = [
  // Onsite - Technical Health
  {
    metricId: 'onsite_technical_broken_links',
    condition: (value) => (value as number) > 0,
    severity: 'critical',
    title: 'Broken Links Detected',
    description: 'Your site contains broken links (404 errors) that harm user experience and crawl efficiency.',
    impact: 'Broken links frustrate users and waste crawler budget on non-existent pages.',
  },
  {
    metricId: 'onsite_technical_url_structure',
    condition: (value) => value === false,
    severity: 'high',
    title: 'Poor URL Structure',
    description: 'URLs are not clean, descriptive, or hierarchical.',
    impact: 'Clean URLs improve user understanding and search engine indexing.',
  },
  {
    metricId: 'onsite_technical_structured_data',
    condition: (value) => value === false,
    severity: 'high',
    title: 'Missing Structured Data',
    description: 'No Schema.org structured data detected on your pages.',
    impact: 'Structured data enables rich snippets and helps search engines understand content.',
  },
  // Onsite - Performance
  {
    metricId: 'onsite_perf_cwv_lcp',
    condition: (value) => (value as number) > 2500,
    severity: 'critical',
    title: 'Poor LCP Score',
    description: 'Largest Contentful Paint exceeds 2.5 seconds.',
    impact: 'Slow loading times harm user experience and are a confirmed Google ranking factor.',
  },
  {
    metricId: 'onsite_perf_cwv_fid',
    condition: (value) => (value as number) > 100,
    severity: 'high',
    title: 'High First Input Delay',
    description: 'First Input Delay exceeds 100ms.',
    impact: 'Poor interactivity frustrates users and impacts rankings.',
  },
  {
    metricId: 'onsite_perf_cwv_cls',
    condition: (value) => (value as number) > 0.1,
    severity: 'high',
    title: 'High Cumulative Layout Shift',
    description: 'CLS score exceeds 0.1.',
    impact: 'Layout shifts create poor user experience and are a ranking factor.',
  },
  {
    metricId: 'onsite_perf_ttfb',
    condition: (value) => (value as number) > 1000,
    severity: 'high',
    title: 'Slow Server Response',
    description: 'Time to First Byte exceeds 1 second.',
    impact: 'Slow server response delays all subsequent page loads.',
  },
  {
    metricId: 'onsite_perf_compression_gzip',
    condition: (value) => value === false,
    severity: 'high',
    title: 'Compression Not Enabled',
    description: 'Gzip or Brotli compression is not enabled.',
    impact: 'Compression can reduce payload size by 50-70%.',
  },
  // Onsite - Design & UX
  {
    metricId: 'onsite_design_viewport_mobile',
    condition: (value) => value === false,
    severity: 'critical',
    title: 'Missing Mobile Viewport',
    description: 'Mobile viewport meta tag is not present.',
    impact: 'Mobile viewport is essential for mobile usability and rankings.',
  },
  {
    metricId: 'onsite_design_alt_text_coverage',
    condition: (value) => (value as number) < 80,
    severity: 'high',
    title: 'Low Alt Text Coverage',
    description: 'Less than 80% of images have alt text.',
    impact: 'Alt text is critical for accessibility and image SEO.',
  },
  // Onsite - Visibility
  {
    metricId: 'onsite_visibility_seo_metadata',
    condition: (value) => value === false,
    severity: 'critical',
    title: 'Missing SEO Metadata',
    description: 'Title tag or meta description is missing.',
    impact: 'SEO metadata is required for SERP display.',
  },
  {
    metricId: 'onsite_visibility_og_tags',
    condition: (value) => value === false,
    severity: 'medium',
    title: 'Missing Open Graph Tags',
    description: 'Open Graph tags are not implemented.',
    impact: 'OG tags improve how content appears on social platforms.',
  },
  // Onpage - Technical
  {
    metricId: 'onpage_tech_core_web_vitals',
    condition: (value) => (value as number) < 70,
    severity: 'critical',
    title: 'Poor Core Web Vitals',
    description: 'Core Web Vitals score is below 70.',
    impact: 'Core Web Vitals are a confirmed Google ranking factor.',
  },
  {
    metricId: 'onpage_tech_security_headers',
    condition: (value) => (value as number) < 50,
    severity: 'high',
    title: 'Weak Security Headers',
    description: 'Security headers are missing or incomplete.',
    impact: 'Security headers protect against common web vulnerabilities.',
  },
  {
    metricId: 'onpage_tech_ssl_score',
    condition: (value) => (value as number) < 80,
    severity: 'high',
    title: 'Poor SSL Configuration',
    description: 'SSL/TLS configuration quality is below 80.',
    impact: 'Strong SSL configuration ensures security and trust.',
  },
  {
    metricId: 'onpage_tech_lazy_loading',
    condition: (value) => value === false,
    severity: 'medium',
    title: 'Lazy Loading Not Implemented',
    description: 'Images and resources do not use lazy loading.',
    impact: 'Lazy loading defers offscreen content, improving initial load time.',
  },
  // Social Media
  {
    metricId: 'social_presence_coverage_platform_count',
    condition: (value) => (value as number) < 3,
    severity: 'medium',
    title: 'Limited Social Presence',
    description: 'Presence on fewer than 3 social platforms.',
    impact: 'Wider presence increases reach and engagement opportunities.',
  },
  {
    metricId: 'social_technical_og_open_graph_tags_present',
    condition: (value) => value === false,
    severity: 'high',
    title: 'Missing Open Graph Tags',
    description: 'Open Graph tags are not implemented.',
    impact: 'OG tags control how content appears when shared on social media.',
  },
  // AI Visibility
  {
    metricId: 'ai_citation_brand_ai_visibility_score',
    condition: (value) => (value as number) < 50,
    severity: 'high',
    title: 'Low AI Visibility Score',
    description: 'AI visibility score is below 50.',
    impact: 'Low AI visibility means your brand is not cited in AI-generated answers.',
  },
  {
    metricId: 'ai_technical_llm_ai_bot_not_blocked',
    condition: (value) => value === false,
    severity: 'critical',
    title: 'AI Bots Blocked',
    description: 'AI crawlers are blocked in robots.txt.',
    impact: 'Blocking AI bots prevents your content from being indexed by AI systems.',
  },
  {
    metricId: 'ai_content_eeat_eeat_score',
    condition: (value) => (value as number) < 60,
    severity: 'high',
    title: 'Weak E-E-A-T Signals',
    description: 'E-E-A-T score is below 60.',
    impact: 'E-E-A-T is critical for AI trust and citation likelihood.',
  },
  // Paid Traffic
  {
    metricId: 'paid_coverage_keywords_paid_only_keywords',
    condition: (value) => (value as number) > 50,
    severity: 'medium',
    title: 'High Paid-Only Keywords',
    description: 'More than 50 keywords are bid on but not ranking organically.',
    impact: 'Reveals organic content gaps and paid dependency.',
  },
  {
    metricId: 'paid_ads_landing_landing_page_speed',
    condition: (value) => (value as number) < 50,
    severity: 'high',
    title: 'Slow Landing Pages',
    description: 'Landing page speed score is below 50.',
    impact: 'Fast landing pages reduce bounce and improve conversion.',
  },
  // Competition
  {
    metricId: 'comp_keyword_gap_keyword_gap_score',
    condition: (value) => (value as number) > 70,
    severity: 'high',
    title: 'Large Keyword Gap',
    description: 'Keyword gap score exceeds 70.',
    impact: 'Large gaps indicate significant competitive disadvantage.',
  },
  {
    metricId: 'comp_backlink_gap_backlink_gap_score',
    condition: (value) => (value as number) > 70,
    severity: 'high',
    title: 'Large Backlink Gap',
    description: 'Backlink gap score exceeds 70.',
    impact: 'Large backlink gaps indicate significant authority disadvantage.',
  },
  // Local SEO
  {
    metricId: 'local_gbp_completeness_gbp_claimed',
    condition: (value) => value === false,
    severity: 'critical',
    title: 'GBP Not Claimed',
    description: 'Google Business Profile is not claimed.',
    impact: 'Claiming GBP is essential for local business control and visibility.',
  },
  {
    metricId: 'local_gbp_completeness_gbp_completeness_score',
    condition: (value) => (value as number) < 70,
    severity: 'high',
    title: 'Incomplete GBP Profile',
    description: 'GBP completeness score is below 70.',
    impact: 'Complete profiles rank higher and convert better.',
  },
  {
    metricId: 'local_nap_consistency_nap_consistency_score',
    condition: (value) => (value as number) < 80,
    severity: 'high',
    title: 'Poor NAP Consistency',
    description: 'NAP consistency score is below 80.',
    impact: 'NAP consistency is a core local ranking factor.',
  },
  {
    metricId: 'local_reviews_google_google_avg_rating',
    condition: (value) => (value as number) < 3.5,
    severity: 'high',
    title: 'Low Google Review Rating',
    description: 'Average Google review rating is below 3.5 stars.',
    impact: 'Low ratings directly impact local pack rankings and CTR.',
  },
  {
    metricId: 'local_rankings_pack_local_pack_presence',
    condition: (value) => value === false,
    severity: 'critical',
    title: 'Not in Local Pack',
    description: 'Not appearing in Google Local Pack for target keywords.',
    impact: 'Local pack is the most visible local search feature.',
  },
];

/**
 * Detect issues from metric values
 */
export function detectIssues(
  metrics: Array<{
    metricId: string;
    value: number | boolean | string;
    module: string;
    category: string;
  }>
): DetectedIssue[] {
  const issues: DetectedIssue[] = [];

  for (const metric of metrics) {
    const rule = issueDetectionRules.find(r => r.metricId === metric.metricId);

    if (rule && rule.condition(metric.value)) {
      issues.push({
        metricId: metric.metricId,
        module: metric.module,
        category: metric.category,
        severity: rule.severity,
        title: rule.title,
        description: rule.description,
        impact: rule.impact,
        value: metric.value,
      });
    }
  }

  return issues;
}

/**
 * Get severity level for an issue
 */
export function getSeverityLevel(severity: string): number {
  const levels: Record<string, number> = {
    critical: 4,
    high: 3,
    medium: 2,
    low: 1,
  };
  return levels[severity] || 0;
}

/**
 * Sort issues by severity
 */
export function sortIssuesBySeverity(issues: DetectedIssue[]): DetectedIssue[] {
  return [...issues].sort((a, b) => getSeverityLevel(b.severity) - getSeverityLevel(a.severity));
}
