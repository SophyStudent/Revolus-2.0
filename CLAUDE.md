# Revolus 2.0 — Engineering & Product Architecture Guide

**Status:** Active Development (4-Week Parallel Production Roadmap)  
**Product:** Revolus 2.0 — Autonomous 4-Studio SEO & GEO Operating System  

---

## 1. Core Product Model (Revolus 2.0)

Revolus 2.0 is a clean **4-Studio Operating System** designed around immediate visual telemetry (**Level 1**), high-craft actionable workspaces (**Level 2**), and slide-over raw diagnostics (**Level 3**):

1. **Studio 1 — Market Intelligence (`/studios`):** Market Overview Quadrant, Keyword Research Lab, and Paid Ads & High-Authority Link Prospector.
2. **Studio 2 — Audit & Content Studio (`/studios/audit`):** Site Health Composite (powered silently by the 473-metric scoring engine + CrUX CWV), Health & Conditional Local/EXIF Console, and 60/40 Live Content Studio.
3. **Studio 3 — Autonomous Execution (`/studios/execution`):** 4-Tier Safety Classifier, Staging Inbox with Red/Green before-after code diffs, GitHub Octokit PRs, Cloudflare Workers Edge `HTMLRewriter`, WordPress/Shopify/Webflow drivers, Outreach Pipeline, and SHA-256 Rollback Snapshots.
4. **Studio 4 — Tracking & GEO (`/studios/tracking`):** SERP Rank & Organic Click Velocity curves, Prompt × AI Engine GEO Citation Matrix, Brand & Social Signals (61 checks), GA4 Revenue Attribution, and White-Label PDFs.

---

## 2. Repository Structure

```text
revolus-2.0/
├── apps/
│   ├── web/                 # Next.js Monochrome Telemetry Frontend (/studios/*)
│   └── api/                 # NestJS Backend API + Essential Diagnostic/Scanner Services
├── packages/
│   ├── database/            # Prisma ORM Schema & Database Client (@repo/database)
│   └── ui/                  # Shared UI Utilities (@repo/ui)
├── scripts/                 # Seeding & Deployment Utilities
├── Revolus 2.0/             # Master PRD, 4-Week Task Plan, Architecture Specs & 6 Mockups
├── docker-compose.yml       # Local PostgreSQL + Redis Infrastructure
└── README.md
```

---

## 3. Authoritative Specifications (Revolus 2.0/)

All product, architecture, and execution decisions live inside `Revolus 2.0/`:
- **Master PRD:** `Revolus 2.0/00_Master_Product_Architecture/00_REVOLUS_2.0_COMPREHENSIVE_PRD.md`
- **4-Week Development Plan:** `Revolus 2.0/00_Master_Product_Architecture/00_REVOLUS_2.0_4_WEEK_DEVELOPMENT_TASK_PLAN.md`
- **Technical Architecture & UI Tokens:** `Revolus 2.0/00_Master_Product_Architecture/00_REVOLUS_2.0_MASTER_PRODUCT_ARCHITECTURE.md`
- **Interactive Portal Manifest:** `Revolus 2.0/INDEX_REVOLUS_2.0.html`

---

## 4. UI & Frontend Standards ("Revolus Monochrome Telemetry")

* **Canvas & Palette:** `#0A0C10` canvas, `#080A0D` `224px` rail & `52px` topbar, `#101319` cards with `1px solid #1E2430` hairline borders. Zero neon glow shadows.
* **Typography:** Local embedded `Inter` (400–700, `-0.025em` display tracking) paired with `JetBrains Mono` (`tabular-nums`) for all ranks, KD scores, dollars, URLs, and diffs.
* **Strict Zero-Tinted-Capsule Rule:** Colored pastel pill backgrounds with darker matching text are **forbidden** everywhere.
  * Difficulty / Effort -> **5-tick hardware signal bars** (`SignalBars`).
  * Status / Rank Battle / Intent / AI Overview -> **6px semantic indicator dot + crisp text** (`StatusDot`) or neutral `#161A23` monochrome chips.
  * GEO Matrix cells -> Dark neutral bordered tiles with colored indicator dots.
* **Level 1 Mandate:** Every Studio opens directly with rich SVG visual telemetry cards (donuts, stacked bars, histograms, CrUX meters, gauges) — never flat text-only KPI tiles.

---

## 5. Development Rules

* **Multitenancy & Security:** Always scope workspace queries cleanly via Prisma `$extends`; run post-DNS SSRF validation on all user-submitted URLs; encrypt third-party platform OAuth/API tokens with AES-256-GCM.
* **Essential Backend Engines:** Reusable diagnostic scanners in `apps/api/src/` (crawl, CWV, schema, local/EXIF, social, GEO, paid, competition) feed Studio 1–4 BullMQ pipelines — do not re-expose legacy monolithic dashboards or clutter.
* **Local Dev:**
  ```powershell
  docker compose up -d
  pnpm install
  pnpm dev
  ```
