import Link from 'next/link';

export const metadata = {
  title: 'Privacy Policy — Revolus 2.0',
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#0A0C10] px-6 py-16 text-[#E2E8F0]">
      <div className="mx-auto max-w-3xl space-y-6">
        <Link href="/" className="font-mono text-xs text-[#94A3B8] hover:text-white">
          ← Back to Revolus 2.0
        </Link>
        <h1 className="text-3xl font-semibold tracking-tight text-white">Privacy Policy</h1>
        <p className="font-mono text-xs text-[#64748B]">Effective Date: November 2026</p>
        <section className="space-y-3 text-sm leading-relaxed text-[#CBD5E1]">
          <p>
            Revolus collects only the account, workspace, and integration data strictly needed to
            run SEO diagnostics, track rankings/AI citations, and apply user-approved patches.
          </p>
          <p>
            <strong>Multi-Tenant Data Isolation:</strong> Customer sites, audits, keyword sets, and
            credentials are strictly scoped per Organization and Workspace.
          </p>
          <p>
            <strong>Credential Encryption &amp; Telemetry:</strong> Connected platform tokens (GSC,
            GA4, GBP, CMS, GitHub, Cloudflare) are encrypted at rest with AES-256-GCM. Optional
            product analytics (PostHog / GA4) load only after explicit cookie consent.
          </p>
          <p>
            <strong>Data Export &amp; Deletion:</strong> Workspace administrators may export or
            permanently delete workspace records under GDPR/CCPA.
          </p>
        </section>
      </div>
    </main>
  );
}
