import { z } from 'zod';

export const freeAuditSchema = z.object({
  url: z.string().min(3).max(2048),
});

export const freeAuditUnlockSchema = z.object({
  url: z.string().min(3).max(2048),
  email: z.string().email(),
});

export const batchAnalyzeKeywordsSchema = z.object({
  domain: z.string().min(3).max(255),
  seedKeywords: z.array(z.string().min(1).max(120)).min(1).max(25).optional(),
  location: z.string().min(2).max(50).default('US'),
  forceRefresh: z.boolean().optional().default(false),
});

export const competitorsOverlapSchema = z.object({
  domain: z.string().min(3).max(255),
  competitors: z.array(z.string().min(3).max(255)).min(1).max(3),
  location: z.string().min(2).max(50).default('US'),
});

export const adsAndLinksSchema = z.object({
  domain: z.string().min(3).max(255),
  competitors: z.array(z.string().min(3).max(255)).max(3).optional().default([]),
});

export const addStrategySchema = z.object({
  siteId: z.string().uuid().optional(),
  domain: z.string().min(3).max(255).optional(),
  keywords: z
    .array(
      z.object({
        keyword: z.string().min(1).max(200),
        location: z.string().max(10).default('US'),
        device: z.string().max(10).default('desktop'),
        searchVolume: z.number().int().nonnegative().optional(),
        cpc: z.number().nonnegative().optional(),
        cluster: z.string().max(120).optional(),
      })
    )
    .min(1)
    .max(100),
  createDrafts: z.boolean().optional().default(true),
});

export const addOutreachProspectsSchema = z.object({
  siteId: z.string().uuid().optional(),
  domain: z.string().min(3).max(255).optional(),
  prospects: z
    .array(
      z.object({
        prospectDomain: z.string().min(3).max(255),
        contactEmail: z.string().email().optional().nullable(),
        campaignType: z
          .enum(['BROKEN_LINK', 'UNLINKED_MENTION', 'LINK_GAP'])
          .default('LINK_GAP'),
      })
    )
    .min(1)
    .max(100),
});

export const onboardingSchema = z.object({
  workspaceName: z.string().min(1).max(120),
  domain: z.string().min(3).max(255),
  cmsType: z.enum(['WORDPRESS', 'SHOPIFY', 'WEBFLOW', 'CUSTOM']).default('CUSTOM'),
  isLocalBusiness: z.boolean().default(false),
  competitors: z.array(z.string().min(3).max(255)).max(3).optional().default([]),
});
