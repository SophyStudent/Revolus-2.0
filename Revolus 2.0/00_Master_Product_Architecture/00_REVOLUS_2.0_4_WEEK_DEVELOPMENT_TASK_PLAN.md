# REVOLUS 2.0 — 4-WEEK PRODUCT DEVELOPMENT TASK PLAN (DEV & NON-TECH GUIDE)

**Version:** 2.2 (Strict 4-Week Parallel Execution Edition — Zero Gaps)  
**Target Timeline:** 4 Weeks (20 Working Days across Parallel Engineering Tracks)  
**How This Fits in 4 Weeks:** Revolus 1.0 already has working NestJS scanner services (`apps/api/src/scanner/`), Prisma models, and Python NLP (`nlp_analyzer.py`). Instead of rebuilding scanners from scratch, backend, frontend, edge/DevOps, and QA tracks run **in parallel** each week to wrap v1 engines into the 4-Studio v2.0 architecture and ship 100% to production in 4 weeks.

**How to Read This Document:**
* **Non-Technical Teams (Founders, PMs, Marketing, Ops):** Read the **Plain-English Summary** and **End-of-Week Milestone** to see exactly what works at the end of every week.
* **Engineering & QA:** Follow **Task ID**, **Track / Owner**, **Dependencies**, **Technical Deliverable**, **Handoff Output**, and **Acceptance Criteria**.

---

## 1. Visual 4-Week Parallel Roadmap

```mermaid
flowchart LR
    subgraph W1["Week 1 - Foundation, Auth and Studio 1"]
        direction TB
        w1_1["W1-01 DB Schema, v1 Seed and Prisma Extends"]
        w1_2["W1-02 Clerk Auth, Email and OAuth Submissions"]
        w1_3["W1-03 Homepage, Free Audit, Legal and Shell"]
        w1_4["W1-04 Studio 1 Workers and 72h Redis Cache"]
        w1_5["W1-05 Studio 1 UI, L3 Drawer and Strategy Sync"]
        w1_1 --> w1_4
        w1_1 --> w1_2 --> w1_3 --> w1_5
        w1_4 --> w1_5
    end

    subgraph W2["Week 2 - Studio 2 Audit, Local EXIF and Editor"]
        direction TB
        w2_1["W2-01 Playwright Cluster and Post-DNS SSRF"]
        w2_2["W2-02 Wrap Onsite, Local EXIF and 473 Score"]
        w2_3["W2-03 Live Content NLP Scoring API under 300ms"]
        w2_4["W2-04 Studio 2 Tech Local Console and DOM L3"]
        w2_5["W2-05 Studio 2 TipTap Split Editor and Schema"]
        w2_1 --> w2_2 --> w2_4
        w2_1 --> w2_3 --> w2_5
    end

    subgraph W3["Week 3 - Studio 3 Autonomous Execution"]
        direction TB
        w3_1["W3-01 GitHub Octokit PR and 4-Tier Safety"]
        w3_2["W3-02 Cloudflare HTMLRewriter and JS Fallback"]
        w3_3["W3-03 WP Plugin, Shopify and Webflow Drivers"]
        w3_4["W3-04 Rollback Snapshots and Outreach Worker"]
        w3_5["W3-05 Studio 3 Inbox, Outreach UI and Monaco"]
        w3_1 --> w3_4 --> w3_5
        w3_2 --> w3_4
        w3_3 --> w3_5
    end

    subgraph W4["Week 4 - Studio 4 GEO, Billing, QA and Launch"]
        direction TB
        w4_1["W4-01 SERP, Official GEO, Social and GA4 ETL"]
        w4_2["W4-02 Studio 4 UI, Social Tab and Branded PDF"]
        w4_3["W4-03 Stripe Quotas, Dev API and SuperAdmin"]
        w4_4["W4-04 E2E Playwright, Load, OWASP and GDPR QA"]
        w4_5["W4-05 Blue Green Production Launch and Verify"]
        w4_1 --> w4_2 --> w4_4 --> w4_5
        w4_3 --> w4_4
    end

    W1 --> W2 --> W3 --> W4
```

### Parallel Track Execution Snapshot (20 Working Days)

| Sprint | Days | Backend / AI Track | Frontend Track | Edge / DevOps / QA Track | End-of-Week Gate |
| :--- | :---: | :--- | :--- | :--- | :--- |
| **Week 1** | D1–D5 | `W1-01` Schema/Seed, `W1-04` Studio 1 Workers + Redis | `W1-03` Homepage, Free Audit & Shell, `W1-05` Studio 1 | `W1-02` Clerk Orgs, 2FA, Resend & OAuth app submit | Sign up -> Studio 1 keyword strategy persisted |
| **Week 2** | D6–D10 | `W2-02` Wrap v1 Scanners + 473 Metrics, `W2-03` NLP API | `W2-04` Tech/Local Console, `W2-05` TipTap Live Studio | `W2-01` 512MB Playwright workers + Post-DNS SSRF | Site audit -> Live editing -> Staged in Studio 3 |
| **Week 3** | D11–D15 | `W3-01` GitHub PRs, `W3-03` WP/Shopify/Webflow, `W3-04` Undo | `W3-05` Execution Inbox, Monaco Diff & Outreach Kanban | `W3-02` Cloudflare HTMLRewriter + 1-line JS tag | Live 1-click patch push + 1.2s rollback verified |
| **Week 4** | D16–D20 | `W4-01` SERP/GEO/Social/GA4, `W4-03` Stripe & Dev API | `W4-02` Studio 4 GEO Matrix, Social & Puppeteer PDF | `W4-04` E2E/OWASP/Load QA -> `W4-05` Blue/Green Launch | Production launch at `revolus.com` (`0` P0/P1 bugs) |

---

## 2. Complete 4-Week Task Breakdown (Zero Breaks or Gaps)

### Week 1: Foundation, Auth, Public Homepage & Studio 1 (Market Radar)
**Plain-English Goal:** Set up the secure multi-client database (bringing over all 473 v1 metrics), launch login/signup/2FA, publish the marketing homepage with a free audit tool, submit Google/Meta OAuth reviews early, and ship Studio 1 so users can discover keywords, competitors, and ad gaps.

**End-of-Week-1 Milestone:** A new visitor can test a URL on `revolus.com`, sign up, complete the 3-step onboarding wizard, research keywords/competitors in Studio 1, and push target keywords into Studio 2 and Studio 4.

| Task ID | Task Title & Track | Plain-English Summary | Deps | Technical Deliverable | Handoff / Output & Acceptance Criteria |
| :--- | :--- | :--- | :---: | :--- | :--- |
| `TASK-W1-01` | **PostgreSQL 16 + `pgvector`, v1 Seed & Prisma `$extends`** *(Backend/DB)* | Upgrades the database so agencies keep every client 100% isolated while preserving all 473 v1 metric definitions. | None | Deploy Postgres 16 + `pgvector`; migrate `organizations`, `users`, `workspaces`, `organization_members`, `usage_records`, `sites`, `connected_platforms`, `crawl_audits`, `metric_definitions` (seed 473 v1 metrics), `audit_metrics`, `dom_anomalies`, `content_drafts`, `local_profiles`, `execution_patches`, `rollback_snapshots`, `outreach_campaigns`, `tracked_keywords`, `geo_citations`, `api_keys`, `webhooks`, `audit_logs`. Enforce tenant scoping via Prisma 6 `$extends`. | **Handoff:** Migrated DB + typed `@repo/database` client.<br>**Criteria:** Clean migration; cross-workspace query returns 0 leaked rows; all 473 metrics seeded. |
| `TASK-W1-02` | **Clerk Auth Suite, Resend Email & Early OAuth Review Submit** *(Fullstack/Ops)* | Users can sign up, log in (Email/Google/Microsoft), reset passwords, enable 2FA, and Google/Meta app verification starts immediately. | `W1-01` (User sync) | Wire `@clerk/nextjs` + `@clerk/backend` (`/sign-in`, `/sign-up`, `/forgot-password`, `/reset-password`, email verify, TOTP 2FA, Clerk Orgs + RBAC webhook sync to `users`/`organization_members`). Configure Resend email templates and PostHog `identifyUser()`. Submit Google (GSC/GA4/GBP) & Meta OAuth apps for external verification. | **Handoff:** Verified JWT auth middleware + RBAC guards.<br>**Criteria:** Auth completes < 2s; Client Viewers get 403 on write routes; OAuth review tickets submitted. |
| `TASK-W1-03` | **Public Homepage, Free Audit, Legal & Next.js 15 Shell** *(Frontend)* | Visitors test any site free on the homepage, read Privacy/Terms/Cookies, and enter the clean Obsidian dashboard (with Light mode & `Cmd+K`). | `W1-02` (Auth routes) | Upgrade `apps/web` to Next.js 15 / React 19; build `/` Hero + Free URL Auditor (lightweight check < 3s; work email unlocks diff preview), pricing/ROI calculator, `/terms`, `/privacy`, `/dpa`, GDPR cookie banner gating PostHog/GA4. Build Obsidian App Shell, collapsible 4-Studio sidebar, Dark/Light toggle, global `Cmd+K` palette, and 3-step Onboarding Wizard (including *"Local physical business?"* toggle). | **Handoff:** Authenticated App Shell + Onboarding provisioning `Workspace` & `Site`.<br>**Criteria:** Lighthouse >= 95; free audit < 3s; CLS = 0; `free_audit_submitted` fires. |
| `TASK-W1-04` | **Studio 1 Workers, 72h Redis Cache & SSRF Utility** *(Backend)* | Reuses v1 keyword/competitor/ads services with smart caching so repeat searches cost zero extra API money. | `W1-01` | Refactor NestJS to Fastify adapter (`@nestjs/platform-fastify`); wrap v1 `DataForSeoService`, `SerperService`, `CompetitionScannerService`, `PaidTrafficScannerService`, and `OpenPageRank` into BullMQ workers with 72h Redis cache, RFC 7807 error format, Zod validation, `usage_records` quota checks, and shared post-DNS SSRF IP validator. | **Handoff:** Live `/api/v1/intelligence/*` endpoints.<br>**Criteria:** >85% cache hit on repeat queries; SSRF blocks RFC 1918 + `169.254.169.254`. |
| `TASK-W1-05` | **Studio 1 UI, Level 3 SERP Drawer & Strategy Handoff** *(Fullstack)* | Users compare competitors, filter keyword gaps, preview competitor ads, inspect Top 100 SERPs, and send targets to Studios 2 & 4. | `W1-03`, `W1-04` | Build Studio 1 Level 1 Macro Pulse + Level 2 Views A (3-way Competitor Venn Matrix & Authority Radar), B (Keyword Opportunity & Clustering Lab), C (Paid Ads & Link Prospector). Build 560px Level 3 Drawer (Top 100 SERP, PAA accordion with `"[Send to Content Studio as FAQ]"`, Ad hooks, raw JSON export). Wire `"+ Add to Strategy"` to populate `tracked_keywords` & `content_drafts` and `"[Add to Pitch List]"` into `outreach_campaigns`. | **Handoff:** Strategy keywords & link prospects persisted for Studios 2, 3, and 4.<br>**Criteria:** Filters < 50ms; 60fps drawer; cross-studio records created cleanly. |

---

### Week 2: Studio 2 (Deep Technical Audit, 473-Metric Engine, Local/EXIF & Live Content Studio)
**Plain-English Goal:** Connect all v1 technical, on-page, and local/EXIF scanners into clean "Fix This First" cards (without showing 473 checkboxes on the main screen), plus launch the split-screen Live Content Studio so writers can optimize content and generate schema in real time.

**End-of-Week-2 Milestone:** A user runs a site audit, inspects exact HTML/XPath flaws or Local/EXIF gaps, edits a page in the Live Content Studio with instant NLP scoring, and dispatches ready-to-apply fixes into Studio 3's inbox.

| Task ID | Task Title & Track | Plain-English Summary | Deps | Technical Deliverable | Handoff / Output & Acceptance Criteria |
| :--- | :--- | :--- | :---: | :--- | :--- |
| `TASK-W2-01` | **Playwright Crawler Cluster & Cheerio DOM AST + Schema Engine** *(Backend)* | Safely crawls up to 500 pages, extracts exact HTML element paths (XPath/CSS), and validates Schema.org markup. | `W1-04` (SSRF guard) | Build isolated 512MB Playwright worker containers in BullMQ (static `axios`/`cheerio` first, Playwright JS render fallback, recycled every 100 pages). Build Cheerio DOM AST analyzer saving broken canonicals, skipped headings, missing alts, and non-200 links into `dom_anomalies` (exact CSS selector + XPath + raw node HTML), plus JSON-LD Schema.org & Rich Results validator. | **Handoff:** Populated `crawl_audits` & `dom_anomalies`.<br>**Criteria:** 100 pages crawled < 90s; zero API OOMs; exact XPath captured per anomaly. |
| `TASK-W2-02` | **Wrap v1 Onsite/Local/EXIF Scanners + 473-Metric Scoring + PSI/GSC** *(Backend)* | Reuses all 59 Onsite + 67 Local/EXIF checks and powers the single 0–100 Health Score silently under the hood. | `W1-01`, `W2-01` | Wire v1 `ScannerService` (59 Onsite), `LocalScannerService` + `GbpService` + `YelpService` + `CitationScraperService` + `ExifService` (67 Local/EXIF), Google PageSpeed Insights (24h Redis cache), and GSC URL Inspection into the BullMQ audit pipeline. Run v1 `ScoringService` + `IssueDetection` + `Recommendation` engines to persist all 473 normalized metrics into `audit_metrics` & `local_profiles`. | **Handoff:** `/api/v1/audit/:id/metrics` & `/api/v1/local/scan`.<br>**Criteria:** All 473 metrics map cleanly; CWV & GSC verdicts saved; Local EXIF check works. |
| `TASK-W2-03` | **Real-Time Content Scoring API (`<300ms`) & AI Entity Helper** *(Backend)* | Powers the live score meter and AI paragraph writer inside the Content Studio. | `W1-04` | Build `POST /api/v1/content/score-live` connecting v1 Python FastAPI `textstat` (`nlp_analyzer.py`), `GoogleNlpService`, `TextRazorService`, and `PlagiarismService`. Build streaming `POST /api/v1/content/suggest-entity` (OpenRouter/Gemini) and 1-click FAQ/HowTo/LocalBusiness JSON-LD synthesizer. | **Handoff:** Low-latency scoring & AI drafting endpoints.<br>**Criteria:** Keystroke scoring responds < 300ms; generated JSON-LD passes Schema validator. |
| `TASK-W2-04` | **Studio 2 Level 2 Console (Tech + Conditional Local) & Level 3 DOM/473 Drawer** *(Frontend)* | Shows prioritized Action Cards instead of raw metric walls; Local/EXIF Hub appears cleanly when relevant; power users can inspect all 473 metrics in the drawer. | `W2-01`, `W2-02` | Build Studio 2 Level 1 Health Mega-Gauge + Level 2 View A (Category Hubs + Prioritized Action Feed + conditional Local/Maps/EXIF Hub shown if site is local). Build 560px Level 3 Drawer with DOM/XPath Inspector, Network Waterfall, and searchable/CSV-exportable **473-Metric Diagnostic Ledger**. Wire `"[Send to Execution Engine]"` to create `STAGED` rows in `execution_patches`. | **Handoff:** Prioritized fixes staged in `execution_patches`.<br>**Criteria:** Zero data fatigue on Level 2; 1-click XPath copy & Studio 3 dispatch work. |
| `TASK-W2-05` | **Studio 2 View B: TipTap Live Content Studio (60/40 Split Screen)** *(Fullstack)* | Writers edit titles, metas, headings, and body copy on the left while watching live SEO scores and SERP/Social card previews on the right. | `W2-03`, `W1-05` | Build 60/40 workspace with `@tiptap/react` editor (left) including Google SERP Preview & Social OG Card Preview toggle, paired with live 0–100 score dial, entity checklist with `"+ Suggest with AI"`, Flesch grade, and 1-click Schema Lab (right). Wire `"Send Copy/Schema Fix to Studio 3"` to `execution_patches`. | **Handoff:** Content & schema diffs staged in `execution_patches`.<br>**Criteria:** 300ms debounced live scoring; AI insertion & Studio 3 staging pass. |

---

### Week 3: Studio 3 (Autonomous Execution, Edge/GitHub/CMS, Outreach & Rollback Time Machine)
**Plain-English Goal:** Deliver the "Magic Moment"—users review red/green code diffs, push SEO fixes live via GitHub, WordPress, Shopify, Webflow, or Cloudflare in 1 click, launch link outreach from Studio 1 prospects, and undo any change safely with the Rollback Time Machine.

**End-of-Week-3 Milestone:** Users can deploy real fixes staged from Studio 2 onto WordPress, Shopify, Webflow, GitHub, or Cloudflare Edge, launch link-building emails, and revert changes safely with 1 click.

| Task ID | Task Title & Track | Plain-English Summary | Deps | Technical Deliverable | Handoff / Output & Acceptance Criteria |
| :--- | :--- | :--- | :---: | :--- | :--- |
| `TASK-W3-01` | **GitHub Octokit Automated PR Engine & 4-Tier Safety Guardrails** *(Backend)* | Automatically creates clean, conflict-checked Pull Requests in customer GitHub repos with confidence scoring. | `W2-04`, `W2-05` | Integrate `@octokit/rest` to check branch rebase/merge dry-run, create `revolus/seo-patch-#id`, commit schema/meta/heading diffs, and open formatted PRs. Implement 4-Tier Safety Classifier (`TIER_1_AUTO` >=0.95 confidence, `TIER_2_PR`, `TIER_3_REVIEW`, `TIER_4_RECOVERY`) + Cheerio DOM integrity pre-check. | **Handoff:** Automated PR dispatch service.<br>**Criteria:** PR opens on test repo with clean markdown diff; malformed HTML rejected. |
| `TASK-W3-02` | **Cloudflare Workers `HTMLRewriter` & 1-Line JS Edge Fallback** *(DevOps/Edge)* | Applies SEO tags and 301 redirects in < 15ms at the edge—with an easy 1-line JS snippet fallback if the customer isn't on Cloudflare. | `W1-04` | Deploy Cloudflare Worker template (`HTMLRewriter` for meta/canonical/JSON-LD injection + KV regex 301 redirect map < 15ms). Build Cloudflare API token/zone setup flow plus lightweight 1-line JS Edge Tag fallback for non-Cloudflare domains. | **Handoff:** Edge rewrite pipeline + KV config API.<br>**Criteria:** Edge transforms < 15ms; non-CF domains fall back to JS tag or CMS/Git cleanly. |
| `TASK-W3-03` | **AES-256-GCM Vault + WP Companion Plugin, Shopify & Webflow Drivers** *(Backend)* | Connects WordPress, Shopify, and Webflow securely so non-technical users push fixes live without touching code. | `W1-01` | Build AWS KMS AES-256-GCM credential encryption in `connected_platforms`. Package lightweight open-source **Revolus WP Connector Plugin** (exposing Yoast/RankMath/custom SEO meta + alt text) + WP-JSON driver, **Shopify Admin GraphQL** driver, and **Webflow CMS API v2** driver. | **Handoff:** Unified CMS dispatch drivers.<br>**Criteria:** Live title/meta/alt/schema writes succeed on staging WP, Shopify & Webflow. |
| `TASK-W3-04` | **Rollback Time Machine & Link Outreach Worker (Hunter + Instantly)** *(Backend)* | Saves a complete backup before every push for instant Undo, and automates link-building outreach from Studio 1 prospects. | `W3-01`, `W3-02`, `W3-03` | Capture pre-mutation DOM/CMS snapshots to S3 & Cloudflare KV (`rollback_snapshots` with SHA-256). Build `POST /api/v1/execution/rollback/:patchId` (1.2s revert for KV/CMS; automated revert commit/PR for GitHub) + immutable `audit_logs`. Build `outreach_campaigns` BullMQ worker integrating Hunter.io enrichment & Instantly.ai/Lemlist sequences. | **Handoff:** Rollback & Outreach endpoints.<br>**Criteria:** KV/CMS rollback <= 1.5s; GitHub revert PR opens; outreach status syncs. |
| `TASK-W3-05` | **Studio 3 UI: Action Inbox, Edge/CMS Hub, Outreach Kanban & Monaco Drawer** *(Fullstack)* | Gives users a clear Red/Green before-and-after screen with `"Approve & Push"` and red `"Rollback"` buttons. | `W3-01`–`W3-04` | Build Studio 3 Level 1 Velocity Pulse + Level 2 Views A (Action Dispatch Inbox with safety badges & bulk `"Approve & Push"`), B (GitHub/CF/WP/Shopify/Webflow Hub), C (Outreach Pipeline Kanban). Build 560px Level 3 Drawer with `@monaco-editor/react` diff viewer, API payload ledger, sandbox check, per-engine rollback SLA badge, and red `"Rollback"` button. | **Handoff:** Complete autonomous execution UI.<br>**Criteria:** Bulk push, Monaco diff, live PR status & 1-click rollback verified end-to-end. |

---

### Week 4: Studio 4 (SERP/GEO/Social Tracking, GA4 ROI, PDF, Dev API, Billing, QA & Production Launch)
**Plain-English Goal:** Track daily Google rankings, AI Search citations, and Social signals, connect GA4 revenue, export white-label client PDFs, activate Stripe billing with margin-safe quotas, launch the Public Developer API & SuperAdmin kill-switch, pass full security/E2E QA, and deploy live to production.

**End-of-Week-4 Milestone:** Revolus 2.0 is live in production with paying Stripe tiers, full v1 module parity inside the 4 Studios, automated QA/security clearance, and active telemetry.

| Task ID | Task Title & Track | Plain-English Summary | Deps | Technical Deliverable | Handoff / Output & Acceptance Criteria |
| :--- | :--- | :--- | :---: | :--- | :--- |
| `TASK-W4-01` | **Daily SERP, Official-API GEO, Social & GSC/GA4 ETL Sync** *(Backend)* | Tracks Google ranks, AI citations (ChatGPT/Perplexity/Gemini/AIO), Social presence (61 metrics), and real GA4 revenue every day. | `W1-05`, `W1-02` | Build daily BullMQ cron jobs polling DataForSEO SERP/AIO + **official GEO APIs** (Perplexity Sonar, OpenAI Web Search, Gemini Grounding) into `geo_citations` with sentiment & hallucination flags. Wrap v1 `SocialScannerService` + `MetaService` (61 Social metrics). Build GSC & GA4 OAuth2 ETL sync computing organic sessions, conversions & CPC dollar-equivalent value. | **Handoff:** Live `/api/v1/tracking/*` & daily cron workers.<br>**Criteria:** Daily rank/GEO/Social/GA4 records populate; GA4 revenue matches property within 1%. |
| `TASK-W4-02` | **Studio 4 UI (Rank, GEO, Social Tab, Client Portal) & Puppeteer PDF** *(Fullstack)* | Shows rankings, AI answers, Social brand signals, and revenue in one command center, and exports 12-page branded client PDFs in < 5s. | `W4-01` | Build Studio 4 Level 1 Executive Bar + Level 2 Views A (Hybrid Rank Radar), B (GEO Intelligence & Competitor Share), C (Brand, Social SEO & Reputation Hub), D (White-Label Report Builder & read-only Client Portal). Build 560px Level 3 Drawer (synthesized AI answer + citation pill + 90D rank chart + GA4 ROI). Deploy Puppeteer PDF worker. | **Handoff:** Complete Studio 4 & PDF export pipeline.<br>**Criteria:** 12-page white-label PDF renders < 5s; Social & GEO tabs show live data. |
| `TASK-W4-03` | **Stripe Billing/Quotas, Public Developer API & SuperAdmin Breaker** *(Fullstack)* | Turns on \$199/\$499/\$1,500+ plans with margin-protecting limits, lets agencies connect Zapier/Looker via API, and gives founders a cost kill-switch. | `W1-01`, `W1-02` | Integrate Stripe Checkout, Customer Portal, idempotent webhooks, `usage_records` tier enforcement, and Z-score Slack/Resend churn & rank-drop alerts. Build `/api/v1/public/*` Developer API + Settings UI for `api_keys` & HMAC-signed `webhooks`. Build `/admin` SuperAdmin Control Center (MRR, API burn tracker, BullMQ queue telemetry, Redis Global Circuit Breaker) + GDPR `DELETE /api/v1/workspaces/:id`. | **Handoff:** Commercial billing, Dev API & Ops console.<br>**Criteria:** Over-quota gated cleanly; webhook HMAC verified; circuit breaker halts jobs < 2s. |
| `TASK-W4-04` | **E2E Playwright QA, Load Test, OWASP ZAP & Telemetry Verification** *(QA/Sec)* | Stress-tests every user journey from homepage to 1-click fix and rollback, verifying hacker defenses and analytics events. | `W1`–`W4-03` | Execute Playwright E2E suite across Homepage, Clerk Auth/2FA, Onboarding, Studios 1–4, Level 3 Drawers, Rollback, PDF, and Stripe. Run k6 concurrency load test, OWASP ZAP + post-DNS SSRF penetration checks, GDPR deletion check, and verify all 13 PostHog events in `src/lib/analytics.ts`. | **Handoff:** Signed QA & Security Release Gate.<br>**Criteria:** 100% E2E pass; 0 P0/P1 vulnerabilities; >= 85% core unit test coverage. |
| `TASK-W4-05` | **Production Infrastructure & Blue/Green Launch** *(DevOps)* | Launches Revolus 2.0 to live servers with zero-downtime deployment, monitoring, and rollback safety. | `W4-04` | Configure GitHub Actions CI/CD deploying Vercel Enterprise (Next 15), AWS ECS Fargate (NestJS Fastify + Python FastAPI + isolated 512MB Playwright/Puppeteer workers), Managed PostgreSQL 16 + `pgvector` (with daily PITR snapshots), Managed Redis 7, Cloudflare Workers, Sentry, and OpenTelemetry logs. Run production smoke suite. | **Handoff:** Live `revolus.com` production suite.<br>**Criteria:** Blue/green deploy & health-check rollback verified; TTI < 800ms; edge < 15ms. |

---

## 3. Parallel Execution Dependency Check (Why Zero Gaps Exist)

| Week | Backend / DB Track | Frontend / UX Track | Edge / DevOps / QA Track | Cross-Week Handoff Verified |
| :--- | :--- | :--- | :--- | :--- |
| **Week 1** | `W1-01` DB/Seed → `W1-02` Auth/OAuth → `W1-04` Studio 1 APIs | `W1-03` Homepage/Shell → `W1-05` Studio 1 Views + L3 | Clerk/Resend/OAuth verification submitted Day 2 | Studio 1 `"+ Add to Strategy"` seeds Studio 2 & 4 tables. |
| **Week 2** | `W2-01` Crawler/AST → `W2-02` v1 473-Metric Wrap → `W2-03` NLP API | `W2-04` Tech/Local Console → `W2-05` TipTap Live Studio | Isolated 512MB Playwright worker container config | Studio 2 dispatches `STAGED` diffs to `execution_patches`. |
| **Week 3** | `W3-01` GitHub PR → `W3-03` CMS Drivers → `W3-04` Rollback/Outreach | `W3-05` Studio 3 Inbox, Kanban & Monaco L3 Drawer | `W3-02` Cloudflare Workers + JS fallback deployed | Staged patches execute live with pre-mutation snapshots. |
| **Week 4** | `W4-01` SERP/GEO/Social/GA4 → `W4-03` Stripe/Dev API/Admin | `W4-02` Studio 4 Views, Social Tab & Puppeteer PDF | `W4-04` E2E/OWASP/Load QA → `W4-05` Blue/Green Launch | All 4 Studios + v1 parity live & verified in production. |

---

## 4. Engineering & Business Risk Matrix

| Risk | Impact | Mitigation Built Into This 4-Week Plan |
| :--- | :--- | :--- |
| **4-Week Schedule Compression** | Scope slip if building scanners from scratch. | Zero scanner rebuilds: wraps existing v1 NestJS/Python scanners (`W1-04`, `W2-02`, `W2-03`, `W4-01`) + Clerk Auth (`W1-02`) + parallel Frontend/Backend/DevOps tracks. |
| **API Cost Overrun (Margin Wipeout)** | Heavy users burn >\$200/mo on \$199 plan. | Hard `usage_records` quotas (`W4-03`) + 72h Redis cache (`W1-04`) + static HTML first (`W2-01`) + SuperAdmin Circuit Breaker (`W4-03`). |
| **Google / Meta OAuth Review Delay** | Unverified app warning blocks external users. | OAuth review submitted in **Week 1 (`W1-02`)** so Google/Meta review runs concurrently during Weeks 1–4. |
| **Playwright Memory Crashes** | Large crawls cause API OOM errors. | Isolated 512MB ECS worker containers recycled every 100 pages (`W2-01`). |
| **Customer Not on Cloudflare DNS** | Edge `HTMLRewriter` requires Cloudflare DNS. | Automatic fallback to GitHub PR (`W3-01`), WP/Shopify/Webflow (`W3-03`), or 1-line JS tag (`W3-02`). |
