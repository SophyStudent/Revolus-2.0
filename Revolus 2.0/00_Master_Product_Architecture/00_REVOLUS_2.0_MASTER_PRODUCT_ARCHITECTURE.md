# REVOLUS 2.0: Master Product & UI Architecture Blueprint
### Complete Redesign of Revolus into the 4-Engine Studio Ecosystem

**Date:** November 2026  
**Document Status:** Approved Master Architecture & Specification  
**Design Philosophy:** Clean Modern SaaS, Progressive Disclosure, Zero Data Fatigue, 100% Action-Oriented.

---

## 1. Executive Summary & Design Paradigm

Revolus is transforming from a traditional **static audit scanner** (which outputs a wall of 473 metrics) into an **Autonomous 4-Engine Studio**. 

Instead of showing users endless boolean checks and confusing cards, Revolus implements **Progressive Disclosure Across 3 View Levels**:
1. **Level 1 (Macro Pulse):** High-level health gauges, trend charts, and monetary/traffic impact summaries (3-second orientation).
2. **Level 2 (The Interactive Studio):** The core work area. Dynamic, split-screen workspaces, side-by-side visual matrixes, and actionable task cards (where work actually happens).
3. **Level 3 (The Diagnostic Ledger):** Slide-over inspector drawers and comprehensive data tables containing all 473+ deep metrics with raw technical values, API responses, and developer logs for power users and agency audits.

---

## 2. Global Metric & Category Allocation Across the 4 Engines

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                                   REVOLUS 2.0 ECOSYSTEM                                │
└────────────────────────────────────────────────────────────────────────────────────────┘
          │                                                               │
          ▼                                                               ▼
┌───────────────────────────────────┐           ┌───────────────────────────────────┐
│ 1. INTELLIGENCE & DISCOVERY       │           │ 2. AUDIT & OPTIMIZATION STUDIO    │
│    "The Market Radar"             │           │    "Diagnostics & Live Content"   │
│                                   │           │                                   │
│ • Existing: Competition (39),     │           │ • Existing: Onsite (59),          │
│   Paid Traffic (31)               │           │   Onpage (167), Local (64)        │
│ • New: Keyword Research & Gaps,   │           │ • New: GSC Indexing, Schema Lab,  │
│   Link Building Prospector        │           │   Split-Screen Surfer-style Studio│
└─────────────────┬─────────────────┘           └─────────────────┬─────────────────┘
                  │                                               │
                  ▼                                               ▼
┌───────────────────────────────────┐           ┌───────────────────────────────────┐
│ 3. AUTONOMOUS EXECUTION STUDIO    │           │ 4. TRACKING & RETENTION CENTER    │
│    "1-Click Deploy / Fix Engine"  │           │    "Daily Command & GEO Radar"    │
│                                   │           │                                   │
│ • Existing: Issue Detection,      │           │ • Existing: AI Visibility (46),   │
│   Recommendation Engine           │           │   Social Presence (61)            │
│ • New: WordPress/Shopify OAuth,   │           │ • New: Daily SERP Rank Tracker,   │
│   AI Auto-Code, Rollback Ledger   │           │   GA4 Traffic Analytics, Reports  │
└───────────────────────────────────┘           └───────────────────────────────────┘
```

---

## 3. ENGINE 1: Intelligence & Discovery Studio ("The Market Radar")

### Purpose
To reveal untapped market demand, discover competitor blind spots, and turn competitor rankings, paid ads, and link profiles into prioritized opportunities.

### Categories Integrated
* **From Existing:** Competition Analysis (39 metrics), Paid Traffic (31 metrics).
* **From REVOLUS.docx:** Category 1 (*Keyword Research & Strategy*), Category 5 (*Off-Page SEO & Link Building Prospecting*), Category 7 (*Competitor Intelligence*).

### New Metrics Added to This Engine
| Metric Name | Type | Data Source | Purpose |
|---|---|---|---|
| `intel_kw_search_volume` | numeric | DataForSEO | Monthly search volume with 12-month seasonality trends |
| `intel_kw_difficulty_score` | score | DataForSEO | Ranking difficulty (0–100) based on competitor link profile |
| `intel_kw_search_intent` | categorical | NLP / Serper | Classifies query: Informational, Commercial, Transactional, Navigational |
| `intel_kw_cluster_group` | categorical | Python NLP | Groups keywords into semantic topic clusters |
| `intel_comp_shared_keyword_overlap`| percentage | DataForSEO | Jaccard index of keyword overlap between target and competitors |
| `intel_comp_ad_copy_variations` | numeric | DataForSEO Ads | Number of active ad creatives run by competitors |
| `intel_comp_ad_budget_estimate` | numeric | DataForSEO Ads | Estimated monthly Google Ads spend |
| `intel_backlink_prospect_authority`| score | OpenPageRank / DataForSEO | DA/DR of domains linking to competitors but not to the user |
| `intel_backlink_toxic_risk_index` | score | Rule Engine | Algorithmic penalty risk score of referring domains |

---

### Studio Screen Architecture & View Levels

#### Level 1: Macro Pulse (Top Bar & KPI Strip)
* **Market Share Donut:** User organic traffic share vs. Top 3 Competitors.
* **Opportunity Counter:** *"148 Untapped Keywords Found ($14.2k estimated traffic value)"*.
* **Paid Competitor Alert:** *"Competitor A launched 4 new ads targeting your brand terms"*.

#### Level 2: Interactive Workspaces (Tabbed Navigation)
* **Tab A: The Competitor Matrix (Venn & Comparison Grid):**
  * Interactive 3-way Venn diagram showing unique vs. shared keywords.
  * Side-by-side comparison table (Domain Authority, Organic Keywords, Backlinks, Estimated Ad Spend).
* **Tab B: Keyword Opportunity Lab:**
  * Spreadsheet-style research table with real-time filters:
    * Search Volume, Keyword Difficulty, Intent, CPC, Cluster Group.
    * **Action Button:** *"Add to Strategy"* (automatically provisions the keyword to the Content Studio in Engine 2 and the Rank Tracker in Engine 4).
* **Tab C: Ad & Link Prospector:**
  * Live competitor ad creative previews (Headlines, Description, Landing Page URL).
  * Filterable list of competitor backlink sources with outreach status (Prospect, Contacted, Acquired).

#### Level 3: Deep Metric Ledger (Slide-over Inspector)
* Clicking any competitor or keyword opens a full slide-over drawer displaying:
  * Raw SERP dump (Top 100 search results).
  * Historical CPC trends, search volume by geo-location, and sub-page traffic distribution.

---

## 4. ENGINE 2: Audit & Optimization Studio ("Diagnostics & Live Studio")

### Purpose
To find every technical, local, and on-page flaw across a site and provide a live, split-screen workspace to fix content and metadata in real-time.

### Categories Integrated
* **From Existing:** Onsite SEO (59 metrics), Onpage SEO (167 metrics), Local SEO (64 metrics).
* **From REVOLUS.docx:** Category 2 (*Website Audits*), Category 3 (*On-Page Optimization*), Category 4 (*Content Marketing & AI Generation*), Category 6 (*Local SEO*), Category 10 (*Website Indexing*).

### New Metrics Added to This Engine
| Metric Name | Type | Data Source | Purpose |
|---|---|---|---|
| `audit_gsc_indexing_status` | categorical | GSC API | Real-time indexing verdict directly from Google Search Console |
| `audit_gsc_crawl_anomaly_count` | numeric | GSC API | 5xx errors, soft 404s, and redirect errors reported by Googlebot |
| `audit_content_decay_rate` | percentage | GA4 / GSC | Rate of traffic decline on aged content (signals needed refresh) |
| `audit_topical_depth_score` | score | OpenRouter / Google NLP | Semantic completeness of article compared to top 5 ranking pages |
| `audit_entity_salience_density` | score | Google NLP | Salience score of key entities within the target text |
| `audit_cannibalization_risk` | boolean | DataForSEO / Local | Multiple pages on same domain competing for identical SERP intent |
| `audit_local_grid_3pack_rank` | numeric | Serper / Maps | Geo-grid rank (1–20) at specified lat/long coordinates |

---

### Studio Screen Architecture & View Levels

#### Level 1: Macro Pulse (Top Bar)
* **Overall Site Health Mega-Gauge:** 0–100 score with visual breakdown:
  * Technical Health: 89% | Content & Onpage: 64% | Local & Signals: 72%
* **Priority Impact Bar:**
  * 🔴 12 Critical Blocker Issues | 🟡 28 Quick Win Opportunities | 🟢 384 Checks Passed

#### Level 2: Dual Workspaces

##### Workspace 1: Technical & Local Console (Site-Wide)
* **Category Hub Grid:** Fast, visual status cards for:
  * *Crawlability & Robots | Core Web Vitals | Security & SSL | Structured Data | Local GBP Completeness | NAP Consistency*
* **The Action Priority Feed:**
  * Replaces 300 raw checkmarks with concrete action cards sorted by impact:
    * *"LCP is 4.2s on mobile (Target: < 2.5s) — 3 uncompressed images causing delay."*
    * **Action:** `[Inspect Elements]` `[Send to Execution Engine]`

##### Workspace 2: Live Content Studio (Page-Specific "Surfer-Model")
* The user selects any URL and target keyword.
* **Split-Screen Interface:**
  * **Left Side (The Live Document Editor):**
    * Editable inputs for Meta Title, Meta Description, H1/H2 tags, and rich-text body content.
    * Live preview toggle: Google SERP Preview / Social Card Preview.
  * **Right Side (The Real-Time Optimizer):**
    * **Live Optimization Score (0–100):** Updates instantaneously with keystrokes.
    * **Entity & Keyword Checklist:** Shows recommended terms (e.g., *"CRM software: 4/6 found"*, *"pipeline tracking: 0/2 missing"*). Clicking a missing entity suggests an AI-generated sentence.
    * **Readability & Structure Indicators:** Flesch-Kincaid score, paragraph length warnings, heading hierarchy checks.
    * **One-Click Schema Lab:** Live preview and auto-generator for FAQ, Article, and HowTo JSON-LD schema.

#### Level 3: Deep Metric Ledger (Full Registry)
* A persistent "View All 290 Metrics" drawer that opens a table with instant search and CSV export, displaying exact HTTP headers, TTFB, DOM element paths, and raw crawl payloads.

---

## 5. ENGINE 3: Autonomous Execution Studio ("1-Click Deploy")

### Purpose
To eliminate manual developer tickets. The bridge that converts recommendations into live site fixes via CMS integrations (WordPress, Shopify, Webflow) with zero-risk preview and instant rollback.

### Categories Integrated
* **From Existing:** Issue Detection Engine, Recommendation Engine, Fix Wizard UI (`fix-wizard.tsx`).
* **From REVOLUS.docx:** Category 11 (*SEO Automation & Workflows*), Category 16 (*Developer Infrastructure & Webhooks*).

### New Metrics Added to This Engine
| Metric Name | Type | Data Source | Purpose |
|---|---|---|---|
| `exec_platform_connection_status` | boolean | OAuth Service | Health check of connected CMS (WordPress REST API, Shopify App) |
| `exec_pending_actions_count` | numeric | Local DB | Number of approved fixes awaiting deployment |
| `exec_deployed_fixes_total` | numeric | Local DB | Cumulative number of automated changes pushed live |
| `exec_rollback_availability` | boolean | Local DB | Verification that previous state snapshot exists for safe revert |
| `exec_auto_pilot_confidence_score`| score | AI Engine | Confidence rating (0–100) that fix will not cause layout shift or break syntax |

---

### Studio Screen Architecture & View Levels

#### Level 1: Macro Pulse
* **Automation Impact Scorecard:**
  * *"42 Fixes Deployed This Month — Estimated 18 Developer Hours Saved"*.
  * Connected CMS status badge: `● WordPress Connected (mysite.com)`.

#### Level 2: The Staging & Deployment Board
* **Visual Interface: Staging Inbox (Pull Request / Review Pattern)**
  * **Column / Card Categories:**
    * **1. Metadata Fixes:** Title tag truncations, missing descriptions, social cards.
    * **2. Schema Injections:** Auto-generated FAQ, Product, and LocalBusiness JSON-LD markup.
    * **3. Image Accessibility:** AI-generated descriptive alt text for images missing attributes.
    * **4. Technical Directives:** Robots.txt adjustments, canonical tag fixes, 301 redirect creations.
  * **The Fix Card Interaction:**
    * Each card displays **Current Value (Red)** vs. **Proposed AI Value (Green)**.
    * User actions:
      * **[Preview On Site]** — Opens an iframe preview showing the fix applied.
      * **[Approve & Push]** — Deploys instantly to the CMS.
      * **[Approve All Selected]** — Batch deploys 20+ fixes in 1 second.
* **Auto-Pilot Mode Switch:**
  * Toggle for verified low-risk tasks (e.g., *"Automatically inject missing image alt tags"* or *"Auto-deploy valid FAQ schema"*).

#### Level 3: Deployment History & Rollback Ledger
* Comprehensive audit log showing every API call dispatched to WordPress/Shopify:
  * Timestamp, User/Agent, File/Page modified, Before/After snapshot.
  * A 1-click **[Revert Change]** button that immediately restores the original HTML/database state.

---

## 6. ENGINE 4: Tracking & Retention Center ("Command & GEO Radar")

### Purpose
The daily habit loop. Shows rankings, traffic ROI, brand citations across AI models (ChatGPT, Perplexity, Gemini), review sentiment, and generates white-label reports for clients.

### Categories Integrated
* **From Existing:** AI Visibility (46 metrics), Social Media SEO (61 metrics).
* **From REVOLUS.docx:** Category 8 (*Search Ranking & Performance*), Category 9 (*Website Traffic & Analytics*), Category 12 (*Social Distribution*), Category 13 (*Digital PR & Reputation*), Category 15 (*Reporting & Client Management*).

### New Metrics Added to This Engine
| Metric Name | Type | Data Source | Purpose |
|---|---|---|---|
| `track_serp_daily_rank_position` | numeric | Serper API | Daily 1-100 position check for target keyword |
| `track_serp_position_change_7d` | numeric | Local DB / Time Series | 7-day net ranking movement (+/- positions) |
| `track_serp_feature_ownership` | categorical | Serper API | Badges for owning Featured Snippet, People Also Ask, Local Pack |
| `track_ai_citation_retention_rate` | percentage | AI API Multi-Provider | % of recurring brand prompt tests where citation remains active |
| `track_ga4_organic_sessions` | numeric | Google Analytics 4 | Real verified organic visitor sessions |
| `track_ga4_organic_conversion_rate`| percentage | Google Analytics 4 | Goal completions / eCommerce conversions from organic search |
| `track_reputation_net_sentiment` | score | Yelp/Google API / NLP | Aggregate star rating and review sentiment across all platforms |

---

### Studio Screen Architecture & View Levels

#### Level 1: Macro Pulse (The Morning Briefing)
* **Executive Performance Bar:**
  * **Top 3 Keywords:** 14 (+2 today) | **Top 10 Keywords:** 48 (+5 today)
  * **AI Citation Visibility:** 68% (Cited in 34 of 50 target prompts across ChatGPT/Perplexity/Gemini)
  * **Organic Traffic (GA4):** 14,280 sessions (+12.4% MoM)

#### Level 2: The Command Center (Tabbed Workspaces)

##### Tab A: Daily SERP Rank Radar
* Clean, interactive keyword position table:
  * Keyword | Search Vol | Desktop Rank | Mobile Rank | SERP Features Won | 30-Day Trend Sparkline.
  * Filter by Tag (e.g., "Core Products", "High Commercial Intent", "Local").

##### Tab B: The Generative AI (GEO) Radar
* **Revolus's unique competitive advantage:**
  * Visual cards testing key customer queries inside AI engines:
    * E.g., Query: *"What is the best CRM for real estate agents?"*
    * **ChatGPT:** ✅ Brand cited in bullet point #2 (Positive sentiment).
    * **Perplexity:** ✅ Brand cited with link attribution.
    * **Gemini:** ⚠️ Competitor cited instead.
  * **Prompt Strategy Recommender:** Suggests content modifications in Engine 2 to win back missing AI citations.

##### Tab C: Traffic, Conversions & Reputation
* Direct GA4 integration charts showing Organic Sessions, Bounce Rate, and Conversion Value.
* Unified review stream aggregating Google Business Profile and Yelp reviews with an AI review response drafter.

##### Tab D: Agency Report Builder
* Drag-and-drop report creator:
  * Select sections: Site Health + Rank Movements + AI Citations + Fixes Deployed.
  * **Export Options:** White-label PDF export or automated weekly email/Slack dispatch to clients.

#### Level 3: Deep Metric Ledger (Time-Series Explorer)
* Slide-over modal showing 90-day historical chart overlays comparing ranking position changes against automated fixes deployed in Engine 3.

---

## 7. Enterprise UI Design System ("Revolus Monochrome Telemetry" — Zero Tinted Capsules)

To avoid generic AI-generated pastel pill slop, dwarfy fallback fonts, and flat uninformative header cards, Revolus 2.0 enforces a **strict monochrome engineering aesthetic paired with immediate Level 1 visual telemetry**:

### 1. Typography & Surface Tokens
* **Typography Stack:** Embedded **`Inter`** (Weights `400–700`, tight `-0.025em` display tracking) paired with **`JetBrains Mono`** (`font-variant-numeric: tabular-nums`) for every rank delta, KD score, dollar figure, URL slug, and code diff.
* **Canvas & Surfaces:** Deep Obsidian `#0A0C10` canvas, `#080A0D` navigation rail, `#101319` Level 1/2 card surfaces with crisp `1px solid #1C2029` hairline borders (zero artificial neon drop-shadows).
* **Strict Zero-Tinted-Capsule Rule:** Colored pastel pill/capsule backgrounds with darker matching text (e.g., light-green fill + dark-green text) are **strictly prohibited** across all tables and matrices. Status and difficulty signals instead use:
  * **5-Tick Hardware Signal Bars** (`signalBars`) for Keyword Difficulty & effort scaling.
  * **6px Crisp Semantic Indicator Dots + Plain Crisp Text** (`#10B981`, `#38BDF8`, `#F59E0B`, `#F43F5E`) inside clean table cells and the GEO Citation Matrix.
  * **Neutral Monochrome Chips & White Primary CTAs** (`#161A23` chip, `#FFFFFF` high-contrast primary action buttons).

### 2. Mandatory Level 1 Visual Telemetry & Multi-Chart Visualization
* **Informative Level 1 Headers (All 4 Studios):** Every Studio opens directly with a 3-to-4 column visual telemetry strip designed for **2-second comprehension**: SVG Market Share donuts, stacked opportunity bars, 12-month seasonality histograms, DR vs KD scale gauges, 14-day deployment velocity histograms, GA4 organic value bars, and retention progress bars.
* **Rich Level 2 Data Visualizations:** Studio workspaces adapt visualizations to the decision at hand — Opportunity Quadrant scatter plots (Studio 1), 12-month keyword sparklines (Studio 1 Lab), Top-5 SERP benchmark comparison bars & live Google SERP snippet previews (Studio 2), Before/After cards & AST-validated line-numbered code diffs (Studio 3), and smooth cubic-Bezier rank velocity curves with PR deployment event markers + a `Prompt × AI Engine` GEO Citation Matrix (Studio 4).

### 2. Global Navigation Layout (Clean, Uncluttered Frame)

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│  [Logo] REVOLUS     [Project: acme-corp.com ▼]            [Scan / Refresh]  [Profile]  │
├───────────────┬────────────────────────────────────────────────────────────────────────┤
│               │                                                                        │
│  NAVIGATION   │                           STUDIO WORKSPACE                             │
│               │                                                                        │
│  🎯 Intelligence│  [Tab 1: Competitors]  [Tab 2: Keywords]  [Tab 3: Ad Opportunities]    │
│               │                                                                        │
│  🛠️ Audit &   │  ┌──────────────────────────────────────────────────────────────────┐  │
│     Studio    │  │ Level 1: Macro KPI & Trend Bar                                   │  │
│               │  └──────────────────────────────────────────────────────────────────┘  │
│  ⚡ Execution  │                                                                        │
│     Inbox     │  ┌──────────────────────────────────────────────────────────────────┐  │
│               │  │ Level 2: Core Interactive Studio Workspace                       │  │
│  📈 Tracking  │  │ (Matrix, Split-Screen Live Editor, or Action Kanban)             │  │
│     & GEO     │  │                                                                  │  │
│               │  └──────────────────────────────────────────────────────────────────┘  │
│  ───────────  │                                                                        │
│  ⚙️ Settings  │  [ View Full Diagnostic Ledger (473 Raw Metrics) ───────────────> ]    │
│  📄 Reports   │                                                                        │
└───────────────┴────────────────────────────────────────────────────────────────────────┘
```

---

## 8. Implementation Roadmap (Strict 4-Week Parallel Execution — Reusing v1 Backend)

> **Note for Non-Technical & Engineering Teams:** Because Revolus 1.0 already has working NestJS scanner modules (`Onsite`, `Onpage`, `Local`, `Social`, `AI Visibility`, `Paid`, `Competition`) and Python NLP, we do **not** rebuild scanners from scratch. Running Backend, Frontend, Edge/DevOps, and QA tracks in parallel delivers the full production suite in **4 Weeks** with zero gaps.

| Week | Parallel Focus Area | Deliverables |
|---|---|---|
| **Week 1: Foundation, Auth, Homepage & Studio 1** | Multi-Tenancy, Clerk Auth, Public Site & Market Radar | Migrate Postgres 16 + `pgvector` + Prisma `$extends`, seed 473 metrics, Clerk Auth/SSO/2FA + Resend + Day-2 OAuth verification submit, Homepage + Free Audit + Legal, Next 15 Shell + `Cmd+K` + Dark/Light + Onboarding, Studio 1 Workers (72h Redis cache) + Views A/B/C + Level 3 SERP Drawer + Strategy sync. |
| **Week 2: Studio 2 (Audit, Local/EXIF & Live Studio)** | 473-Metric Engine, Conditional Local & TipTap Editor | Isolated 512MB Playwright cluster + post-DNS SSRF + Cheerio AST/XPath + Schema validator, wrap v1 Onsite/Local/EXIF + 473-metric scoring + PSI/GSC, Live Content NLP API (`<300ms`), Studio 2 View A (Action Cards + Conditional Local/EXIF + Level 3 473-Metric/DOM Drawer) & View B (TipTap 60/40 Editor + Social/SERP Preview). |
| **Week 3: Studio 3 (Execution, Outreach & Rollback)** | 1-Click Deployment, CMS, Edge & Time Machine | GitHub Octokit PR engine + 4-Tier Safety Guardrails, Cloudflare Edge `HTMLRewriter` (`<15ms`) + 1-line JS tag fallback, AES-256-GCM vault + Revolus WP Companion Plugin + Shopify + Webflow drivers, S3/KV Rollback Time Machine + Hunter/Instantly Outreach Worker, Studio 3 Inbox + Outreach Kanban + Monaco Diff Drawer. |
| **Week 4: Studio 4, Dev API, Billing, QA & Launch** | Dual-Track Tracking, Quotas, Security & Blue/Green Go-Live | Daily SERP + Official GEO APIs (AIO/Perplexity/SearchGPT/Gemini) + 61 Social metrics + GSC/GA4 revenue ETL, Studio 4 Views (Rank/GEO/Social/Portal) + Puppeteer PDF (`<5s`), Stripe `usage_records` quotas + Public Dev API/Webhooks + SuperAdmin Cost Circuit Breaker, E2E/OWASP/GDPR QA & Production Launch. |
