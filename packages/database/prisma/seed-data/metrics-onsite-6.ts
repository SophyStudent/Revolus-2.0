export const onsiteMetricsBatch6 = [
  {
    metricId: 'onsite_technical_xml_sitemap_exists',
    name: 'XML Sitemap exists',
    module: 'onsite',
    category: 'Technical Health',
    subCategory: 'Crawlability',
    type: 'boolean',
    weight: 85,
    impactLevel: 'high',
    description: 'Checks if an XML sitemap exists and is accessible.',
    whyItMatters: 'Helps search engines discover and crawl all pages on your site.'
  },
  {
    metricId: 'onsite_technical_broken_links',
    name: 'Broken Links',
    module: 'onsite',
    category: 'Technical Health',
    subCategory: 'Crawlability',
    type: 'numeric',
    weight: 95,
    impactLevel: 'critical',
    description: 'Counts broken links (404s) on the site.',
    whyItMatters: 'Broken links frustrate users and harm crawl efficiency.'
  },
  {
    metricId: 'onsite_technical_url_structure',
    name: 'URL Structure',
    module: 'onsite',
    category: 'Technical Health',
    subCategory: 'Crawlability',
    type: 'boolean',
    weight: 60,
    impactLevel: 'medium',
    description: 'Checks if URLs are clean, descriptive, and hierarchical.',
    whyItMatters: 'Clean URLs are easier for users to understand and search engines to index.'
  },
  {
    metricId: 'onsite_performance_core_web_vitals',
    name: 'Core Web Vitals',
    module: 'onsite',
    category: 'Performance & Speed',
    subCategory: 'Core Web Vitals',
    type: 'score',
    weight: 100,
    impactLevel: 'critical',
    description: 'Aggregate score of CWV metrics.',
    whyItMatters: 'Direct Google ranking factor.',
  }
];
