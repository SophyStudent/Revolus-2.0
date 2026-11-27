import { MappedMetric } from '../metric-mapper.service';

/**
 * Maps raw generic scanner category results to specific granular Onsite metrics.
 */
export function mapOnsiteMetrics(category: string, rawData: any): MappedMetric[] {
    const results: MappedMetric[] = [];

    // Helper to safely extract score or fallback
    const getScore = () => typeof rawData?.score === 'number' ? rawData.score : 0;

    switch (category) {
        case 'http-protocol':
            results.push({ metricId: 'onsite_technical_http_protocol', value: getScore(), data: rawData });
            break;

        case 'dns':
            results.push({ metricId: 'onsite_technical_dns_servers', value: getScore(), data: rawData });
            break;

        case 'ip':
            results.push({ metricId: 'onsite_technical_ip_address', value: getScore(), data: rawData });
            break;

        case 'charset':
            results.push({ metricId: 'onsite_technical_charset', value: getScore(), data: rawData });
            break;

        case 'robots':
            results.push({ metricId: 'onsite_technical_robots_txt_exists', value: getScore(), data: rawData });
            break;

        case 'sitemap':
            results.push({ metricId: 'onsite_technical_xml_sitemap_exists', value: getScore(), data: rawData });
            break;

        case 'indexation':
            results.push({ metricId: 'onsite_technical_indexation_status', value: getScore(), data: rawData });
            break;

        case 'hreflang':
            results.push({ metricId: 'onsite_technical_hreflang_tags', value: getScore(), data: rawData });
            break;

        case 'canonicals':
            results.push({ metricId: 'onsite_technical_canonical_tags', value: getScore(), data: rawData });
            break;

        case 'redirects':
            results.push({ metricId: 'onsite_technical_redirects_count', value: getScore(), data: rawData });
            break;

        case 'broken-links':
            results.push({ metricId: 'onsite_technical_broken_links', value: getScore(), data: rawData });
            break;

        case 'url-structure':
            results.push({ metricId: 'onsite_technical_url_structure', value: getScore(), data: rawData });
            break;

        case 'iframe-flash':
            results.push({ metricId: 'onsite_technical_iframe_flash_usage', value: getScore(), data: rawData });
            break;

        case 'deprecated-html':
            results.push({ metricId: 'onsite_technical_deprecated_html', value: getScore(), data: rawData });
            break;

        case 'structured-data':
            results.push({ metricId: 'onsite_technical_structured_data', value: getScore(), data: rawData });
            break;

        case 'tech-stack':
            results.push({ metricId: 'onsite_technical_cms_stack', value: getScore(), data: rawData });
            break;

        case 'core-web-vitals':
            results.push({ metricId: 'onsite_performance_core_web_vitals', value: getScore(), data: rawData });
            break;

        case 'lcp':
            results.push({ metricId: 'onsite_perf_cwv_lcp', value: getScore(), data: rawData });
            break;

        case 'tbt':
            results.push({ metricId: 'onsite_perf_cwv_fid', value: getScore(), data: rawData });
            break;

        case 'cls':
            results.push({ metricId: 'onsite_perf_cwv_cls', value: getScore(), data: rawData });
            break;

        case 'fcp':
            results.push({ metricId: 'onsite_perf_fcp', value: getScore(), data: rawData });
            break;

        case 'speed-index':
            results.push({ metricId: 'onsite_perf_speed_index', value: getScore(), data: rawData });
            break;

        case 'tti':
            results.push({ metricId: 'onsite_perf_tti', value: getScore(), data: rawData });
            break;

        case 'size':
            results.push({ metricId: 'onsite_perf_total_page_size', value: getScore(), data: rawData });
            break;

        case 'payload':
            results.push({ metricId: 'onsite_perf_payload_breakdown', value: getScore(), data: rawData });
            break;

        case 'requests':
            results.push({ metricId: 'onsite_perf_number_of_requests', value: getScore(), data: rawData });
            break;

        case 'compression':
            results.push({ metricId: 'onsite_perf_compression_gzip', value: getScore(), data: rawData });
            break;

        case 'performance':
            results.push({ metricId: 'onsite_perf_ttfb', value: getScore(), data: rawData });
            break;

        case 'inline-css':
            results.push({ metricId: 'onsite_perf_inline_css', value: getScore(), data: rawData });
            break;

        case 'design':
            results.push({ metricId: 'onsite_design_modern_design', value: getScore(), data: rawData });
            break;

        case 'mobile':
            results.push({ metricId: 'onsite_design_viewport_mobile', value: getScore(), data: rawData });
            results.push({ metricId: 'onsite_design_mobile_pagespeed', value: getScore(), data: rawData });
            break;

        case 'images':
            results.push({ metricId: 'onsite_design_image_optimization', value: getScore(), data: rawData });
            break;

        case 'touch-targets':
            results.push({ metricId: 'onsite_design_touch_targets', value: getScore(), data: rawData });
            break;

        case 'favicon':
            results.push({ metricId: 'onsite_design_favicon', value: getScore(), data: rawData });
            break;

        case 'alt-text':
            results.push({ metricId: 'onsite_design_alt_text_coverage', value: getScore(), data: rawData });
            break;

        case 'contrast':
            results.push({ metricId: 'onsite_design_contrast_ratios', value: getScore(), data: rawData });
            break;

        case 'seo':
            results.push({ metricId: 'onsite_visibility_seo_metadata', value: getScore(), data: rawData });
            break;

        case 'open-graph':
            results.push({ metricId: 'onsite_visibility_og_tags', value: getScore(), data: rawData });
            break;

        case 'visibility':
            results.push({ metricId: 'onsite_visibility_organic_traffic', value: getScore(), data: rawData });
            results.push({ metricId: 'onsite_visibility_paid_traffic', value: getScore(), data: rawData });
            results.push({ metricId: 'onsite_visibility_keyword_rankings', value: getScore(), data: rawData });
            results.push({ metricId: 'onsite_visibility_ai_search_readiness', value: getScore(), data: rawData });
            break;

        case 'rendered-content':
            results.push({ metricId: 'onsite_visibility_rendered_content_perc', value: getScore(), data: rawData });
            break;

        case 'serp-simulation':
            results.push({ metricId: 'onsite_visibility_serp_simulation', value: getScore(), data: rawData });
            break;

        case 'domain':
            results.push({ metricId: 'onsite_trust_domain_name_quality', value: getScore(), data: rawData });
            break;

        case 'authority':
            results.push({ metricId: 'onsite_trust_domain_authority', value: getScore(), data: rawData });
            break;

        case 'whois':
            results.push({ metricId: 'onsite_trust_whois_data_privacy', value: getScore(), data: rawData });
            break;

        case 'ssl':
            results.push({ metricId: 'onsite_trust_ssl_certificate', value: getScore(), data: rawData });
            break;

        case 'backlinks':
            results.push({ metricId: 'onsite_trust_total_backlinks', value: getScore(), data: rawData });
            break;

        case 'referring-domains':
            results.push({ metricId: 'onsite_trust_referring_domains', value: getScore(), data: rawData });
            break;

        case 'edu-gov-links':
            results.push({ metricId: 'onsite_trust_edu_gov_links', value: getScore(), data: rawData });
            break;

        case 'subnet-diversity':
            results.push({ metricId: 'onsite_trust_subnet_diversity', value: getScore(), data: rawData });
            break;

        case 'anchor-text':
            results.push({ metricId: 'onsite_trust_anchor_text_distribution', value: getScore(), data: rawData });
            break;

        case 'top-pages':
            results.push({ metricId: 'onsite_trust_top_linked_pages', value: getScore(), data: rawData });
            break;

        case 'security':
            results.push({ metricId: 'onsite_trust_security_headers', value: getScore(), data: rawData });
            break;

        case 'trust':
            results.push({ metricId: 'onsite_trust_pages_presence', value: getScore(), data: rawData });
            break;

        case 'email-security':
            results.push({ metricId: 'onsite_trust_dmarc_spf_dkim', value: getScore(), data: rawData });
            break;

        case 'emails-exposed':
            results.push({ metricId: 'onsite_trust_plain_text_emails', value: getScore(), data: rawData });
            break;

        default:
            // Optional: log unmapped categories or return as-is with null metricId?
            // For now, if unmapped, we return nothing to avoid cluttering DB with nulls, 
            // since scanner.service.ts already saves the raw dump.
            break;
    }

    return results;
}
