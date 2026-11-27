export const ONPAGE_NUMERIC_TO_STRING_ID: Record<number, string> = {
    1: 'onpage_page_intent_classification', // Page intent classification
    2: 'onpage_intent_match_score', // Intent match score
    3: 'onpage_query_satisfaction_score', // Query satisfaction score
    4: 'onpage_user_intent_alignment', // User intent alignment
    5: 'onpage_passage_answer_clarity', // Passage answer clarity
    6: 'onpage_passage_indexing_readiness', // Passage indexing readiness
    7: 'onpage_page_level_topical_completeness', // Page-level topical completeness
    8: 'onpage_site_level_topical_completeness', // Site-level topical completeness
    9: 'onpage_topic_coverage_score', // Topic coverage score
    10: 'onpage_subtopic_completeness', // Subtopic completeness
    11: 'onpage_concept_coverage', // Concept coverage
    12: 'onpage_semantic_keyword_coverage', // Semantic keyword coverage
    13: 'onpage_missing_topic_detection', // Missing topic detection
    14: 'onpage_entity_coverage', // Entity coverage
    15: 'onpage_entity_salience', // Entity salience
    16: 'onpage_entity_relationship_graph', // Entity relationship graph
    17: 'onpage_entity_authority_signals', // Entity authority signals
    18: 'onpage_missing_entity_detection', // Missing entity detection
    19: 'onpage_entity_relevance_score', // Entity relevance score
    20: 'onpage_content_depth_vs_competitors', // Content depth vs competitors
    21: 'onpage_topic_gap_vs_competitors', // Topic gap vs competitors
    22: 'onpage_serp_similarity_score', // SERP similarity score
    23: 'onpage_heading_similarity_vs_top_pages', // Heading similarity vs top pages
    24: 'onpage_tf_idf_similarity', // TF-IDF similarity
    25: 'onpage_information_gain_score', // Information gain score
    26: 'onpage_unique_perspective_detection', // Unique perspective detection
    27: 'onpage_original_insight_signals', // Original insight signals
    28: 'onpage_topical_momentum_score', // Topical momentum score
    29: 'onpage_total_word_count', // Total word count
    30: 'onpage_word_count_vs_industry_average', // Word count vs industry average
    31: 'onpage_thin_content_detection', // Thin content detection
    32: 'onpage_bloated_content_detection', // Bloated content detection
    33: 'onpage_external_duplication_detection', // External duplication detection
    34: 'onpage_internal_duplication_detection', // Internal duplication detection
    35: 'onpage_content_originality_percentage', // Content originality percentage
    36: 'onpage_content_creation_date', // Content creation date
    37: 'onpage_last_modification_date', // Last modification date
    38: 'onpage_content_freshness_score', // Content freshness score
    39: 'onpage_content_decay_detection', // Content decay detection
    40: 'onpage_content_update_frequency', // Content update frequency
    41: 'onpage_source_citations_presence', // Source citations presence
    42: 'onpage_sme_fact_checking_signals', // SME fact-checking signals
    43: 'onpage_demonstrated_expertise', // Demonstrated expertise
    44: 'onpage_demonstrated_experience', // Demonstrated experience
    45: 'onpage_content_trustworthiness_signals', // Content trustworthiness signals
    46: 'onpage_unique_value_vs_competitors', // Unique value vs competitors
    47: 'onpage_helpfulness_score', // Helpfulness score
    48: 'onpage_key_takeaways_presence', // Key takeaways presence
    49: 'onpage_tldr_presence', // TL;DR presence
    50: 'onpage_faq_presence', // FAQ presence
    51: 'onpage_qa_presence', // Q&A presence
    52: 'onpage_ai_generated_probability_score', // AI-generated probability score
    53: 'onpage_human_editing_signals', // Human editing signals
    54: 'onpage_original_data_presence', // Original data presence
    55: 'onpage_case_study_presence', // Case study presence
    56: 'onpage_original_research_signals', // Original research signals
    57: 'onpage_paragraph_count', // Paragraph count
    58: 'onpage_average_words_per_paragraph', // Average words per paragraph
    59: 'onpage_average_words_per_sentence', // Average words per sentence
    60: 'onpage_readability_score', // Readability score
    61: 'onpage_grammar_errors', // Grammar errors
    62: 'onpage_spelling_errors', // Spelling errors
    63: 'onpage_h1_count', // H1 count
    64: 'onpage_h2_count', // H2 count
    65: 'onpage_h3_count', // H3 count
    66: 'onpage_h4_count', // H4 count
    67: 'onpage_heading_hierarchy_quality', // Heading hierarchy quality
    68: 'onpage_heading_placement', // Heading placement
    69: 'onpage_heading_keyword_presence', // Heading keyword presence
    70: 'onpage_content_scannability_score', // Content scannability score
    71: 'onpage_information_hierarchy_score', // Information hierarchy score
    72: 'onpage_answer_density_score', // Answer density score
    73: 'onpage_table_of_contents_presence', // Table of contents presence
    74: 'onpage_anchor_jump_links', // Anchor jump links
    75: 'onpage_section_indexing_score', // Section indexing score
    76: 'onpage_text_to_media_ratio', // Text-to-media ratio
    77: 'onpage_font_size', // Font size
    78: 'onpage_font_style', // Font style
    79: 'onpage_line_spacing', // Line spacing
    80: 'onpage_paragraph_spacing', // Paragraph spacing
    81: 'onpage_color_contrast', // Color contrast
    82: 'onpage_keyword_presence_in_url', // Keyword presence in URL
    83: 'onpage_keyword_presence_in_title', // Keyword presence in title
    84: 'onpage_keyword_presence_in_h1', // Keyword presence in H1
    85: 'onpage_keyword_presence_in_h2', // Keyword presence in H2
    86: 'onpage_keyword_presence_in_meta_description', // Keyword presence in meta description
    87: 'onpage_keyword_presence_in_first_sentence', // Keyword presence in first sentence
    88: 'onpage_keyword_prominence_score', // Keyword prominence score
    89: 'onpage_keyword_proximity', // Keyword proximity
    90: 'onpage_keyword_anchor_text_usage', // Keyword anchor text usage
    91: 'onpage_image_alt_keyword_usage', // Image alt keyword usage
    92: 'onpage_long_tail_keyword_ranking', // Long-tail keyword ranking
    93: 'onpage_long_tail_keyword_traffic_potential', // Long-tail keyword traffic potential
    94: 'onpage_semantic_keyword_variations_lsi_synonyms', // Semantic keyword variations (LSI / synonyms)
    95: 'onpage_semantic_keyword_diversity_score', // Semantic keyword diversity score
    96: 'onpage_missing_semantic_keywords_vs_competitors', // Missing semantic keywords vs competitors
    97: 'onpage_keyword_cannibalization_detection', // Keyword cannibalization detection
    98: 'onpage_number_of_internal_links_pointing_to_page', // Number of internal links pointing to page
    99: 'onpage_internal_link_relevance', // Internal link relevance
    100: 'onpage_internal_link_anchor_text_diversity', // Internal link anchor text diversity
    101: 'onpage_internal_link_authority_score', // Internal link authority score
    102: 'onpage_backlink_equity_flow_within_site', // Backlink equity flow within site
    103: 'onpage_strong_page_linking_signals', // Strong page linking signals
    104: 'onpage_crawl_depth_from_homepage', // Crawl depth from homepage
    105: 'onpage_navigation_inclusion', // Navigation inclusion
    106: 'onpage_breadcrumb_presence', // Breadcrumb presence
    107: 'onpage_broken_links_detection', // Broken links detection
    108: 'onpage_redirect_chains', // Redirect chains
    109: 'onpage_redirect_loops', // Redirect loops
    110: 'onpage_orphan_page_detection', // Orphan page detection
    111: 'onpage_supporting_content_asset_count', // Supporting content asset count
    112: 'onpage_cluster_internal_linking', // Cluster internal linking
    113: 'onpage_topical_cluster_tree', // Topical cluster tree
    114: 'onpage_competitor_cluster_comparison', // Competitor cluster comparison
    115: 'onpage_page_indexed_status', // Page indexed status
    116: 'onpage_robots_directives', // Robots directives
    117: 'onpage_x_robots_tag', // X-Robots-Tag
    118: 'onpage_canonical_tag_presence', // Canonical tag presence
    119: 'onpage_canonical_correctness', // Canonical correctness
    120: 'onpage_page_crawlable_status', // Page crawlable status
    121: 'onpage_robotstxt_blocking_detection', // Robots.txt blocking detection
    122: 'onpage_html_vs_javascript_content_ratio', // HTML vs JavaScript content ratio
    123: 'onpage_javascript_seo_blocking_detection', // JavaScript SEO blocking detection
    124: 'onpage_server_side_vs_client_side_rendering', // Server-side vs client-side rendering
    125: 'onpage_page_included_in_sitemap', // Page included in sitemap
    126: 'onpage_sitemap_last_modified_accuracy', // Sitemap last-modified accuracy
    127: 'onpage_dom_element_count', // DOM element count
    128: 'onpage_page_size', // Page size
    129: 'onpage_js_file_count', // JS file count
    130: 'onpage_css_file_count', // CSS file count
    131: 'onpage_render_blocking_scripts', // Render-blocking scripts
    132: 'onpage_browser_caching', // Browser caching
    133: 'onpage_gzip_compression', // Gzip compression
    134: 'onpage_file_minification', // File minification
    135: 'onpage_core_web_vitals_analysis', // Core Web Vitals analysis
    136: 'onpage_page_loading_sequence', // Page loading sequence
    137: 'onpage_time_to_first_byte', // Time to first byte
    138: 'onpage_image_file_name', // Image file name
    139: 'onpage_image_format', // Image format
    140: 'onpage_image_size', // Image size
    141: 'onpage_image_dimensions', // Image dimensions
    142: 'onpage_image_alt_text', // Image alt text
    143: 'onpage_image_title', // Image title
    144: 'onpage_current_image_location_cdn_same_domain_external', // Current image location (CDN, same domain, external)
    145: 'onpage_image_geotagging_availability', // Image geotagging availability
    146: 'onpage_image_compression', // Image compression
    147: 'onpage_video_title', // Video title
    148: 'onpage_video_metadata', // Video metadata
    149: 'onpage_video_schema', // Video schema
    150: 'onpage_cdn_usage', // CDN usage
    151: 'onpage_cdn_provider', // CDN provider
    152: 'onpage_lazy_loading', // Lazy loading
    153: 'onpage_responsive_media_sizing', // Responsive media sizing
    154: 'onpage_open_graph_tags', // Open Graph tags
    155: 'onpage_twitter_card_tags', // Twitter Card tags
    156: 'onpage_schema_types_detected', // Schema types detected
    157: 'onpage_schema_completeness', // Schema completeness
    158: 'onpage_schema_validation_errors', // Schema validation errors
    159: 'onpage_faq_schema', // FAQ schema
    160: 'onpage_article_schema', // Article schema
    161: 'onpage_product_schema', // Product schema
    162: 'onpage_definition_snippet_readiness', // Definition snippet readiness
    163: 'onpage_list_snippet_readiness', // List snippet readiness
    164: 'onpage_table_snippet_readiness', // Table snippet readiness
    165: 'onpage_video_snippet_readiness', // Video snippet readiness
    166: 'onpage_serp_feature_eligibility_score', // SERP feature eligibility score
    167: 'onpage_visual_explanation_score_diagrams_charts_comparison_tables_infographics', // Visual Explanation Score (diagrams, charts, comparison tables, infographics)
};

export function mapOnpageMetrics(data: any): { metricId: string, value: number }[] {
    const results: { metricId: string, value: number }[] = [];
    if (Array.isArray(data)) {
        for (const item of data) {
            if (item && item.id) {
                const stringId = ONPAGE_NUMERIC_TO_STRING_ID[item.id];
                if (stringId) {
                    results.push({ metricId: stringId, value: item.score ?? 0 });
                }
            }
        }
    }
    return results;
}
