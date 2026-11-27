export const aiVisibilityMetricsBatch1 = [
  // Category 1: AI Citation & Brand Presence
  // Subcategory: Citation Metrics
  {
    metricId: 'ai_citation_brand_brand_citation_count',
    name: 'Brand Citation Count',
    module: 'ai_visibility',
    category: 'AI Citation & Brand Presence',
    subCategory: 'Citation Metrics',
    type: 'numeric',
    weight: 95,
    impactLevel: 'critical',
    description: 'Times brand cited in AI-generated answers.',
    whyItMatters: 'Direct measure of AI visibility and brand authority in LLM responses.'
  },
  {
    metricId: 'ai_citation_brand_citation_share_of_voice',
    name: 'Citation Share of Voice',
    module: 'ai_visibility',
    category: 'AI Citation & Brand Presence',
    subCategory: 'Citation Metrics',
    type: 'percentage',
    weight: 90,
    impactLevel: 'critical',
    description: 'Brand citations vs competitor citations in AI.',
    whyItMatters: 'Competitive positioning in AI-driven search landscape.'
  },
  {
    metricId: 'ai_citation_brand_summarization_inclusion_rate',
    name: 'Summarization Inclusion Rate',
    module: 'ai_visibility',
    category: 'AI Citation & Brand Presence',
    subCategory: 'Citation Metrics',
    type: 'percentage',
    weight: 85,
    impactLevel: 'high',
    description: 'Percentage of target prompts where brand appears.',
    whyItMatters: 'Measures consistency of AI visibility across queries.'
  },
  {
    metricId: 'ai_citation_brand_ai_visibility_score',
    name: 'AI Visibility Score',
    module: 'ai_visibility',
    category: 'AI Citation & Brand Presence',
    subCategory: 'Citation Metrics',
    type: 'score',
    weight: 100,
    impactLevel: 'critical',
    description: 'Composite AI presence score 0–100.',
    whyItMatters: 'Single metric for overall AI search visibility.'
  },
  {
    metricId: 'ai_citation_brand_chatgpt_citation_detected',
    name: 'ChatGPT Citation Detected',
    module: 'ai_visibility',
    category: 'AI Citation & Brand Presence',
    subCategory: 'Citation Metrics',
    type: 'boolean',
    weight: 90,
    impactLevel: 'critical',
    description: 'Brand cited in ChatGPT responses.',
    whyItMatters: 'ChatGPT is the most widely used AI assistant.'
  },
  {
    metricId: 'ai_citation_brand_perplexity_citation_detected',
    name: 'Perplexity Citation Detected',
    module: 'ai_visibility',
    category: 'AI Citation & Brand Presence',
    subCategory: 'Citation Metrics',
    type: 'boolean',
    weight: 85,
    impactLevel: 'high',
    description: 'Brand cited in Perplexity responses.',
    whyItMatters: 'Perplexity is a leading AI search engine with growing adoption.'
  },
  {
    metricId: 'ai_citation_brand_google_ai_overview_citation',
    name: 'Google AI Overview Citation',
    module: 'ai_visibility',
    category: 'AI Citation & Brand Presence',
    subCategory: 'Citation Metrics',
    type: 'boolean',
    weight: 95,
    impactLevel: 'critical',
    description: 'Brand cited in Google AI Overviews.',
    whyItMatters: 'Google AI Overviews appear at the top of search results.'
  },
  {
    metricId: 'ai_citation_brand_gemini_citation_detected',
    name: 'Gemini Citation Detected',
    module: 'ai_visibility',
    category: 'AI Citation & Brand Presence',
    subCategory: 'Citation Metrics',
    type: 'boolean',
    weight: 80,
    impactLevel: 'high',
    description: 'Brand cited in Gemini responses.',
    whyItMatters: 'Gemini is Google\'s flagship AI model with growing integration.'
  },
  {
    metricId: 'ai_citation_brand_prompt_coverage_gap',
    name: 'Prompt Coverage Gap',
    module: 'ai_visibility',
    category: 'AI Citation & Brand Presence',
    subCategory: 'Citation Metrics',
    type: 'numeric',
    weight: 85,
    impactLevel: 'high',
    description: 'Number of target queries where competitors appear but brand doesn\'t.',
    whyItMatters: 'Identifies opportunities to improve AI visibility.'
  },
  // Subcategory: Sentiment in AI
  {
    metricId: 'ai_citation_sentiment_ai_mention_sentiment',
    name: 'AI Mention Sentiment',
    module: 'ai_visibility',
    category: 'AI Citation & Brand Presence',
    subCategory: 'Sentiment in AI',
    type: 'categorical',
    weight: 80,
    impactLevel: 'high',
    description: 'Tone of AI mentions (positive, neutral, negative).',
    whyItMatters: 'Sentiment affects brand perception in AI-driven discovery.'
  },
  {
    metricId: 'ai_citation_sentiment_ai_description_accuracy',
    name: 'AI Description Accuracy',
    module: 'ai_visibility',
    category: 'AI Citation & Brand Presence',
    subCategory: 'Sentiment in AI',
    type: 'boolean',
    weight: 85,
    impactLevel: 'high',
    description: 'AI accurately describes brand/product.',
    whyItMatters: 'Inaccurate AI descriptions can mislead potential customers.'
  },
  {
    metricId: 'ai_citation_sentiment_ai_category_match',
    name: 'AI Category Match',
    module: 'ai_visibility',
    category: 'AI Citation & Brand Presence',
    subCategory: 'Sentiment in AI',
    type: 'boolean',
    weight: 80,
    impactLevel: 'high',
    description: 'AI correctly categorizes brand in its niche.',
    whyItMatters: 'Correct categorization ensures brand appears in relevant queries.'
  }
];
