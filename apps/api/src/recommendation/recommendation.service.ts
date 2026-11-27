import { Injectable, Inject } from '@nestjs/common';
import { PRISMA_SERVICE } from '../common/database/database.module';
import { PrismaClient, Recommendation } from '@repo/database';

interface RecommendationTemplate {
  title: string;
  description: string;
  steps: string[];
  expectedImpact: string;
  difficulty: 'easy' | 'medium' | 'hard';
  estimatedTime: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
}

@Injectable()
export class RecommendationService {
  constructor(@Inject(PRISMA_SERVICE) private prisma: PrismaClient) {}

  private recommendationTemplates: Record<string, RecommendationTemplate> = {
    // Onsite SEO - Technical Health
    'missing-ssl': {
      title: 'Enable HTTPS/SSL Certificate',
      description: 'Your site is not using HTTPS, which is a critical security and SEO ranking factor.',
      steps: [
        'Purchase an SSL certificate from your hosting provider or use Let\'s Encrypt (free)',
        'Install the SSL certificate on your server',
        'Update all internal links to use https://',
        'Set up 301 redirects from HTTP to HTTPS',
        'Update your sitemap and robots.txt to use HTTPS URLs',
        'Update Google Search Console and Analytics properties'
      ],
      expectedImpact: '+15-20 points in overall SEO score, improved user trust, ranking boost',
      difficulty: 'medium',
      estimatedTime: '2-4 hours',
      priority: 'critical'
    },
    'slow-page-speed': {
      title: 'Improve Page Load Speed',
      description: 'Your page load time exceeds recommended thresholds, negatively impacting user experience and SEO.',
      steps: [
        'Enable Gzip compression on your server',
        'Minify CSS, JavaScript, and HTML files',
        'Optimize and compress images (use WebP format)',
        'Implement browser caching',
        'Use a Content Delivery Network (CDN)',
        'Defer loading of non-critical JavaScript',
        'Remove render-blocking resources'
      ],
      expectedImpact: '+10-15 points in performance score, better user engagement, lower bounce rate',
      difficulty: 'medium',
      estimatedTime: '4-8 hours',
      priority: 'high'
    },
    'missing-meta-description': {
      title: 'Add Meta Description',
      description: 'Your page is missing a meta description, which is crucial for search engine result snippets.',
      steps: [
        'Write a compelling meta description (150-160 characters)',
        'Include your primary keyword naturally',
        'Add a clear call-to-action',
        'Insert the meta tag in your page <head> section: <meta name="description" content="Your description here">',
        'Verify the meta description appears in search results'
      ],
      expectedImpact: '+5 points in visibility score, improved click-through rate from search results',
      difficulty: 'easy',
      estimatedTime: '15-30 minutes',
      priority: 'high'
    },
    'missing-title-tag': {
      title: 'Add Title Tag',
      description: 'Your page is missing a title tag, which is the most important on-page SEO element.',
      steps: [
        'Create a unique, descriptive title (50-60 characters)',
        'Include your primary keyword near the beginning',
        'Add your brand name at the end',
        'Insert the title tag in your page <head> section: <title>Your Title Here</title>',
        'Verify the title appears correctly in browser tabs and search results'
      ],
      expectedImpact: '+10 points in visibility score, critical for search rankings',
      difficulty: 'easy',
      estimatedTime: '10-20 minutes',
      priority: 'critical'
    },
    'missing-h1': {
      title: 'Add H1 Heading',
      description: 'Your page is missing an H1 tag, which helps search engines understand your page topic.',
      steps: [
        'Identify the main topic of your page',
        'Create a clear, keyword-rich H1 heading',
        'Ensure only one H1 tag exists per page',
        'Place the H1 near the top of your content',
        'Make sure the H1 is visible to users (not hidden with CSS)'
      ],
      expectedImpact: '+5 points in content structure score, improved topical relevance',
      difficulty: 'easy',
      estimatedTime: '10-15 minutes',
      priority: 'high'
    },
    'duplicate-h1': {
      title: 'Fix Multiple H1 Tags',
      description: 'Your page has multiple H1 tags, which can confuse search engines about your page topic.',
      steps: [
        'Identify all H1 tags on your page',
        'Keep only the most important H1 (usually the page title)',
        'Convert other H1 tags to H2 or H3 tags based on hierarchy',
        'Ensure proper heading structure (H1 → H2 → H3)',
        'Verify the change doesn\'t break your page styling'
      ],
      expectedImpact: '+3 points in content structure score, clearer page hierarchy',
      difficulty: 'easy',
      estimatedTime: '15-30 minutes',
      priority: 'medium'
    },
    'missing-sitemap': {
      title: 'Create XML Sitemap',
      description: 'Your site is missing an XML sitemap, which helps search engines discover and index your pages.',
      steps: [
        'Generate an XML sitemap using a plugin or online tool',
        'Include all important pages (exclude admin, duplicate, or low-value pages)',
        'Upload the sitemap to your site root: yoursite.com/sitemap.xml',
        'Add the sitemap URL to your robots.txt file',
        'Submit the sitemap to Google Search Console and Bing Webmaster Tools',
        'Set up automatic sitemap updates when content changes'
      ],
      expectedImpact: '+8 points in crawlability score, faster indexing of new content',
      difficulty: 'easy',
      estimatedTime: '30-60 minutes',
      priority: 'high'
    },
    'missing-robots-txt': {
      title: 'Create Robots.txt File',
      description: 'Your site is missing a robots.txt file, which guides search engine crawlers.',
      steps: [
        'Create a robots.txt file in your site root',
        'Add "User-agent: *" to target all crawlers',
        'Specify directories to disallow (e.g., /admin, /private)',
        'Add your sitemap URL: Sitemap: https://yoursite.com/sitemap.xml',
        'Test your robots.txt using Google Search Console',
        'Upload the file to yoursite.com/robots.txt'
      ],
      expectedImpact: '+5 points in crawlability score, better crawler efficiency',
      difficulty: 'easy',
      estimatedTime: '20-30 minutes',
      priority: 'medium'
    },
    'broken-links': {
      title: 'Fix Broken Links',
      description: 'Your site has broken internal or external links, which harm user experience and SEO.',
      steps: [
        'Use a crawler tool to identify all broken links',
        'For internal broken links, update the URLs or remove the links',
        'For external broken links, find replacement URLs or remove them',
        'Set up 301 redirects for moved pages',
        'Implement regular link checking (monthly)',
        'Consider using a broken link checker plugin'
      ],
      expectedImpact: '+5 points in technical health score, improved user experience',
      difficulty: 'medium',
      estimatedTime: '2-4 hours',
      priority: 'medium'
    },
    'missing-alt-text': {
      title: 'Add Alt Text to Images',
      description: 'Your images are missing alt text, which is important for accessibility and image SEO.',
      steps: [
        'Identify all images without alt attributes',
        'Write descriptive alt text for each image (5-15 words)',
        'Include relevant keywords naturally (don\'t keyword stuff)',
        'For decorative images, use empty alt text: alt=""',
        'Add alt attributes to all <img> tags',
        'Verify alt text appears when images fail to load'
      ],
      expectedImpact: '+5 points in accessibility score, improved image search rankings',
      difficulty: 'easy',
      estimatedTime: '1-3 hours depending on image count',
      priority: 'medium'
    },
    'missing-canonical': {
      title: 'Add Canonical Tags',
      description: 'Your pages are missing canonical tags, which can lead to duplicate content issues.',
      steps: [
        'Identify the preferred version of each page',
        'Add canonical tag to page <head>: <link rel="canonical" href="https://yoursite.com/page">',
        'Ensure canonical URLs are absolute (not relative)',
        'Self-reference canonical tags on original pages',
        'For duplicate content, point canonical to the original',
        'Verify canonical tags using Google Search Console'
      ],
      expectedImpact: '+7 points in technical SEO score, prevents duplicate content penalties',
      difficulty: 'medium',
      estimatedTime: '1-2 hours',
      priority: 'high'
    },
    'missing-structured-data': {
      title: 'Implement Structured Data (Schema Markup)',
      description: 'Your site lacks structured data, missing opportunities for rich search results.',
      steps: [
        'Identify appropriate schema types (Article, Product, Organization, etc.)',
        'Use Google\'s Structured Data Markup Helper',
        'Generate JSON-LD schema markup',
        'Add the schema to your page <head> or <body>',
        'Test using Google\'s Rich Results Test tool',
        'Monitor rich results in Google Search Console'
      ],
      expectedImpact: '+10 points in visibility score, potential for rich snippets in search results',
      difficulty: 'medium',
      estimatedTime: '2-4 hours',
      priority: 'high'
    },
    'poor-mobile-usability': {
      title: 'Improve Mobile Usability',
      description: 'Your site has mobile usability issues affecting user experience and mobile rankings.',
      steps: [
        'Implement responsive design using CSS media queries',
        'Ensure text is readable without zooming (minimum 16px font)',
        'Make tap targets at least 48x48 pixels',
        'Avoid horizontal scrolling',
        'Test on multiple mobile devices and screen sizes',
        'Use Google\'s Mobile-Friendly Test tool',
        'Fix issues reported in Google Search Console'
      ],
      expectedImpact: '+12 points in mobile score, better mobile rankings',
      difficulty: 'hard',
      estimatedTime: '8-16 hours',
      priority: 'high'
    },
    'low-text-html-ratio': {
      title: 'Improve Text-to-HTML Ratio',
      description: 'Your page has too much code relative to visible text content.',
      steps: [
        'Minify CSS and JavaScript files',
        'Move inline CSS to external stylesheets',
        'Move inline JavaScript to external files',
        'Remove unnecessary HTML comments',
        'Clean up redundant or unused code',
        'Add more quality text content to your page'
      ],
      expectedImpact: '+4 points in technical health score, faster page load',
      difficulty: 'medium',
      estimatedTime: '2-4 hours',
      priority: 'low'
    },
    'missing-open-graph': {
      title: 'Add Open Graph Tags',
      description: 'Your page is missing Open Graph tags, affecting how it appears when shared on social media.',
      steps: [
        'Add og:title tag with your page title',
        'Add og:description tag with a compelling description',
        'Add og:image tag with a high-quality image (1200x630px recommended)',
        'Add og:url tag with your page URL',
        'Add og:type tag (website, article, etc.)',
        'Test using Facebook\'s Sharing Debugger',
        'Verify appearance on Twitter, LinkedIn, and other platforms'
      ],
      expectedImpact: '+6 points in social SEO score, improved social media engagement',
      difficulty: 'easy',
      estimatedTime: '30-45 minutes',
      priority: 'medium'
    },
    'low-domain-authority': {
      title: 'Build Domain Authority',
      description: 'Your domain authority is low, indicating a need for more high-quality backlinks.',
      steps: [
        'Create high-quality, shareable content',
        'Reach out for guest posting opportunities',
        'Build relationships with industry influencers',
        'Get listed in relevant directories',
        'Create linkable assets (infographics, research, tools)',
        'Monitor and disavow toxic backlinks',
        'Focus on earning links from high-authority domains'
      ],
      expectedImpact: '+15-25 points in authority score over 6-12 months, improved rankings',
      difficulty: 'hard',
      estimatedTime: 'Ongoing effort',
      priority: 'high'
    },
    'thin-content': {
      title: 'Expand Content Depth',
      description: 'Your page has thin content that may not satisfy user intent or rank well.',
      steps: [
        'Research competitor content length and depth',
        'Identify user questions and search intent',
        'Add comprehensive information (aim for 1000+ words for key pages)',
        'Include relevant examples, case studies, or data',
        'Add images, videos, or infographics',
        'Ensure content is well-structured with headings',
        'Focus on quality over quantity'
      ],
      expectedImpact: '+10 points in content quality score, improved rankings and engagement',
      difficulty: 'medium',
      estimatedTime: '4-8 hours per page',
      priority: 'high'
    },
    'keyword-stuffing': {
      title: 'Fix Keyword Stuffing',
      description: 'Your content has excessive keyword usage, which can trigger search engine penalties.',
      steps: [
        'Identify over-optimized keywords',
        'Rewrite content to sound natural',
        'Aim for 1-2% keyword density',
        'Use synonyms and related terms',
        'Focus on user experience over keyword placement',
        'Remove unnecessary keyword repetitions',
        'Ensure content reads naturally'
      ],
      expectedImpact: '+5 points in content quality score, avoid penalties',
      difficulty: 'easy',
      estimatedTime: '1-2 hours',
      priority: 'high'
    },
    'poor-readability': {
      title: 'Improve Content Readability',
      description: 'Your content is difficult to read, which can increase bounce rates.',
      steps: [
        'Break long paragraphs into shorter ones (3-4 sentences max)',
        'Use bullet points and numbered lists',
        'Add subheadings (H2, H3) every 300-400 words',
        'Use simple, clear language (aim for 8th-grade reading level)',
        'Increase font size (minimum 16px)',
        'Improve line spacing and contrast',
        'Add white space between sections'
      ],
      expectedImpact: '+7 points in readability score, lower bounce rate, better engagement',
      difficulty: 'easy',
      estimatedTime: '2-3 hours',
      priority: 'medium'
    },
    'missing-internal-links': {
      title: 'Add Internal Links',
      description: 'Your page lacks internal links, missing opportunities to distribute link equity and improve navigation.',
      steps: [
        'Identify relevant pages to link to',
        'Add 3-5 contextual internal links per page',
        'Use descriptive anchor text (not "click here")',
        'Link to both high-priority and related pages',
        'Ensure links are natural and add value',
        'Create a logical site structure',
        'Update older content with links to new pages'
      ],
      expectedImpact: '+6 points in site structure score, improved crawlability and user navigation',
      difficulty: 'easy',
      estimatedTime: '1-2 hours',
      priority: 'medium'
    }
  };

  async generateRecommendationsForIssue(
    issueId: string,
    issueType: string,
    severity: string,
    metricValue: any
  ) {
    const template = this.recommendationTemplates[issueType];

    if (!template) {
      // Generic recommendation if no template exists
      return this.createGenericRecommendation(issueId, issueType, severity);
    }

    // Create recommendation in database
    const recommendation = await this.prisma.recommendation.create({
      data: {
        recommendationId: `rec_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        module: 'unknown',
        category: 'unknown',
        subCategory: 'unknown',
        metricId: 'unknown',
        issueId,
        title: template.title,
        description: template.description,
        steps: template.steps,
        expectedImpact: template.expectedImpact,
        difficulty: template.difficulty,
        estimatedTime: template.estimatedTime,
        priority: template.priority,
        status: 'pending'
      }
    });

    return recommendation;
  }

  private async createGenericRecommendation(
    issueId: string,
    issueType: string,
    severity: string
  ) {
    return this.prisma.recommendation.create({
      data: {
        recommendationId: `rec_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        module: 'unknown',
        category: 'unknown',
        subCategory: 'unknown',
        metricId: 'unknown',
        issueId,
        title: `Fix ${issueType.replace(/-/g, ' ')}`,
        description: `This issue requires attention to improve your SEO performance.`,
        steps: [
          'Analyze the specific issue details',
          'Research best practices for this metric',
          'Implement the recommended changes',
          'Test the changes',
          'Monitor the impact'
        ],
        expectedImpact: 'Improved SEO score',
        difficulty: 'medium',
        estimatedTime: '1-2 hours',
        priority: severity === 'critical' ? 'critical' : severity === 'high' ? 'high' : 'medium',
        status: 'pending'
      }
    });
  }

  async getRecommendationsForIssue(issueId: string) {
    return this.prisma.recommendation.findMany({
      where: { issueId },
      orderBy: { createdAt: 'desc' }
    });
  }

  async getRecommendationsForScan(scanId: string): Promise<Recommendation[]> {
    return this.prisma.recommendation.findMany({
      where: {
        issue: {
          scanId
        }
      },
      include: {
        issue: {
          include: {
            metric: true
          }
        }
      },
      orderBy: { priority: 'desc' }
    });
  }

  async updateRecommendationStatus(
    recommendationId: string,
    status: 'pending' | 'in_progress' | 'completed' | 'dismissed'
  ) {
    return this.prisma.recommendation.update({
      where: { id: recommendationId },
      data: { status }
    });
  }

  async getRecommendationsByPriority(scanId: string, priority: string): Promise<Recommendation[]> {
    return this.prisma.recommendation.findMany({
      where: {
        priority,
        issue: {
          scanId
        }
      },
      include: {
        issue: {
          include: {
            metric: true
          }
        }
      }
    });
  }
}
