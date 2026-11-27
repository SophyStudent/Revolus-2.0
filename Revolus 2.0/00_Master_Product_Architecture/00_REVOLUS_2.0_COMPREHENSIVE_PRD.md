# REVOLUS 2.0 — COMPREHENSIVE PRODUCT REQUIREMENTS DOCUMENT (PRD)

**Version:** 2.1 (Production-Ready & Cross-Team Edition)  
**Audience:** Product Managers, Founders, Designers, Marketing/Sales Teams, Frontend/Backend/DevOps Engineers, and QA  
**Status:** Authoritative Master Specification

---

## 0. Plain-English Executive Summary (For Non-Technical Teams)

### What Is Revolus 2.0?
Most SEO tools (like Semrush, Ahrefs, or our own earlier Revolus v1 prototype) are **passive scorecards**: they scan a website, hand the user a giant list of 200–473 technical problems, and leave the user stuck waiting weeks for a developer to fix them.

**Revolus 2.0 is an Autonomous SEO Operating System.** It turns that overwhelming checklist into a simple, 4-step workflow that **finds opportunities, diagnoses problems, actually fixes the website with 1 click (with an instant "Undo" button), and proves the financial return in both Google Search and AI Search (ChatGPT, Perplexity, Google AI Overviews).**

### Why This Route Wins (Demand, Value & Profitability)
* **Stronger Demand:** Businesses are anxious about losing traffic to AI answers (GEO — Generative Engine Optimization) and tired of 200-page audit PDFs that never get fixed.
* **Higher Value & Pricing Power:** Passive audit tools sell for \$29–\$99/month and suffer high churn. Revolus 2.0 saves real developer hours and delivers client-ready ROI reports, supporting **\$199–\$1,500+/month** plans.
* **Protected Profitability:** Built-in usage quotas, smart Redis caching, and API cost circuit breakers keep gross margins above **75%** per customer.

### Plain-English Glossary (Tech-to-Business Translation)
| Term in This Document | Plain-English Meaning |
| :--- | :--- |
| **4-Engine Studio** | The 4 main workspaces in Revolus: (1) Market Radar, (2) Audit & Content Studio, (3) 1-Click Fix Engine, (4) Rank, AI & ROI Tracker. |
| **Level 1 / 2 / 3 Views** | **Level 1:** Top 3-second summary bar. **Level 2:** Main working tables/editor. **Level 3:** Slide-out side panel for deep technical details. |
| **GEO (Generative Engine Optimization)** | Tracking and improving how often AI tools (Google AI Overviews, ChatGPT, Perplexity) recommend and link to your brand. |
| **DOM / AST Inspection** | Reading the exact building blocks (HTML code) of a webpage so Revolus can point to the exact line that needs fixing. |
| **GitHub PR (Pull Request)** | Sending a ready-to-review code fix directly to a company's developers so they just click "Merge" instead of writing it themselves. |
| **Edge HTMLRewriter (Cloudflare)** | Updating a webpage's SEO tags or redirects instantaneously on the network before a visitor sees the page—no origin server edits needed. |
| **Rollback Time Machine** | Taking a complete backup snapshot before any fix goes live so users can revert a change with 1 click if anything looks off. |
| **Multi-Tenant / Workspace** | Keeping each agency's and each client's websites, data, and billing 100% isolated and private. |
| **BullMQ / Redis** | A background task queue so heavy website scans run smoothly in the background without freezing the user's screen. |

---

## 1. End-to-End User Journey (From First Visit to Loyal Customer)

Every user—whether a solo business owner, in-house marketing lead, or digital agency managing 50 clients—follows one unified journey designed to reach the **"Magic Moment"** (deploying their first real SEO fix in 1 click) within 24 hours.

```mermaid
flowchart LR
    A["1. Public Homepage<br/>(Free Instant URL Audit)"] --> B["2. Sign-Up & Auth<br/>(Email/SSO + Verify)"]
    B --> C["3. 3-Step Onboarding<br/>(Domain, CMS/Git, Team)"]
    C --> D["4. Studio 1: Market Radar<br/>(Find Keyword & Ad Gaps)"]
    D --> E["5. Studio 2: Audit & Content<br/>(Fix Tech + Live Editor)"]
    E --> F["6. Studio 3: 1-Click Deploy<br/>★ MAGIC MOMENT ★<br/>(PR / CMS / Edge + Rollback)"]
    F --> G["7. Studio 4: Tracking & GEO<br/>(Google Rank + AI Citations + GA4 ROI)"]
    G --> H["8. Client Delivery & Growth<br/>(White-Label PDF + Alerts + Renewal)"]
    H -.->|"Continuous Loop"| D
```

### Step-by-Step Walkthrough
1. **Discovery & Free Lead Magnet (`/`):** A visitor lands on `revolus.com`, types their website URL into the Free SEO Autopilot Audit box, and within 3 seconds sees a real 0–100 Health Score and a blurred/teased preview of a Level 3 code fix. Entering a work email unlocks the full fix preview.
2. **Account Creation & Security (`/sign-up`, `/sign-in`, `/forgot-password`):** The user creates an account (Email + Password, Google SSO, or Microsoft SSO), verifies their email, and optionally enables 2FA. An **Organization** and first **Workspace** are created automatically.
3. **3-Step Guided Onboarding (`/onboarding`):**
   * *Step 1:* Add primary website domain + optional competitors.
   * *Step 2:* Connect integrations (WordPress, Shopify, Webflow, GitHub, Cloudflare, Google Search Console, GA4, Google Business Profile) or choose "Audit-Only Mode" to start immediately.
   * *Step 3:* Invite teammates or client viewers and launch the initial automated crawl.
4. **Studio 1 — Find What to Target:** The user discovers untapped keywords where competitors rank, checks competitor Google Ads, and identifies high-authority backlink prospects. Clicking **"+ Add to Strategy"** sends those keywords straight to Studio 2 and Studio 4.
5. **Studio 2 — Diagnose & Optimize Content:** The user views prioritized technical/local issues (instead of 473 raw checkboxes) and opens the split-screen **Live Content Studio** to rewrite pages against real-time NLP/entity scores and generate FAQ/Article schema. Clicking **"Send to Execution Engine"** queues the fix.
6. **Studio 3 — Deploy Fixes in 1 Click (The Magic Moment):** The user reviews staged fixes in a clean Before/After diff view, previews the live change, and clicks **"Approve & Push"** (via GitHub PR, WordPress/Shopify/Webflow API, or Cloudflare Edge). A full snapshot is saved first so **"Rollback"** is always one click away.
7. **Studio 4 — Prove Traditional & AI Search ROI:** Daily tracking shows Google keyword positions alongside **AI Search citations** (Google AI Overviews, Perplexity, SearchGPT), Social presence, Local GBP performance, and real **GA4 traffic/revenue**.
8. **Agency Retention & Expansion:** Agencies export white-label branded PDFs or share a read-only client portal link, receive Slack/email alerts if rankings drop, and add more client workspaces as their business grows.

---

## 2. Product Tree & System Architecture

### 2.1 Product Feature Tree (Complete Functional Map)
This product tree shows **every surface, studio, and preserved v1 capability** in plain terms so product, design, engineering, and sales stay aligned on scope.

```mermaid
graph TD
    ROOT["REVOLUS 2.0 PLATFORM"]
    
    ROOT --> PUB["Public Marketing & Acquisition"]
    PUB --> PUB1["Homepage & Value Prop"]
    PUB --> PUB2["Free Instant URL Auditor"]
    PUB --> PUB3["Pricing & ROI Calculator"]
    PUB --> PUB4["Programmatic Comparison / Guides"]
    PUB --> PUB5["Legal: Terms, Privacy, DPA, Cookie Consent"]

    ROOT --> AUTH["Auth, Onboarding & Tenant Settings"]
    AUTH --> AUTH1["Sign-Up, Sign-In, Forgot/Reset Password, Email Verify"]
    AUTH --> AUTH2["Google & Microsoft SSO + TOTP 2FA"]
    AUTH --> AUTH3["Organization -> Workspace -> Site Hierarchy"]
    AUTH --> AUTH4["RBAC Roles & Team Invitations"]
    AUTH --> AUTH5["3-Step Onboarding Wizard & Integrations Vault"]

    ROOT --> S1["Studio 1: Market Intelligence"]
    S1 --> S1A["Competitor Matrix & 3-Way Overlap"]
    S1 --> S1B["Keyword Research, Intent & Topic Clustering"]
    S1 --> S1C["Paid Ads Intelligence & Cannibalization"]
    S1 --> S1D["Backlink Gap & Toxic Link Prospector"]

    ROOT --> S2["Studio 2: Audit & Optimization (290+ Checks)"]
    S2 --> S2A["Technical Health Console (Onsite 59 metrics + GSC Index)"]
    S2 --> S2B["Live Content Studio (TipTap Split Editor + 167 Onpage metrics)"]
    S2 --> S2C["Local SEO & EXIF Console (67 metrics: GBP, NAP, Citations, Geo-Grid)"]
    S2 --> S2D["Schema Lab & Level 3 Visual DOM/XPath Inspector"]

    ROOT --> S3["Studio 3: Autonomous Execution"]
    S3 --> S3A["Action Dispatch Inbox (4-Tier Safety Guardrails)"]
    S3 --> S3B["GitHub Octokit Automated Pull Requests"]
    S3 --> S3C["Cloudflare Edge HTMLRewriter & Redirects"]
    S3 --> S3D["CMS Connectors (WordPress Plugin, Shopify, Webflow)"]
    S3 --> S3E["Link Outreach & Digital PR Pipeline (Hunter + Instantly)"]
    S3 --> S3F["Snapshot Ledger & 1-Click Rollback Time Machine"]

    ROOT --> S4["Studio 4: Tracking, GEO & Retention"]
    S4 --> S4A["Daily SERP Rank Radar (Desktop/Mobile/Local)"]
    S4 --> S4B["GEO AI Radar (AI Overviews, Perplexity, ChatGPT, Gemini)"]
    S4 --> S4C["Social SEO Presence & Meta/OG Monitor (61 metrics)"]
    S4 --> S4D["GA4 / GSC Revenue & Conversion Attribution"]
    S4 --> S4E["White-Label PDF Builder, Client Portal & Churn Alerts"]

    ROOT --> PLAT["Platform Infrastructure & Admin"]
    PLAT --> PLAT1["Developer Public API, API Keys & Webhooks"]
    PLAT --> PLAT2["Global Cmd+K Palette & AI Assistant"]
    PLAT --> PLAT3["Stripe Billing, Plan Quotas & Usage Metering"]
    PLAT --> PLAT4["SuperAdmin Telemetry, API Burn & Circuit Breakers"]
```

### 2.2 Technical System Architecture Mind Map

```mermaid
graph TD
  User[Enterprise User / Agency Director] --> NextJS[Next.js 15 App Router Frontend]
  
  subgraph Presentation [1. Presentation Layer - 3-Level Hierarchy]
    NextJS --> L1[Level 1: Macro Pulse Ribbon - Global 0-100 Scorecards]
    NextJS --> L2[Level 2: Core Workspace Tabs - Views A, B, C]
    NextJS --> L3[Level 3: Slide-Over Inspection Drawer - 560px Live Diffs & DOM AST]
  end

  subgraph Gateway [2. API Gateway & Access Control]
    NextJS --> NestAPI[NestJS API Gateway / Fastify Adapter]
    NestAPI --> AuthMiddleware[Clerk Multi-Tenant Auth & RBAC Middleware]
    NestAPI --> RateLimiter[Redis Token-Bucket Rate Limiter & Quota Guard]
  end

  subgraph Studios [3. The 4-Engine Studio Core]
    NestAPI --> S1[Studio 1: Market Intelligence & Discovery Engine]
    NestAPI --> S2[Studio 2: Deep Technical Audit & Live Content Studio]
    NestAPI --> S3[Studio 3: Autonomous Execution & Deployment Engine]
    NestAPI --> S4[Studio 4: Tracking, Social/GEO & Retention Engine]
  end

  subgraph Distributed [4. Distributed Compute & Edge]
    S1 & S2 & S4 --> BullMQ[BullMQ Background Workers]
    BullMQ --> Playwright[Playwright Headless Scraper Cluster]
    BullMQ --> PythonNLP[Python NLP & textstat Microservice]
    BullMQ --> DataForSEO[DataForSEO / Serper / GSC / GA4 / GBP / Meta APIs]
    S3 --> CFWorkers[Cloudflare Workers Edge HTMLRewriter - Sub-15ms]
    S3 --> Octokit[GitHub Octokit Automated Pull Request Engine]
    S1 & S2 & S3 & S4 --> LLM[OpenRouter / Claude 3.5 / Gemini / Perplexity Sonar]
  end

  subgraph Storage [5. Multi-Tiered Persistence]
    NestAPI --> Postgres[(PostgreSQL 16 + pgvector - System of Record)]
    NestAPI --> Redis[(Redis 7 - Ephemeral Cache, Locks & Queues)]
    S2 & S3 & S4 --> S3KV[(Cloudflare KV & S3 - DOM Snapshots & PDFs)]
  end
```

---

## 3. Preserved v1 Assets & Zero-Loss Migration Strategy

Revolus 1.0 already has working NestJS scanner services, Prisma models, and 473 defined metrics. Revolus 2.0 **does not throw away working backend logic**—it upgrades the shell, multi-tenancy, and UX while preserving every vital v1 module:

| v1 Module / Asset (Already Built in Repo) | Status in v1 | Target Home in Revolus 2.0 | Migration / Upgrade Action |
| :--- | :---: | :--- | :--- |
| **Onsite SEO (59 metrics)** (`scanner.service.ts`) | Built | **Studio 2** (View A & Level 3 Ledger) | Wrap into BullMQ + Playwright AST + `dom_anomalies`; expose in Level 3 473-metric ledger. |
| **Onpage SEO (167 metrics + Python `textstat` + Google NLP + TextRazor + Plagiarism)** | Built | **Studio 2** (View B Live Content Studio) | Connect real-time TipTap editor (300ms debounce) to existing Python/NLP scoring services. |
| **Local SEO (67 metrics + GBP + Yelp + Citations + EXIF)** (`local-scanner.service.ts`, `exif.service.ts`) | Built | **Studio 2** (View A Local Hub + Level 3) | Preserve GBP/Yelp/Citation/EXIF services; add `local_profiles` persistence + geo-grid UI. |
| **Social Media SEO (61 metrics + Meta Graph API + OG)** (`social-scanner.service.ts`, `meta.service.ts`) | Built | **Studio 4** (Social & Brand Tab) + **Studio 2** (OG cards) | Preserve HTML social crawler + Meta Graph API; surface in Studio 4 Brand Presence & OG auto-fix in Studio 3. |
| **AI Visibility (46 metrics + Multi-LLM Rotation)** (`ai-visibility-scanner.service.ts`, `ai-apis.service.ts`) | Built | **Studio 4** (GEO Intelligence Tab) | Upgrade with `geo_citations` time-series table, Google AIO tracking, and hallucination alerts. |
| **Paid Traffic (31 metrics)** & **Competition (39 metrics)** | Built | **Studio 1** (Views A, B, C) | Connect to Competitor Venn Matrix, Keyword Lab, and Paid Ads/Link Prospector with 72h Redis cache. |
| **473-Metric Scoring & Public API Keys** | Built | **Cross-Studio Core & Dev Portal** | Keep normalized `metrics`, `issues`, `recommendations`, `audit_scores` tables to power Level 1 scores and Level 3 full ledger. |
| **Developer `ApiKey` model & PDF Generator (`jsPDF`)** | Partial | **Developer Portal** & **Studio 4** | Expand `ApiKey` into Workspace-scoped API keys + webhooks; upgrade `jsPDF` to Puppeteer white-label PDFs. |

### 3.1 How Reintegrated v1 Modules Fit v2.0 Without Overwhelming Users (Zero-Fatigue Rules)

Bringing back **Social Media SEO (61 metrics)**, **Local SEO & EXIF Geotagging (67 metrics)**, the **473-Metric Scoring Engine**, and **Developer APIs** makes Revolus 2.0 enterprise-complete **without reviving v1's 7-module clutter**:

1. **Strict 4-Studio Sidebar Rule (Zero Navigation Bloat):** The main sidebar stays locked to 4 Studios (`Intelligence`, `Audit & Optimization`, `Execution Inbox`, `Tracking & GEO`) plus `Settings / Developer API`. Users never see 7 fragmented SEO dashboards.
2. **473-Metric Engine = Invisible Engine, Clean Surface:**
   * *Level 1:* Powers **1 single 0–100 Health Score** + 3 clean category bars (3-second orientation).
   * *Level 2:* Surfaces only **prioritized Action Cards** (*"3 uncompressed images hurt LCP → Send to Studio 3"*), never 473 checkboxes.
   * *Level 3:* Full searchable/CSV-exportable **473-Metric Diagnostic Ledger** opens inside the slide-over drawer only when technical SEOs or agencies click *"View Full Diagnostic Ledger"*.
3. **Local SEO & EXIF Geotagging = Smart Conditional Display:**
   * During onboarding (`Step 1`), users answer one toggle: *"Does this site serve physical/local customers?"*
   * If **No** (e.g., global B2B SaaS), Local GBP/Yelp/EXIF cards stay tucked in a single collapsed pill so SaaS users aren't spammed.
   * If **Yes**, Studio 2 View A reveals the **Local & Maps Hub** (GBP, NAP, 3-Pack Geo-Grid, Reviews) and folds **EXIF GPS geotagging** directly into the Image Optimization action card.
4. **Social Media SEO (61 Metrics) = Split by Job-to-be-Done:**
   * *Technical OG / Twitter Cards (1200×630)* live inside **Studio 2's Live Content Studio** (`Google SERP / Social Card Preview` toggle) and auto-fix in **Studio 3**.
   * *8-Platform Presence, Meta Graph Metrics & Brand Signals* live as **View C (Brand & Social Signals)** inside **Studio 4**, right alongside SERP Ranks, GEO AI Citations, and GA4 Traffic.
5. **Developer API, Webhooks & Outreach:** API Keys/Webhooks live cleanly in **Settings → Developer API**; Link Outreach lives natively in **Studio 1 (Prospect) → Studio 3 View C (Outreach Kanban)**.

---

## 4. Commercial Packaging, Quotas & Unit-Economics Guardrails

To protect profitability (preventing heavy users from burning more in DataForSEO/LLM/Playwright compute than their subscription price), every plan enforces **hard monthly quotas** tracked in `usage_records`:

| Plan Tier | Target Monthly Price | Workspaces / Sites | Crawl Pages / Mo | Tracked Keywords (Daily) | Daily GEO Prompts | AI Content & Fix Credits | Target COGS Ceiling |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Starter** | **\$199 / mo** | 1 Workspace / 3 Sites | 5,000 pages | 250 keywords | 25 prompts (2 engines) | 100 AI actions/mo | < \$45 / mo (>77% GM) |
| **Agency** | **\$499 / mo** | 10 Workspaces / 25 Sites | 50,000 pages | 2,000 keywords | 150 prompts (4 engines) | 1,000 AI actions/mo | < \$120 / mo (>75% GM) |
| **Enterprise** | **\$1,500+ / mo** | Unlimited / Custom | 250,000+ pages | 10,000+ keywords | 1,000+ prompts | Unlimited (fair-use) | Custom SLA |

* **Cost-Protection Rules:**
  1. Static HTML (`axios` + `cheerio`) runs first on all crawls; headless Playwright JS rendering is triggered selectively or capped per plan.
  2. DataForSEO / Serper responses are cached in Redis for **24–72 hours** across requests.
  3. Over-quota requests return HTTP `402 Payment Required` / `429` with an inline upgrade prompt instead of silently burning API credits.

---

## 5. Full List of Production Dependencies

### Frontend Core & UI Kit (`apps/web`)
* `next` (`^15.1.0`), `react` (`^19.0.0`), `react-dom` (`^19.0.0`), `typescript` (`^5.5.0`): Upgraded from v1's Next 14 / React 18.
* `tailwindcss` (`^4.0.0`), `@radix-ui/react-*`, `lucide-react`, `class-variance-authority`, `clsx`, `tailwind-merge`.
* `@tanstack/react-query` (`^5.60.0`), `zustand` (`^5.0.0`), `nuqs` (URL query state).
* `framer-motion` (`^11.11.0`), `recharts` (`^2.13.0`), `@monaco-editor/react` (Studio 3 diff viewer).
* `@tiptap/react`, `@tiptap/starter-kit`, `@tiptap/extension-character-count` (Studio 2 Live Content Editor).
* `posthog-js` (product telemetry & replays), `@clerk/nextjs` (standardized multi-tenant auth).

### Backend Microservices & Workers (`apps/api`)
* `@nestjs/core`, `@nestjs/common`, `@nestjs/platform-fastify` (migrating from Express adapter for throughput).
* `@prisma/client` (`^6.0.0`) & `prisma` (PostgreSQL 16 + `pgvector` extension).
* `ioredis` (`^5.4.0`), `bullmq` (`^5.25.0`), `redlock` (distributed locking).
* `playwright` (`^1.49.0`), `cheerio` (`^1.0.0`), `fast-xml-parser`, `robots-parser`, `exif-parser`, `axios`.
* `@octokit/rest` (`^21.0.0`) (GitHub PR automation), `@cloudflare/workers-types` (Edge HTMLRewriter).
* `stripe` (`^17.4.0`), `@clerk/backend`, `resend` (transactional email: invites, alerts, PDF delivery, password/security notices), `zod` (`^3.23.0`), `puppeteer` (`^23.8.0`).
* **Python NLP Microservice:** Python 3.12+, `fastapi`, `textstat`, `beautifulsoup4`, `pydantic`.

---

## 6. Authentication, Authorization & Multi-Tenancy

### Standardized Auth Provider Decision
Revolus 2.0 standardizes on **Clerk (`@clerk/nextjs` + `@clerk/backend`)** rather than maintaining dual Clerk/NextAuth ambiguity. Clerk natively provides Organizations, Workspace invitations, Email/Password, Google & Microsoft SSO, Email Verification, Password Reset, TOTP 2FA/MFA, and device session revocation—saving 2+ weeks of custom security engineering.

### Multi-Tenant Data Isolation
$$\text{Organization (Billing & Team)} \longrightarrow \text{Workspaces (Client Accounts)} \longrightarrow \text{Sites (Domains)}$$

Using **Prisma 6 Client Extensions (`$extends`)** (replacing deprecated `$use` middleware), every query against tenant-owned models automatically scopes by `organizationId` and `workspaceId` extracted from the verified JWT context:

```typescript
// Prisma 6 Tenant-Scoped Extension
export function withWorkspaceScope(prisma: PrismaClient, workspaceId: string) {
  return prisma.$extends({
    query: {
      $allModels: {
        async $allOperations({ model, operation, args, query }) {
          const scopedModels = ['Site', 'CrawlAudit', 'ExecutionPatch', 'TrackedKeyword', 'ContentDraft', 'ApiKey'];
          if (scopedModels.includes(model) && ['findMany', 'findFirst', 'updateMany', 'deleteMany'].includes(operation)) {
            args.where = { ...(args.where || {}), workspaceId };
          }
          return query(args);
        },
      },
    },
  });
}
```

### Role-Based Access Control (RBAC) Matrix
| Capability / Action | SuperAdmin | Agency Admin | SEO Lead | Developer | Client Viewer |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Platform Telemetry, Circuit Breakers & Billing Overrides | ✅ | ❌ | ❌ | ❌ | ❌ |
| Create Workspaces, Manage Team & Billing | ✅ | ✅ | ❌ | ❌ | ❌ |
| Manage API Keys, Webhooks & CMS/Git Credentials | ✅ | ✅ | ❌ | ✅ (Dev Keys) | ❌ |
| Studio 1 (Market Intelligence) Full Access | ✅ | ✅ | ✅ | 👁️ (Read) | ❌ |
| Studio 2 (Audit, Local & Live Content Studio) | ✅ | ✅ | ✅ | ✅ (Tech) | ❌ |
| Studio 3 Stage, Approve & Dispatch Code Patches | ✅ | ✅ | ✅ | ✅ (Staged) | ❌ |
| Studio 3 Rollback Time Machine Execution | ✅ | ✅ | ✅ | ❌ | ❌ |
| Studio 4 Tracking, GEO, Social & White-Label Reports | ✅ | ✅ | ✅ | 👁️ (Read) | 👁️ (Sanitized) |

---

## 7. Backend System API & Public Developer API

All API endpoints enforce Zod validation, Clerk JWT verification (or `X-Revolus-Api-Key` for public API), and return standardized envelopes:

```json
{
  "success": true,
  "data": {},
  "meta": { "traceId": "req_88f9a0c1", "timestamp": "2026-11-27T01:50:00Z", "executionTimeMs": 14.2 }
}
```

### 7.1 Studio Endpoints (`/api/v1/*`)
* **Studio 1 (Intelligence):**
  * `POST /api/v1/intelligence/keywords/batch-analyze` — Volume, difficulty, CPC, intent clustering (72h Redis cache).
  * `GET /api/v1/intelligence/serp/:keywordId/top100` — Live Top 100 SERP, PAA nodes, and raw JSON for Level 3 drawer.
  * `POST /api/v1/intelligence/competitors/overlap` — 3-way Venn keyword/backlink/ad gap analysis.
* **Studio 2 (Audit, Local & Live Content Studio):**
  * `POST /api/v1/audit/crawl/start` — Enqueues BullMQ crawl (Playwright/Cheerio + SSRF checks + Local/Social scanners).
  * `GET /api/v1/audit/:auditId/metrics` — Returns normalized 473-metric ledger for Level 3 export/inspection.
  * `GET /api/v1/audit/dom-inspect/:nodeId` — Returns exact DOM HTML snippet, XPath, CSS selector, and fix diff.
  * `POST /api/v1/content/score-live` — Real-time (<200ms) TipTap editor scoring via Python `textstat` + NLP entity check.
  * `POST /api/v1/local/scan` — Runs GBP completeness, NAP consistency, citation scraper, and EXIF geotag check.
* **Studio 3 (Autonomous Execution & Outreach):**
  * `POST /api/v1/execution/dispatch-patch` — Creates GitHub PR (`revolus/seo-patch-#id`), pushes CMS update (WP/Shopify/Webflow), or updates Cloudflare KV; saves pre-mutation snapshot.
  * `POST /api/v1/execution/rollback/:patchId` — Atomic rollback (sub-2s for Cloudflare KV / CMS meta; opens automated revert commit/PR for GitHub repos).
  * `POST /api/v1/outreach/campaigns` — Enriches link prospects (Hunter.io) and schedules outreach sequences (Instantly/Lemlist).
* **Studio 4 (Tracking, GEO, Social & Reports):**
  * `GET /api/v1/tracking/geo/citations` — Polls Google AI Overviews, Perplexity Sonar, SearchGPT, and Gemini citations + sentiment.
  * `GET /api/v1/tracking/social/presence` — Social profile presence, OG card health, and Meta Graph metrics.
  * `POST /api/v1/reports/white-label/pdf` — BullMQ + Puppeteer branded PDF report generation.
* **Public Developer API & Webhooks (`/api/v1/public/*`):**
  * `POST /api/v1/developer/keys` & `POST /api/v1/developer/webhooks` — Manage API keys and outbound webhooks (`audit.completed`, `patch.deployed`, `rank.dropped`).
  * `GET /api/v1/public/sites/:siteId/health` & `GET /api/v1/public/sites/:siteId/geo` — Programmatic access for agency BI/Looker/n8n pipelines.

### 7.2 Future-Focused API Endpoints (`/api/v2/*`)
1. `POST /api/v2/geo/reverse-citation-prompt` — Runs 50 conversational variants to identify missing claims needed to win AI citations.
2. `POST /api/v2/agents/dispatch-swarm` — Multi-agent workflow (Researcher → Copywriter → QA) opening tested PRs on rank drops.
3. `POST /api/v2/edge/stream-patch` — Live Cloudflare Workers stream patching in < 10ms.
4. `GET /api/v2/analytics/predict-core-update` — Volatility anomaly forecasting across 50,000 seed keywords.

---

## 8. Database Schema Specification (PostgreSQL 16 + pgvector)

This unified schema merges Revolus 2.0's multi-tenant architecture with Revolus 1.0's 473-metric/issue/recommendation engine so zero data is lost:

```sql
-- 1. Multi-Tenant Identity, Billing & Usage Quotas
CREATE TABLE organizations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    clerk_org_id VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    plan_tier VARCHAR(50) DEFAULT 'STARTER', -- STARTER, AGENCY, ENTERPRISE
    stripe_customer_id VARCHAR(255),
    stripe_subscription_id VARCHAR(255),
    subscription_status VARCHAR(50) DEFAULT 'TRIALING',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    clerk_user_id VARCHAR(255) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    full_name VARCHAR(255),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE workspaces (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    custom_domain VARCHAR(255),
    branding_config JSONB DEFAULT '{}',
    retention_health_score INT DEFAULT 100,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE organization_members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    workspace_id UUID REFERENCES workspaces(id) ON DELETE CASCADE, -- NULL = org-wide admin
    role VARCHAR(50) NOT NULL, -- SUPER_ADMIN, AGENCY_ADMIN, SEO_LEAD, DEVELOPER, CLIENT_VIEWER
    UNIQUE (organization_id, user_id, workspace_id)
);

CREATE TABLE usage_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    billing_period VARCHAR(7) NOT NULL, -- YYYY-MM
    crawled_pages_used INT DEFAULT 0,
    keywords_tracked_used INT DEFAULT 0,
    geo_prompts_used INT DEFAULT 0,
    ai_credits_used INT DEFAULT 0,
    api_cogs_usd NUMERIC(10,4) DEFAULT 0,
    UNIQUE (organization_id, billing_period)
);

-- 2. Sites & Encrypted Platform Connections
CREATE TABLE sites (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    domain VARCHAR(255) NOT NULL,
    cms_type VARCHAR(50) DEFAULT 'CUSTOM', -- WORDPRESS, SHOPIFY, WEBFLOW, CUSTOM
    github_repo VARCHAR(255),
    cloudflare_zone_id VARCHAR(255),
    edge_mode VARCHAR(50) DEFAULT 'NONE', -- CF_WORKER, JS_SNIPPET, NONE
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE connected_platforms (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    site_id UUID NOT NULL REFERENCES sites(id) ON DELETE CASCADE,
    platform VARCHAR(50) NOT NULL, -- GSC, GA4, GBP, GITHUB, CLOUDFLARE, WORDPRESS, SHOPIFY, WEBFLOW, META
    encrypted_credentials TEXT NOT NULL, -- AES-256-GCM via KMS
    expires_at TIMESTAMPTZ,
    status VARCHAR(30) DEFAULT 'ACTIVE',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Studio 2: Audits, Normalized 473 Metrics, DOM Anomalies & Live Content Drafts
CREATE TABLE crawl_audits (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    site_id UUID NOT NULL REFERENCES sites(id) ON DELETE CASCADE,
    status VARCHAR(30) NOT NULL, -- CREATED, QUEUED, CRAWLING, SCORING, COMPLETED, FAILED
    health_score INT NOT NULL DEFAULT 0,
    module_scores JSONB DEFAULT '{}', -- { onsite, onpage, local, social, geo, paid, competition }
    pages_crawled INT NOT NULL DEFAULT 0,
    broken_links_count INT DEFAULT 0,
    cwv_summary JSONB NOT NULL DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE metric_definitions (
    id SERIAL PRIMARY KEY,
    metric_key VARCHAR(150) UNIQUE NOT NULL,
    studio VARCHAR(20) NOT NULL,
    module VARCHAR(50) NOT NULL,
    category VARCHAR(100) NOT NULL,
    subcategory VARCHAR(100),
    value_type VARCHAR(30) NOT NULL, -- boolean, numeric, score, percentage, categorical
    data_source VARCHAR(100) NOT NULL,
    weight NUMERIC(4,2) DEFAULT 1.0
);

CREATE TABLE audit_metrics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    audit_id UUID NOT NULL REFERENCES crawl_audits(id) ON DELETE CASCADE,
    metric_key VARCHAR(150) NOT NULL,
    value_json JSONB NOT NULL,
    normalized_score INT,
    status VARCHAR(20) NOT NULL -- PASS, WARNING, FAIL
);

CREATE TABLE dom_anomalies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    audit_id UUID NOT NULL REFERENCES crawl_audits(id) ON DELETE CASCADE,
    url TEXT NOT NULL,
    selector_path TEXT NOT NULL,
    xpath TEXT NOT NULL,
    severity VARCHAR(20) NOT NULL, -- P0, P1, P2
    issue_type VARCHAR(100) NOT NULL,
    raw_node_html TEXT NOT NULL,
    recommended_fix TEXT NOT NULL
);

CREATE TABLE content_drafts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    site_id UUID NOT NULL REFERENCES sites(id) ON DELETE CASCADE,
    target_url TEXT NOT NULL,
    target_keyword TEXT NOT NULL,
    title_tag TEXT,
    meta_description TEXT,
    body_html TEXT,
    live_score INT DEFAULT 0,
    generated_schema JSONB,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE local_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    site_id UUID NOT NULL REFERENCES sites(id) ON DELETE CASCADE,
    gbp_location_id VARCHAR(255),
    completeness_score INT DEFAULT 0,
    nap_consistency_score INT DEFAULT 0,
    avg_rating NUMERIC(3,2),
    review_count INT DEFAULT 0,
    citations_json JSONB DEFAULT '[]',
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Studio 3: Execution Patches, Rollback Snapshots & Link Outreach
CREATE TABLE execution_patches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    site_id UUID NOT NULL REFERENCES sites(id) ON DELETE CASCADE,
    safety_tier VARCHAR(20) NOT NULL, -- TIER_1_AUTO, TIER_2_PR, TIER_3_REVIEW
    patch_type VARCHAR(50) NOT NULL,
    status VARCHAR(50) NOT NULL, -- STAGED, APPROVED, LIVE, ROLLEDBACK, FAILED
    target_engine VARCHAR(50) NOT NULL, -- GITHUB_PR, CLOUDFLARE_WORKER, WORDPRESS, SHOPIFY, WEBFLOW
    target_url TEXT,
    before_diff TEXT,
    after_diff TEXT,
    pr_number INT,
    pr_url TEXT,
    confidence_score NUMERIC(5,2) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE rollback_snapshots (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    patch_id UUID NOT NULL REFERENCES execution_patches(id) ON DELETE CASCADE,
    pre_mutation_dom_blob_url TEXT NOT NULL,
    sha256_hash VARCHAR(64) NOT NULL,
    kv_cache_key VARCHAR(255) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE outreach_campaigns (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    site_id UUID NOT NULL REFERENCES sites(id) ON DELETE CASCADE,
    prospect_domain VARCHAR(255) NOT NULL,
    contact_email VARCHAR(255),
    campaign_type VARCHAR(50) NOT NULL, -- BROKEN_LINK, UNLINKED_MENTION, LINK_GAP
    status VARCHAR(30) DEFAULT 'PROSPECT', -- PROSPECT, ENRICHED, SENT, REPLIED, ACQUIRED
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Studio 4: Tracking, GEO Citations, Social Presence & Developer Platform
CREATE TABLE tracked_keywords (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    site_id UUID NOT NULL REFERENCES sites(id) ON DELETE CASCADE,
    keyword TEXT NOT NULL,
    location VARCHAR(10) DEFAULT 'US',
    device VARCHAR(10) DEFAULT 'desktop',
    current_rank INT,
    seven_day_delta INT DEFAULT 0,
    search_volume INT,
    cpc NUMERIC(10,2)
);

CREATE TABLE geo_citations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    keyword_id UUID NOT NULL REFERENCES tracked_keywords(id) ON DELETE CASCADE,
    engine VARCHAR(50) NOT NULL, -- GOOGLE_AIO, PERPLEXITY, SEARCHGPT, GEMINI
    is_cited BOOLEAN DEFAULT FALSE,
    citation_position INT,
    sentiment VARCHAR(20), -- POSITIVE, NEUTRAL, NEGATIVE
    synthesized_excerpt TEXT,
    competitor_citations JSONB DEFAULT '[]',
    scraped_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE api_keys (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    key_hash VARCHAR(128) UNIQUE NOT NULL,
    scopes TEXT[] NOT NULL,
    rate_limit_rpm INT DEFAULT 60,
    last_used_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE webhooks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    target_url TEXT NOT NULL,
    secret_encrypted TEXT NOT NULL,
    events TEXT[] NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL,
    workspace_id UUID,
    actor_user_id UUID,
    action VARCHAR(100) NOT NULL,
    resource_type VARCHAR(100) NOT NULL,
    resource_id VARCHAR(100) NOT NULL,
    before_state JSONB,
    after_state JSONB,
    ip_address VARCHAR(45),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Composite Performance Indexes
CREATE INDEX idx_audits_ws_site_time ON crawl_audits (workspace_id, site_id, created_at DESC);
CREATE INDEX idx_patches_ws_status ON execution_patches (workspace_id, status, created_at DESC);
CREATE INDEX idx_keywords_ws_site ON tracked_keywords (workspace_id, site_id);
```

---

## 9. Persistence, Memory & Source of Truth

* **System of Record (PostgreSQL 16 + `pgvector`):** Single source of truth for tenants, audits, 473-metric records, patches, keyword/GEO history, and 1536-dim semantic embeddings. Protected by automated daily snapshots and point-in-time recovery.
* **Ephemeral Memory & Queue (Redis 7):** BullMQ job queues, live crawl socket progress, `redlock` distributed locks, token-bucket rate limiters, and 24–72h SERP/API response caches.
* **Blob & Snapshot Storage (Cloudflare KV & Amazon S3):** Pre-mutation DOM HTML snapshots, rendered white-label PDF reports, and audit screenshots.

---

## 10. Real-World Integration & Operational Guardrails (Critical Production Realities)

1. **Cloudflare Edge Deployment Reality:** Cloudflare Workers can only rewrite HTML if the customer's domain uses Cloudflare DNS or connects via **Cloudflare for SaaS / API Token**. For customers not on Cloudflare, Studio 3 gracefully falls back to **GitHub PR**, **Direct CMS API (WordPress/Shopify/Webflow)**, or a lightweight **1-line JS Edge Tag** (for JSON-LD/meta fallback).
2. **WordPress Meta Field Companion Plugin:** Native WordPress REST API (`WP-JSON`) does not expose third-party SEO plugin fields (Yoast/RankMath) by default. Revolus ships a lightweight open-source **Revolus WP Connector Plugin** (plus Application Password auth) to guarantee reliable title/meta/schema writes.
3. **Accurate Rollback SLAs:** Cloudflare KV edge rewrites and CMS meta API updates revert in **~1.2 seconds**. GitHub PR patches revert via automated **revert commit/PR** and depend on the customer's CI/CD rebuild speed (typically 30s–5m); the UI displays the exact expected SLA per target engine.
4. **Google & Meta OAuth App Verification Lead Time:** Google Search Console, GA4, Google Business Profile, and Meta Graph API require formal app security verification (2–6 weeks). Verification submission starts in Sprint 1—not launch week.
5. **Compliant AI Search (GEO) Polling:** Instead of brittle, ToS-violating browser scraping of ChatGPT/Google, GEO polling uses official/commercial APIs (**Perplexity Sonar API, OpenAI Web Search API, Gemini Grounding, DataForSEO AI Overviews / Serper**).

---

## 11. Admin Dashboard, Analytics & Audit Logs

* **SuperAdmin Control Center:** Active orgs/workspaces, MRR/ARR, real-time API burn rate (DataForSEO, Serper, OpenRouter, Perplexity, Hunter), BullMQ queue telemetry, and a 1-click **Global Circuit Breaker** to pause external scraping or automated Git deployments.
* **Telemetry & Logging:** Structured JSON logs (Pino/Loguru) with `traceId` and `workspaceId`, OpenTelemetry traces to Grafana/Datadog, Sentry error monitoring, PostHog product analytics (`00_REVOLUS_2.0_ANALYTICS_SETUP_AND_EVENT_IMPLEMENTATION_GUIDE.md`), and immutable `audit_logs`.

---

## 12. Security, Legal & Compliance

* **SSRF Mitigation:** Playwright and Axios crawlers validate resolved IPs against RFC 1918 / link-local / loopback ranges (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `127.0.0.0/8`, `169.254.169.254`, IPv6 `::1`/`fc00::/7`) *after* DNS resolution to block DNS rebinding.
* **Credential Vault:** OAuth refresh tokens, GitHub PATs, and Cloudflare/CMS keys encrypted at rest with **AES-256-GCM** via AWS KMS.
* **Legal & Privacy Readiness:** Public `/terms`, `/privacy`, `/dpa` pages, GDPR/CCPA Cookie Consent banner gating PostHog/GA4 scripts, and self-serve Workspace Data Export & Deletion (`DELETE /api/v1/workspaces/:id`).

---

## 13. Validation, Error Handling, Loading States & Responsiveness

* **Validation:** Strict Zod schemas on all API entrypoints; Schema.org JSON-LD AST validator; Cheerio DOM integrity verification before patch staging.
* **Error Handling:** Standardized **RFC 7807 Problem Details** JSON errors with `traceId`; exponential backoff (1s, 2s, 4s + jitter) on external 429/503 responses.
* **Loading & Empty States:** React 19 Suspense streaming, zero-CLS shimmer skeletons, actionable empty states ("Run First Crawl"), and graceful partial-degradation banners if one API degrades.
* **Responsiveness:** Desktop (`>=1280px`) 3-tier layout + 560px Level 3 drawer; Tablet (`768–1279px`) collapsible sidebar + 75% drawer; Mobile (`<768px`) card lists + swipeable full-height bottom sheet. Supports **Obsidian Glass (Dark)** default + optional **Light Mode** for executive printing/client viewing.

---

## 14. Performance Benchmarks, Testing & CI/CD Deployment

* **Benchmarks:** Cloudflare Edge HTMLRewriter **< 15ms**; Next.js 15 TTI **< 800ms**; PostgreSQL 99th-percentile **< 25ms**; Redis SERP/keyword cache hit rate **> 85%**.
* **Testing Strategy:** Unit tests (Vitest/Pytest >= 85% coverage), Integration tests (Supertest + Testcontainers for Postgres/Redis), E2E Playwright tests (Level 1 → 2 → 3 flows + Stripe + Auth), and OWASP ZAP security scans.
* **Deployment Topology:** GitHub Actions CI/CD → Vercel Enterprise (Frontend) + AWS ECS Fargate (NestJS API + Python NLP + isolated 512MB Playwright/Puppeteer workers) + Managed PostgreSQL 16 (RDS/Neon) + Managed Redis 7 + Cloudflare Workers/KV. Blue/green zero-downtime deployments.

### Master PR Inspection Checklist (CI/CD & Senior Review)
1. **Multi-Tenancy:** Every DB query scoped by `organizationId` / `workspaceId` via Prisma `$extends`?
2. **Security & SSRF:** External URLs checked post-DNS against private IP ranges? Tokens AES-256-GCM encrypted? Zod validation on inputs?
3. **Safety & Rollback:** Does every Studio 3 DOM/CMS mutation record a `rollback_snapshots` entry and wire rollback?
4. **Migrations & Indexes:** Non-destructive SQL migrations + composite B-tree indexes?
5. **Quotas & Caching:** Usage metered against plan limits and external API responses cached in Redis?
6. **Tests:** Unit + integration tests passing?
