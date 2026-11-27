# Revolus 2.0 — Autonomous SEO & GEO Operating System

Revolus 2.0 unifies 473+ SEO/GEO diagnostic metrics across **4 Monochrome Telemetry Studios**, backed by the NestJS + Playwright/Cheerio + Python NLP execution monorepo.

## Studios & Routes

| Route | Studio | Capabilities |
| :--- | :--- | :--- |
| `/` -> `/studios` | **Studio 1 — Market Intelligence** | Keyword Research Lab (default), Market Overview Quadrant, Paid Ads & Link Prospector |
| `/studios/audit` | **Studio 2 — Audit & Content Studio** | Site Health Composite (473 checks), CrUX Core Web Vitals, Live Content Studio, Local/EXIF & Schema Checks |
| `/studios/execution` | **Studio 3 — Execution Inbox** | Staging Inbox (Tier 1–3 fixes), Before/After SERP Previews, AST-Validated Diffs, Connected Platforms, Outreach |
| `/studios/tracking` | **Studio 4 — Tracking & GEO** | Rank Distribution, Smooth SERP & Click Velocity Curves, `Prompt × AI Engine` GEO Matrix, Share of Voice |

## Quick Start

1. **Preview Frontend UI Only (Zero Docker Required):**
   ```powershell
   pnpm install
   pnpm --filter web dev
   ```
   Open **http://localhost:3000** (redirects cleanly to `/studios`).

2. **Full Stack (Postgres + Redis + API + Web):**
   - Start **Docker Desktop**, then run:
   ```powershell
   docker compose up -d
   pnpm install
   pnpm dev
   ```
   - Configure env vars in `apps/api/.env` using `apps/api/.env.example` and `ENV_SETUP.md`.

## Authoritative Documentation
* `CLAUDE.md` — Clean Revolus 2.0 repository & UI rules
* `Revolus 2.0/00_Master_Product_Architecture/00_REVOLUS_2.0_COMPREHENSIVE_PRD.md`
* `Revolus 2.0/00_Master_Product_Architecture/00_REVOLUS_2.0_4_WEEK_DEVELOPMENT_TASK_PLAN.md`
* `Revolus 2.0/INDEX_REVOLUS_2.0.html`
