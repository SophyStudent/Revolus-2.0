export const aiVisibilityMetricsBatch2 = [
  // Category 2: Content Structure for AI
  // Subcategory: Answer Engine Readiness
  {
    metricId: 'ai_content_structure_has_direct_answer_format',
    name: 'Direct Answer Format',
    module: 'ai_visibility',
    category: 'Content Structure for AI',
    subCategory: 'Answer Engine Readiness',
    type: 'boolean',
    weight: 85,
    impactLevel: 'high',
    description: 'Page contains a concise 40–60 word "elevator answer".',
    whyItMatters: 'Direct answers are easily extracted by AI for citations.'
  },
  {
    metricId: 'ai_content_structure_question_based_headings',
    name: 'Question-Based Headings',
    module: 'ai_visibility',
    category: 'Content Structure for AI',
    subCategory: 'Answer Engine Readiness',
    type: 'boolean',
    weight: 80,
    impactLevel: 'high',
    description: 'H2/H3 headings use conversational question format.',
    whyItMatters: 'Question-based headings align with how users query AI.'
  },
  {
    metricId: 'ai_content_structure_faq_schema_present',
    name: 'FAQ Schema Present',
    module: 'ai_visibility',
    category: 'Content Structure for AI',
    subCategory: 'Answer Engine Readiness',
    type: 'boolean',
    weight: 85,
    impactLevel: 'high',
    description: 'FAQPage schema implemented.',
    whyItMatters: 'FAQ schema provides structured Q&A data for AI extraction.'
  },
  {
    metricId: 'ai_content_structure_howto_schema_present',
    name: 'HowTo Schema Present',
    module: 'ai_visibility',
    category: 'Content Structure for AI',
    subCategory: 'Answer Engine Readiness',
    type: 'boolean',
    weight: 80,
    impactLevel: 'high',
    description: 'HowTo schema implemented.',
    whyItMatters: 'HowTo schema helps AI understand step-by-step content.'
  },
  {
    metricId: 'ai_content_structure_definition_blocks_present',
    name: 'Definition Blocks Present',
    module: 'ai_visibility',
    category: 'Content Structure for AI',
    subCategory: 'Answer Engine Readiness',
    type: 'boolean',
    weight: 75,
    impactLevel: 'medium',
    description: 'Clear definition-style content present.',
    whyItMatters: 'Definitions are prime candidates for AI citations.'
  },
  {
    metricId: 'ai_content_structure_structured_data_completeness',
    name: 'Structured Data Completeness',
    module: 'ai_visibility',
    category: 'Content Structure for AI',
    subCategory: 'Answer Engine Readiness',
    type: 'score',
    weight: 85,
    impactLevel: 'high',
    description: 'Schema completeness for AI readability.',
    whyItMatters: 'Complete structured data improves AI understanding.'
  },
  {
    metricId: 'ai_content_structure_content_chunking_score',
    name: 'Content Chunking Score',
    module: 'ai_visibility',
    category: 'Content Structure for AI',
    subCategory: 'Answer Engine Readiness',
    type: 'score',
    weight: 80,
    impactLevel: 'high',
    description: 'Content is broken into small, extractable chunks.',
    whyItMatters: 'Well-chunked content is easier for AI to parse and cite.'
  },
  // Subcategory: EEAT for AI
  {
    metricId: 'ai_content_eeat_author_bio_present',
    name: 'Author Bio Present',
    module: 'ai_visibility',
    category: 'Content Structure for AI',
    subCategory: 'EEAT for AI',
    type: 'boolean',
    weight: 75,
    impactLevel: 'high',
    description: 'Author credentials/bio present.',
    whyItMatters: 'Author credentials signal expertise to AI systems.'
  },
  {
    metricId: 'ai_content_eeat_author_credentials_visible',
    name: 'Author Credentials Visible',
    module: 'ai_visibility',
    category: 'Content Structure for AI',
    subCategory: 'EEAT for AI',
    type: 'boolean',
    weight: 80,
    impactLevel: 'high',
    description: 'Professional credentials shown.',
    whyItMatters: 'Visible credentials enhance trustworthiness for AI evaluation.'
  },
  {
    metricId: 'ai_content_eeat_original_data_present',
    name: 'Original Data Present',
    module: 'ai_visibility',
    category: 'Content Structure for AI',
    subCategory: 'EEAT for AI',
    type: 'boolean',
    weight: 85,
    impactLevel: 'high',
    description: 'Unique data/research cited by AI.',
    whyItMatters: 'Original research increases likelihood of AI citation.'
  },
  {
    metricId: 'ai_content_eeat_external_citations_present',
    name: 'External Citations Present',
    module: 'ai_visibility',
    category: 'Content Structure for AI',
    subCategory: 'EEAT for AI',
    type: 'boolean',
    weight: 75,
    impactLevel: 'medium',
    description: 'Claims backed by verifiable external links.',
    whyItMatters: 'Citations demonstrate thoroughness and credibility.'
  },
  {
    metricId: 'ai_content_eeat_wikipedia_mention',
    name: 'Wikipedia Mention',
    module: 'ai_visibility',
    category: 'Content Structure for AI',
    subCategory: 'EEAT for AI',
    type: 'boolean',
    weight: 90,
    impactLevel: 'critical',
    description: 'Brand referenced on Wikipedia.',
    whyItMatters: 'Wikipedia is a primary source for AI training data.'
  },
  {
    metricId: 'ai_content_eeat_eeat_score',
    name: 'E-E-A-T Score',
    module: 'ai_visibility',
    category: 'Content Structure for AI',
    subCategory: 'EEAT for AI',
    type: 'score',
    weight: 95,
    impactLevel: 'critical',
    description: 'Composite E-E-A-T signal score 0–100.',
    whyItMatters: 'E-E-A-T is critical for AI trust and citation likelihood.'
  }
];
