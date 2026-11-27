# REVOLUS 2.0 — ANALYTICS SETUP & EXACT EVENT IMPLEMENTATION GUIDE
### Step-by-Step Setup, Exact Event Names, Target File Paths & Live Monitoring Dashboards

---

## 1. The Tool Setup: How We Monitor Everything

To monitor visitors, sign-ups, and clicks without messy code or multiple conflicting dashboards, Revolus 2.0 uses **PostHog** (backed by Google Analytics 4 for marketing ad spend).

### What PostHog Gives You:
1. **Live Activity Stream:** See what users are doing right now in real time.
2. **Session Video Replays:** Watch video recordings of user sessions to see where people hesitate, click the wrong thing, or leave.
3. **Drop-Off Funnels:** Simple visual bar charts showing where people drop out of the sign-up or onboarding flow.
4. **Instant Alerts:** Get notified in Slack or email when someone buys a plan or hits an error.

### How to Install It (2 Minutes for Developers):
```bash
npm install posthog-js
```

In your `.env.local`:
```env
NEXT_PUBLIC_POSTHOG_KEY=phc_live_your_actual_key_here
NEXT_PUBLIC_POSTHOG_HOST=https://app.posthog.com
```

---

## 2. The Central Tracking Helper (`src/lib/analytics.ts`)

Instead of writing tracking code from scratch on every button, developers use this clean helper file:

```typescript
// File path: src/lib/analytics.ts
import posthog from 'posthog-js';

// Send any event with its details
export function trackEvent(eventName: string, properties: Record<string, any> = {}) {
  if (typeof window !== 'undefined') {
    posthog.capture(eventName, {
      timestamp: new Date().toISOString(),
      ...properties,
    });
    
    // In local development, print to console so engineers can verify it works
    if (process.env.NODE_ENV === 'development') {
      console.log(`📡 [Event Tracked] ${eventName}:`, properties);
    }
  }
}

// Link all events to a logged-in user
export function identifyUser(userId: string, traits: { email?: string; organization?: string; plan?: string }) {
  if (typeof window !== 'undefined') {
    posthog.identify(userId, traits);
  }
}
```

---

## 3. The Master Event Registry (Exact Names, Files & Code)

Here is every single event name, the exact file path where it lives, when it fires, and the data it sends:

| Exact Event Name | Trigger Location | Exact File Path | When It Fires | Data Properties Sent |
| :--- | :--- | :--- | :--- | :--- |
| `free_audit_submitted` | Homepage Hero Input | `src/components/landing/HeroAuditBox.tsx` | Visitor types domain & clicks "Test My Site" | `{ domain: url, source: 'hero' }` |
| `auth_sign_up_completed` | Sign-Up Page | `src/app/(auth)/sign-up/page.tsx` | User successfully creates account | `{ email: user.email, provider: 'email', plan: 'starter' }` |
| `auth_sign_in_completed` | Login Page | `src/app/(auth)/sign-in/page.tsx` | User successfully logs in | `{ userId: user.id, is_sso: false }` |
| `auth_forgot_password_clicked` | Forgot Password Page | `src/app/(auth)/forgot-password/page.tsx` | User requests password reset link | `{ email: enteredEmail }` |
| `onboarding_domain_connected` | Onboarding Step 1 | `src/components/onboarding/Step1Domain.tsx` | User adds their root website domain | `{ domain: cleanDomain, cms_type: selectedCms }` |
| `studio1_keyword_searched` | Studio 1 Keyword Lab | `src/components/studio1/KeywordSearchInput.tsx` | User types keyword and presses enter | `{ query: text, search_volume: result.volume }` |
| `studio1_serp_drawer_opened` | Studio 1 Table Row | `src/components/studio1/KeywordTableRow.tsx` | User clicks row to view Top 100 SERP | `{ keyword: row.keyword, current_rank: row.rank }` |
| `studio2_crawl_started` | Studio 2 Audit | `src/components/studio2/CrawlTriggerButton.tsx` | User clicks "Start Full Website Crawl" | `{ max_pages: 500, respect_robots: true }` |
| `studio2_dom_inspector_opened` | Studio 2 Table Row | `src/components/studio2/AnomalyTableRow.tsx` | User clicks error row to see DOM fix | `{ xpath: row.xpath, severity: 'P0', issue: row.issue }` |
| `studio3_patch_approved` | Studio 3 Action Drawer | `src/components/studio3/DiffActionFooter.tsx` | User clicks "Approve & Push Live" | `{ patch_type: 'SCHEMA_FAQ', target_engine: 'GITHUB_PR' }` |
| `studio3_rollback_clicked` | Studio 3 Action Drawer | `src/components/studio3/DiffActionFooter.tsx` | User clicks red "Rollback (1.2s)" button | `{ patch_id: patch.id, reason: 'user_reverted' }` |
| `studio4_geo_citation_checked`| Studio 4 Table Row | `src/components/studio4/GeoTableRow.tsx` | User clicks row to check Google AI citation | `{ prompt: row.query, cited: row.is_cited, position: 1 }` |
| `studio4_pdf_downloaded` | Studio 4 Report Hub | `src/components/studio4/PdfExportButton.tsx` | User clicks "Download Client PDF Report" | `{ workspace_id: ws.id, pages: 12, branding: true }` |

---

## 4. How Developers Add It in Real Code (1 Line of Code)

### Example 1: Homepage Free Audit (`src/components/landing/HeroAuditBox.tsx`)
```tsx
import { trackEvent } from '@/lib/analytics';

export function HeroAuditBox() {
  const handleTestSite = (domain: string) => {
    // 1. Run the audit
    startAudit(domain);

    // 2. Track the event
    trackEvent('free_audit_submitted', {
      domain: domain,
      source: 'homepage_hero'
    });
  };

  return (
    <button onClick={() => handleTestSite(domain)}>Test My Site Free</button>
  );
}
```

### Example 2: Studio 3 "Approve & Push" (`src/components/studio3/DiffActionFooter.tsx`)
```tsx
import { trackEvent } from '@/lib/analytics';

export function DiffActionFooter({ patch }) {
  const handleApprove = () => {
    // 1. Open the GitHub PR
    dispatchToGitHub(patch.id);

    // 2. Track the top conversion event!
    trackEvent('studio3_patch_approved', {
      patch_type: patch.type,
      target_engine: 'GITHUB_PR',
      confidence: patch.confidence
    });
  };

  return (
    <button onClick={handleApprove} className="btn-approve">Approve & Push Live</button>
  );
}
```

---

## 5. How You Actually Monitor It (The Daily View)

When you log into PostHog or your Revolus Admin screen, here is what you actually look at:

### 1. The Sign-Up & Activation Funnel (Bar Chart)
You see a simple bar chart showing the steps:
* **Step 1:** 1,000 visitors viewed homepage
* **Step 2:** 450 ran the free audit tool *(45% conversion)*
* **Step 3:** 120 created an account *(27% conversion)*
* **Step 4:** 85 connected their website *(71% conversion)*
* **Step 5:** 60 clicked *"Approve & Push"* to fix code *(70% conversion)*

**How this helps you:** If Step 2 $\rightarrow$ Step 3 drops from 450 to 5, you know the sign-up page is too long or confusing, and you can fix it immediately.

### 2. Live Session Video Replays
* PostHog records anonymous video replays of real users navigating your site.
* If a customer gets frustrated, clicks a button 5 times in a row ("rage clicking"), or leaves, you can watch the 30-second video of their mouse movement to see why.

### 3. Automated Slack Alerts
Connect PostHog to your team Slack channel:
* 🟢 **Slack ping:** *"New customer signed up: John from Acme Agency!"*
* 🟢 **Slack ping:** *"Customer just deployed a code patch in Studio 3!"*
* 🔴 **Slack ping:** *"User clicked Rollback button on patch #142."*
