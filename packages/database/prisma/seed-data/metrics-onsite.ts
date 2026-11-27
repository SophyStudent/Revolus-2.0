export const onsiteMetrics = [
  {
    metricId: 'onsite_technical_http_protocol',
    name: 'HTTP Protocol',
    module: 'onsite',
    category: 'Technical Health',
    subCategory: 'Infrastructure',
    type: 'categorical',
    weight: 70,
    impactLevel: 'high',
    description: 'Checks the HTTP protocol version (HTTP/1.1, HTTP/2, HTTP/3).',
    whyItMatters: 'Modern protocols like HTTP/2 and HTTP/3 improve performance and security.'
  },
  {
    metricId: 'onsite_technical_dns_servers',
    name: 'DNS Servers',
    module: 'onsite',
    category: 'Technical Health',
    subCategory: 'Infrastructure',
    type: 'categorical',
    weight: 50,
    impactLevel: 'medium',
    description: 'Lists the authoritative DNS servers for the domain.',
    whyItMatters: 'Reliable and fast DNS servers ensure site availability and performance.'
  },
  {
    metricId: 'onsite_technical_ip_address',
    name: 'IP Address',
    module: 'onsite',
    category: 'Technical Health',
    subCategory: 'Infrastructure',
    type: 'categorical',
    weight: 40,
    impactLevel: 'low',
    description: 'Checks the IP address of the server.',
    whyItMatters: 'Identifies hosting environment and potential IP-based issues.'
  },
  {
    metricId: 'onsite_technical_charset',
    name: 'Charset',
    module: 'onsite',
    category: 'Technical Health',
    subCategory: 'Crawlability',
    type: 'categorical',
    weight: 60,
    impactLevel: 'medium',
    description: 'Checks the character encoding (e.g., UTF-8).',
    whyItMatters: 'Correct charset ensures text is displayed correctly for users and search engines.'
  },
  {
    metricId: 'onsite_technical_robots_txt_exists',
    name: 'Robots.txt exists',
    module: 'onsite',
    category: 'Technical Health',
    subCategory: 'Crawlability',
    type: 'boolean',
    weight: 80,
    impactLevel: 'high',
    description: 'Checks if robots.txt file exists.',
    whyItMatters: 'Guides search engine crawlers on which pages to index.'
  },
  {
    metricId: 'onsite_technical_xml_sitemap_exists',
    name: 'XML Sitemap exists',
    module: 'onsite',
    category: 'Technical Health',
    subCategory: 'Crawlability',
    type: 'boolean',
    weight: 85,
    impactLevel: 'high',
    description: 'Checks if an XML sitemap exists.',
    whyItMatters: 'Helps search engines discover and crawl all pages on your site.'
  },
  {
    metricId: 'onsite_technical_indexation_status',
    name: 'Indexation Status',
    module: 'onsite',
    category: 'Technical Health',
    subCategory: 'Crawlability',
    type: 'boolean',
    weight: 100,
    impactLevel: 'critical',
    description: 'Checks if the page is indexable (not blocked by noindex).',
    whyItMatters: 'Non-indexable pages won\'t appear in search results.'
  },
  {
    metricId: 'onsite_technical_hreflang_tags',
    name: 'Hreflang Tags',
    module: 'onsite',
    category: 'Technical Health',
    subCategory: 'Internationalization',
    type: 'boolean',
    weight: 75,
    impactLevel: 'medium',
    description: 'Checks for hreflang tags for international sites.',
    whyItMatters: 'Ensures users see the correct language version in search results.'
  },
  {
    metricId: 'onsite_technical_canonical_tags',
    name: 'Canonical Tags',
    module: 'onsite',
    category: 'Technical Health',
    subCategory: 'Crawlability',
    type: 'boolean',
    weight: 90,
    impactLevel: 'high',
    description: 'Checks for canonical tags to prevent duplicate content.',
    whyItMatters: 'Tells search engines which version of a page is the authoritative one.'
  },
  {
    metricId: 'onsite_technical_redirects_count',
    name: 'Redirects Count',
    module: 'onsite',
    category: 'Technical Health',
    subCategory: 'Infrastructure',
    type: 'numeric',
    weight: 65,
    impactLevel: 'medium',
    description: 'Counts the number of redirects on the page.',
    whyItMatters: 'Excessive redirects increase load time and can confuse crawlers.'
  }
  // ... more metrics to be added in subsequent turns
];
