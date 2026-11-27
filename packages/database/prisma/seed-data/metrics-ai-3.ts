export const aiVisibilityMetricsBatch3 = [
  // Category 3: Technical AI Readiness
  // Subcategory: LLM Accessibility
  {
    metricId: 'ai_technical_llm_llms_txt_present',
    name: 'llms.txt Present',
    module: 'ai_visibility',
    category: 'Technical AI Readiness',
    subCategory: 'LLM Accessibility',
    type: 'boolean',
    weight: 80,
    impactLevel: 'high',
    description: '/llms.txt file exists at domain root.',
    whyItMatters: 'llms.txt provides structured information for AI crawlers.'
  },
  {
    metricId: 'ai_technical_llm_ai_bot_not_blocked',
    name: 'AI Bot Not Blocked',
    module: 'ai_visibility',
    category: 'Technical AI Readiness',
    subCategory: 'LLM Accessibility',
    type: 'boolean',
    weight: 95,
    impactLevel: 'critical',
    description: 'AI crawlers not blocked in robots.txt.',
    whyItMatters: 'Blocking AI bots prevents content from being indexed by AI systems.'
  },
  {
    metricId: 'ai_technical_llm_content_accessible_without_js',
    name: 'Content Accessible Without JS',
    module: 'ai_visibility',
    category: 'Technical AI Readiness',
    subCategory: 'LLM Accessibility',
    type: 'boolean',
    weight: 85,
    impactLevel: 'high',
    description: 'Core content renders without JS.',
    whyItMatters: 'Some AI crawlers may not execute JavaScript.'
  },
  {
    metricId: 'ai_technical_llm_reading_level_score',
    name: 'Reading Level Score',
    module: 'ai_visibility',
    category: 'Technical AI Readiness',
    subCategory: 'LLM Accessibility',
    type: 'score',
    weight: 70,
    impactLevel: 'medium',
    description: 'Flesch-Kincaid reading grade.',
    whyItMatters: 'Clear, accessible language improves AI comprehension.'
  },
  {
    metricId: 'ai_technical_llm_semantic_clarity_score',
    name: 'Semantic Clarity Score',
    module: 'ai_visibility',
    category: 'Technical AI Readiness',
    subCategory: 'LLM Accessibility',
    type: 'score',
    weight: 80,
    impactLevel: 'high',
    description: 'Clarity of language for machine extraction.',
    whyItMatters: 'Clear semantics improve AI understanding and citation accuracy.'
  },
  {
    metricId: 'ai_technical_llm_page_language_declared',
    name: 'Page Language Declared',
    module: 'ai_visibility',
    category: 'Technical AI Readiness',
    subCategory: 'LLM Accessibility',
    type: 'boolean',
    weight: 70,
    impactLevel: 'medium',
    description: 'lang attribute set on HTML tag.',
    whyItMatters: 'Language declaration helps AI process content correctly.'
  },
  // Subcategory: Crawlability for AI
  {
    metricId: 'ai_technical_crawl_gptbot_allowed',
    name: 'GPTBot Allowed',
    module: 'ai_visibility',
    category: 'Technical AI Readiness',
    subCategory: 'Crawlability for AI',
    type: 'boolean',
    weight: 90,
    impactLevel: 'critical',
    description: 'GPTBot allowed in robots.txt.',
    whyItMatters: 'GPTBot crawls content for ChatGPT training and responses.'
  },
  {
    metricId: 'ai_technical_crawl_claudebot_allowed',
    name: 'ClaudeBot Allowed',
    module: 'ai_visibility',
    category: 'Technical AI Readiness',
    subCategory: 'Crawlability for AI',
    type: 'boolean',
    weight: 85,
    impactLevel: 'high',
    description: 'ClaudeBot allowed in robots.txt.',
    whyItMatters: 'ClaudeBot crawls content for Claude AI responses.'
  },
  {
    metricId: 'ai_technical_crawl_perplexitybot_allowed',
    name: 'PerplexityBot Allowed',
    module: 'ai_visibility',
    category: 'Technical AI Readiness',
    subCategory: 'Crawlability for AI',
    type: 'boolean',
    weight: 85,
    impactLevel: 'high',
    description: 'PerplexityBot allowed in robots.txt.',
    whyItMatters: 'PerplexityBot crawls content for Perplexity AI search.'
  },
  {
    metricId: 'ai_technical_crawl_ai_crawler_coverage',
    name: 'AI Crawler Coverage',
    module: 'ai_visibility',
    category: 'Technical AI Readiness',
    subCategory: 'Crawlability for AI',
    type: 'percentage',
    weight: 90,
    impactLevel: 'critical',
    description: 'Percentage of major AI crawlers allowed.',
    whyItMatters: 'Comprehensive AI crawler access maximizes AI visibility.'
  }
];
