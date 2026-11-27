export const localMetricsBatch5 = [
  // Category 5: Local Rankings
  // Subcategory: Local SERP Visibility
  {
    metricId: 'local_rankings_pack_local_pack_rank',
    name: 'Local Pack Rank',
    module: 'local',
    category: 'Local Rankings',
    subCategory: 'Local SERP Visibility',
    type: 'numeric',
    weight: 100,
    impactLevel: 'critical',
    description: 'Position in Google 3-Pack for target keywords.',
    whyItMatters: 'Local pack is the most visible local search feature.'
  },
  {
    metricId: 'local_rankings_pack_local_pack_presence',
    name: 'Local Pack Presence',
    module: 'local',
    category: 'Local Rankings',
    subCategory: 'Local SERP Visibility',
    type: 'boolean',
    weight: 95,
    impactLevel: 'critical',
    description: 'Appearing in local pack at all.',
    whyItMatters: 'Local pack visibility drives significant traffic.'
  },
  {
    metricId: 'local_rankings_pack_local_serp_visibility_score',
    name: 'Local SERP Visibility Score',
    module: 'local',
    category: 'Local Rankings',
    subCategory: 'Local SERP Visibility',
    type: 'score',
    weight: 90,
    impactLevel: 'high',
    description: 'Share of Local Voice (SoLV) estimate.',
    whyItMatters: 'Measures overall local search dominance.'
  },
  {
    metricId: 'local_rankings_keywords_local_keyword_count',
    name: 'Local Keyword Count',
    module: 'local',
    category: 'Local Rankings',
    subCategory: 'Local SERP Visibility',
    type: 'numeric',
    weight: 75,
    impactLevel: 'medium',
    description: 'Number of geo-targeted keywords tracked.',
    whyItMatters: 'Breadth of local keyword coverage.'
  },
  {
    metricId: 'local_rankings_keywords_avg_local_rank',
    name: 'Average Local Rank',
    module: 'local',
    category: 'Local Rankings',
    subCategory: 'Local SERP Visibility',
    type: 'numeric',
    weight: 85,
    impactLevel: 'high',
    description: 'Average position for local keywords.',
    whyItMatters: 'Overall local ranking performance.'
  },
  {
    metricId: 'local_rankings_keywords_top_3_local_keywords',
    name: 'Top 3 Local Keywords',
    module: 'local',
    category: 'Local Rankings',
    subCategory: 'Local SERP Visibility',
    type: 'numeric',
    weight: 90,
    impactLevel: 'high',
    description: 'Number of local keywords in top 3.',
    whyItMatters: 'Top 3 positions capture majority of clicks.'
  },
  {
    metricId: 'local_rankings_keywords_local_keyword_growth',
    name: 'Local Keyword Growth',
    module: 'local',
    category: 'Local Rankings',
    subCategory: 'Local SERP Visibility',
    type: 'percentage',
    weight: 80,
    impactLevel: 'high',
    description: 'Month-over-month local ranking improvement.',
    whyItMatters: 'Tracks local SEO momentum.'
  },
  // Category 6: On-Page Local SEO Signals
  // Subcategory: Local Content Signals
  {
    metricId: 'local_onpage_signals_local_schema_present',
    name: 'Local Schema Present',
    module: 'local',
    category: 'On-Page Local SEO Signals',
    subCategory: 'Local Content Signals',
    type: 'boolean',
    weight: 90,
    impactLevel: 'high',
    description: 'LocalBusiness schema present.',
    whyItMatters: 'Schema helps search engines understand local business data.'
  },
  {
    metricId: 'local_onpage_signals_service_area_schema',
    name: 'Service Area Schema',
    module: 'local',
    category: 'On-Page Local SEO Signals',
    subCategory: 'Local Content Signals',
    type: 'boolean',
    weight: 85,
    impactLevel: 'high',
    description: 'ServiceArea schema set for service businesses.',
    whyItMatters: 'Defines geographic service coverage.'
  },
  {
    metricId: 'local_onpage_signals_geo_coordinates_in_schema',
    name: 'Geo Coordinates in Schema',
    module: 'local',
    category: 'On-Page Local SEO Signals',
    subCategory: 'Local Content Signals',
    type: 'boolean',
    weight: 80,
    impactLevel: 'high',
    description: 'Lat/lng in LocalBusiness schema.',
    whyItMatters: 'Precise location data improves local relevance.'
  },
  {
    metricId: 'local_onpage_signals_nap_in_html',
    name: 'NAP in HTML',
    module: 'local',
    category: 'On-Page Local SEO Signals',
    subCategory: 'Local Content Signals',
    type: 'boolean',
    weight: 85,
    impactLevel: 'high',
    description: 'NAP in text on website (not just image).',
    whyItMatters: 'Text-based NAP is crawlable and indexable.'
  },
  {
    metricId: 'local_onpage_signals_location_page_present',
    name: 'Location Page Present',
    module: 'local',
    category: 'On-Page Local SEO Signals',
    subCategory: 'Local Content Signals',
    type: 'boolean',
    weight: 80,
    impactLevel: 'high',
    description: 'Dedicated location page exists.',
    whyItMatters: 'Location pages target geo-specific queries.'
  },
  {
    metricId: 'local_onpage_signals_map_embed_present',
    name: 'Map Embed Present',
    module: 'local',
    category: 'On-Page Local SEO Signals',
    subCategory: 'Local Content Signals',
    type: 'boolean',
    weight: 75,
    impactLevel: 'medium',
    description: 'Google Maps embed on contact/location page.',
    whyItMatters: 'Map embeds improve user experience and local signals.'
  },
  {
    metricId: 'local_onpage_signals_local_keyword_in_title',
    name: 'Local Keyword in Title',
    module: 'local',
    category: 'On-Page Local SEO Signals',
    subCategory: 'Local Content Signals',
    type: 'boolean',
    weight: 85,
    impactLevel: 'high',
    description: 'City/location keyword in page title.',
    whyItMatters: 'Title tags are critical for local relevance.'
  },
  {
    metricId: 'local_onpage_signals_local_keyword_in_h1',
    name: 'Local Keyword in H1',
    module: 'local',
    category: 'On-Page Local SEO Signals',
    subCategory: 'Local Content Signals',
    type: 'boolean',
    weight: 80,
    impactLevel: 'high',
    description: 'City/location keyword in H1.',
    whyItMatters: 'H1 reinforces page topic and location.'
  },
  {
    metricId: 'local_onpage_signals_local_keyword_in_meta',
    name: 'Local Keyword in Meta',
    module: 'local',
    category: 'On-Page Local SEO Signals',
    subCategory: 'Local Content Signals',
    type: 'boolean',
    weight: 75,
    impactLevel: 'medium',
    description: 'City/location in meta description.',
    whyItMatters: 'Meta descriptions improve local CTR.'
  }
];
