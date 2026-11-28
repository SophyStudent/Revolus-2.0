# Revolus 2.0 — Week 1 Execution Guide

**Goal:** Clean up the fresh `revolus-2.0` repo, build the secure foundation (Database, Sign-Up/Login, Homepage Free Audit, Legal pages, App Shell), and launch **Studio 1 (Market Radar)** in 5 working days.

---

## 1. Week 1 Goals & Deliverables (Plain-English Overview)

Here is what we are building this week and the exact **proof of completion** anyone can check at the end of Day 5:

| # | What We Are Achieving in Week 1 | Deliverable (Evidence of Completion) |
| :-: | :--- | :--- |
| **1** | **Clean up the new code folder** so old leftover test files and missing settings don't block the team. | A clean initial Git commit on `main`, zero stale lock/SQLite leftovers, and ready-to-fill `.env` templates. |
| **2** | **Build the private multi-client database** so agencies and businesses never see each other's data, while keeping all 473 SEO checks from v1. | Running PostgreSQL 16 database with all v2 tables, 473 metrics loaded, and a test proving Client B sees `0` rows from Client A. |
| **3** | **Add Sign-Up, Login, 2FA & Team Roles** so real users can create accounts, invite teammates, and reset passwords safely. | Live `/sign-up`, `/sign-in`, `/forgot-password`, and 2FA screens sending real emails; viewer accounts blocked (`403`) from editing. |
| **4** | **Submit Google & Meta app approvals early** (they take 2–6 weeks to review, so we start Day 2). | Submitted verification tickets/screenshots for Google (Search Console, GA4, Business Profile) and Meta apps. |
| **5** | **Launch the public Homepage & Free Website Test** so visitors can test any site before signing up and read our legal pages. | Live `/` homepage with a `<3s` Free URL Audit (work email unlocks full preview), Pricing/ROI section, Cookie Banner, and `/terms`, `/privacy`, `/dpa`. |
| **6** | **Launch the new App Shell & 3-Step Onboarding** so new users set up their first website smoothly. | Logged-in Obsidian dashboard (with Light/Dark mode & `Cmd+K` search) and a 3-step `/onboarding` wizard that saves the user's site (including *"Local physical business?"*). |
| **7** | **Launch Studio 1 (Market Radar) with live data** so users find keyword gaps, compare competitors, see competitor ads, and send targets to Studios 2, 3 & 4. | Live Studio 1 screens (Competitors, Keyword Lab, Paid Ads & Links) + slide-out detail drawer saving chosen keywords and link prospects straight into the database, with smart caching so repeat searches cost `$0`. |

---

## 2. What You Must Provide (And Why We Need It)

> [!IMPORTANT]
> **Submit Google & Meta OAuth reviews by Day 2** — external verification takes 2–6 weeks and must run while we build Weeks 1–4.

1. **Active SEO & AI Provider Keys (`apps/api/.env`)**
   - **Why we need this:** Powers real keyword volumes, SERP rankings, authority scores, and AI insights in Studio 1 (without these, searches return empty data).
   - **What to provide:** Active values for `DATAFORSEO_LOGIN`, `DATAFORSEO_PASSWORD`, `SERPER_API_KEY`, `ONPAGERANK_API_KEY`, `PAGESPEED_API_KEY`, `WHOISJSON_API_KEY`, `OPENROUTER_API_KEY`, `GEMINI_API_KEY`, `OPENAI_API_KEY`, `PERPLEXITY_API_KEY`, `YELP_API_KEY` (you can copy active ones from v1).

2. **Clerk Auth & Organizations** (`NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`, `CLERK_WEBHOOK_SECRET`)
   - **Why we need this:** Handles login, Google/Microsoft sign-in, password resets, 2FA security, and team/agency workspaces so we don't spend 2 weeks building auth from scratch.
   - **How to get it:**
     1. Go to [dashboard.clerk.com](https://dashboard.clerk.com) → **Create Application** (`Revolus`).
     2. Enable **Email + Password**, **Google**, and **Microsoft** sign-in.
     3. Under **Multi-factor**, enable **Authenticator App (TOTP)**.
     4. Under **Organizations**, enable **Organizations** and create roles: `super_admin`, `agency_admin`, `seo_lead`, `developer`, `client_viewer`.
     5. Copy the Publishable & Secret keys from **API Keys**.
     6. Under **Webhooks → Add Endpoint**, point to `<API_URL>/api/v1/webhooks/clerk` (subscribe to `user.*`, `organization.*`, `organizationMembership.*`) and copy the **Signing Secret** (`whsec_...`).

3. **Resend Transactional Email** (`RESEND_API_KEY`, `RESEND_FROM_EMAIL`)
   - **Why we need this:** Delivers verification codes, password resets, team invitations, and alerts from `@revolus.com` instead of landing in spam.
   - **How to get it:**
     1. Go to [resend.com](https://resend.com) → **Domains → Add Domain** (e.g., `revolus.com`).
     2. Add the **DKIM / SPF** DNS records in your DNS settings and click **Verify**.
     3. Create an API key (**API Keys → Create API Key**) and share the key + sender email (e.g., `noreply@revolus.com`).

4. **PostHog Analytics** (`NEXT_PUBLIC_POSTHOG_KEY`, `NEXT_PUBLIC_POSTHOG_HOST`, optional `NEXT_PUBLIC_GA4_MEASUREMENT_ID`)
   - **Why we need this:** Tracks the customer funnel (homepage audit → sign-up → Studio 1 usage) and session replays so you can see where users drop off.
   - **How to get it:**
     1. Go to [app.posthog.com](https://app.posthog.com) → **Project Settings**.
     2. Copy **Project API Key** (`phc_...`) and Host (`https://us.i.posthog.com` or `https://eu.i.posthog.com`).

5. **Google OAuth App Verification** (`GOOGLE_CLIENT_ID` / `GBP_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` / `GBP_CLIENT_SECRET`)
   - **Why we need this:** Lets customers securely connect Google Search Console, GA4, and Google Business Profile without seeing scary *"Unverified App"* warnings—Google's review takes 2–6 weeks.
   - **How to get it:**
     1. Open [console.cloud.google.com](https://console.cloud.google.com), enable **Google Search Console API**, **Google Analytics Data API**, and **Google Business Profile APIs**.
     2. Add scopes `webmasters.readonly`, `analytics.readonly`, `business.manage`.
     3. Set **OAuth Consent Screen** to **External**, add logo, domain, `/privacy`, `/terms`, and redirect URI (`<API_URL>/api/v1/integrations/google/callback`).
     4. Record a short consent-flow demo video and click **Publish App / Submit for Verification**.

6. **Meta Developer App** (`META_APP_ID`, `META_APP_SECRET`)
   - **Why we need this:** Required for customers to connect Facebook/Instagram pages for Social SEO tracking in Studio 4; Meta's Business & App Review also takes several weeks.
   - **How to get it:**
     1. Open [developers.facebook.com](https://developers.facebook.com) → **Create App** (Business type).
     2. Add **Facebook Login for Business** & **Instagram Graph API**; add privacy/terms URLs and redirect URI.
     3. Copy **App ID** & **App Secret**, and submit **Business Verification + App Review**.

7. **App Domains / URLs** (`NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_API_URL`, `CORS_ORIGIN`)
   - **Why we need this:** Clerk login redirects, Google/Meta OAuth callbacks, and legal pages must point to your real domain (e.g., `https://revolus.com` or staging URL).

---

## 3. Codebase Reality Check (`revolus-2.0` vs. Week 1 Needs)

| Area | What Is In `revolus-2.0` Now | Required Week 1 Action |
| :--- | :--- | :--- |
| **Git & Repo Hygiene** | Fresh repo on `main` (**0 commits**). Leftover files inside `packages/database/{apps,packages}`, `packages/database/prisma/dev.db*`, `packages/database/package-lock.json`, `apps/web/package-lock.json`. | **W1-00:** Delete those stale folders/`dev.db*`/`package-lock.json` files (monorepo uses `pnpm`), make clean initial commit. |
| **Env Files** | **One clean root `.env` file** (`Copy-Item .env.example .env`) feeds `apps/web`, `apps/api`, and `packages/database`. | **W1-00:** Copy `.env.example` to `.env` at the repo root and fill in Section 2 values. |
| **Database** (`packages/database`, `docker-compose.yml`) | `postgres:15-alpine`, Prisma `^5.10.0`, v1 tables (`User`, `Project`, `Scan`, `Audit`, `Metric`), 473 metrics in `prisma/seed-data/`. | **W1-01:** Switch to `pgvector/pgvector:pg16`, upgrade to Prisma `6.x`, add v2 multi-tenant tables + `$extends` workspace isolation, seed 473 metrics into `metric_definitions`. |
| **Frontend** (`apps/web`) | Legacy `/dashboard` removed; Next `14.1.0` / React `18`; `app/page.tsx` redirects to `/studios`; mock `/studios` has hardcoded `Acme Corp`, `460px` drawer, and dead `/dashboard` in `Cmd+K` (`StudioShell.tsx` L149). | **W1-03 & W1-05:** Upgrade to Next `15.1+` / React `19`. Build Homepage + Free Audit, Legal pages, Cookie Banner, `/onboarding`, Light/Dark toggle; fix `Cmd+K`; wire Studio 1 + `560px` L3 Drawer to live APIs & DB. |
| **Backend API** (`apps/api`) | NestJS `10` on Express (`@nestjs/platform-express`), BullMQ + DataForSEO, Serper, OpenPageRank, Competition & PaidTraffic scanners. **Security debt:** hardcoded fallback DataForSEO creds in `dataforseo.service.ts` (L11–12). | **W1-04:** Switch to `@nestjs/platform-fastify`; **remove hardcoded DataForSEO creds**; add Zod + RFC 7807 errors + post-DNS SSRF guard + `usage_records` quota guard + 72h Redis cache under `/api/v1/intelligence/*`. |

---

## 4. Week 1 Build Sequence (5-Day Parallel Plan)

- [ ] **W1-00 (Day 1 — Hygiene):** Clean stale files (`packages/database/{apps,packages}`, `dev.db*`, `package-lock.json`), expand `.env.example` files, make initial commit.
- [ ] **W1-01 (Day 1–2 — Database):** Update `docker-compose.yml` to `pgvector/pgvector:pg16`; upgrade Prisma to `6.x`; migrate all v2 tables (`organizations`, `users`, `workspaces`, `organization_members`, `usage_records`, `sites`, `connected_platforms`, `crawl_audits`, `metric_definitions`, `audit_metrics`, `dom_anomalies`, `content_drafts`, `local_profiles`, `execution_patches`, `rollback_snapshots`, `outreach_campaigns`, `tracked_keywords`, `geo_citations`, `api_keys`, `webhooks`, `audit_logs`) with composite indexes; add Prisma `$extends` tenant scoping; seed 473 metrics.
- [ ] **W1-02 (Day 1–2 — Auth & OAuth):** Wire `@clerk/nextjs` + `@clerk/backend` (`/sign-in`, `/sign-up`, `/forgot-password`, `/reset-password`, email verify, TOTP 2FA, Clerk Org/RBAC webhook sync), RBAC NestJS Guard, Resend templates, PostHog `identifyUser()`, and submit Google/Meta OAuth verification.
- [ ] **W1-03 (Day 2–4 — Public & Shell):** Upgrade `apps/web` to Next 15 + React 19; build `/` Hero + `<3s` Free URL Auditor + Pricing/ROI; add `/terms`, `/privacy`, `/dpa`, Cookie Banner (gates PostHog/GA4); upgrade `StudioShell.tsx` (Clerk switcher, Light/Dark mode, clean `Cmd+K`) + 3-step `/onboarding` (with *"Local physical business?"* toggle).
- [ ] **W1-04 (Day 2–4 — Studio 1 Backend):** Switch `apps/api` to `@nestjs/platform-fastify`; remove hardcoded DataForSEO creds; add Zod pipe, RFC 7807 filter, post-DNS SSRF guard, `usage_records` quota check, and BullMQ + 72h Redis cache workers for `/api/v1/intelligence/*`.
- [ ] **W1-05 (Day 4–5 — Studio 1 UI & Handoff):** Replace `studioData.ts` mocks in `Studio1Intelligence.tsx` with live `/api/v1/intelligence/*` data (Views A, B, C); widen L3 Drawer to `560px` (Top 100 SERP, PAA accordion with `"[Send to Content Studio as FAQ]"`, Ad hooks, JSON export); persist `"+ Add to Strategy"` → `tracked_keywords` & `content_drafts`, and `"[Add to Pitch List]"` → `outreach_campaigns`.

---

## 5. Security & Product-Goal Compliance Test Checklist

### A. Multi-Tenancy & Auth Security
- [ ] **Zero Cross-Tenant Leakage:** Query `Site`, `TrackedKeyword`, `ContentDraft`, and `OutreachCampaign` across Workspace A and Workspace B; Workspace B token returns `0` rows from Workspace A (`Prisma $extends`).
- [ ] **RBAC Enforcement:** `CLIENT_VIEWER` hitting write endpoints (`POST /api/v1/intelligence/*`, etc.) receives `403 Forbidden`.
- [ ] **JWT & Webhook Verification:** Tampered/expired Clerk JWT returns `401`; unsigned Clerk webhook returns `400/401`.
- [ ] **Auth Flows & 2FA:** Sign-up, email verification, sign-in, password reset, Google/MS SSO, and TOTP 2FA complete `< 2s`.

### B. SSRF, Input Validation & Secret Hygiene
- [ ] **Post-DNS SSRF Block:** Submitting `http://127.0.0.1`, `http://localhost`, `http://169.254.169.254/latest/meta-data`, `http://10.0.0.1`, `http://192.168.1.1`, `http://[::1]`, or a domain resolving to a private IP is blocked with RFC 7807 `400/422`.
- [ ] **Zod & RFC 7807:** Invalid inputs return `{ type, title, status, detail, traceId }` with **no stack traces** in production mode.
- [ ] **No Hardcoded Secrets:** `git grep` confirms zero fallback keys/passwords in source and no `.env` files tracked in git.

### C. GDPR, Legal & Analytics Compliance
- [ ] **Legal Pages Live:** `/terms`, `/privacy`, and `/dpa` return `200 OK` and are linked in footer & OAuth screens.
- [ ] **Consent-Gated Telemetry:** Before clicking "Accept" on the Cookie Banner in incognito, zero PostHog/GA4 requests fire.
- [ ] **Week 1 Events Verified:** After consent, all 7 events fire cleanly: `free_audit_submitted`, `auth_sign_up_completed`, `auth_sign_in_completed`, `auth_forgot_password_clicked`, `onboarding_domain_connected`, `studio1_keyword_searched`, `studio1_serp_drawer_opened`.

### D. Product Goal, Performance & UI Compliance
- [ ] **473-Metric Seed Integrity:** `SELECT COUNT(*) FROM metric_definitions;` equals `473`.
- [ ] **Speed & Cost Protection:** Free Audit `< 3s`; repeat Studio 1 query hits 72h Redis cache (`> 85%` hit rate, zero extra API cost); `usage_records` increments accurately.
- [ ] **UI Fidelity:** Obsidian Dark + Light mode toggle works; zero pastel/tinted capsule pills; `560px` L3 drawer runs at `60fps` with Top 100 SERP, PAA, and JSON export; `Cmd+K` has zero broken routes.
- [ ] **Cross-Studio Continuity:** `"+ Add to Strategy"` saves to `tracked_keywords` + `content_drafts`; `"[Add to Pitch List]"` saves to `outreach_campaigns`; onboarding *"Local physical business?"* flag persists for Week 2.
