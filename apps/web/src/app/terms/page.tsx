import Link from 'next/link';

export const metadata = {
  title: 'Terms of Service — Revolus 2.0',
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#0A0C10] px-6 py-16 text-[#E2E8F0]">
      <div className="mx-auto max-w-3xl space-y-6">
        <Link href="/" className="font-mono text-xs text-[#94A3B8] hover:text-white">
          ← Back to Revolus 2.0
        </Link>
        <h1 className="text-3xl font-semibold tracking-tight text-white">Terms of Service</h1>
        <p className="font-mono text-xs text-[#64748B]">Effective Date: November 2026</p>
        <section className="space-y-3 text-sm leading-relaxed text-[#CBD5E1]">
          <p>
            Revolus provides an autonomous SEO and Generative Engine Optimization (GEO) operating
            system for authorized website owners and agencies.
          </p>
          <p>
            <strong>Authorized Domains Only:</strong> You may only scan, audit, or deploy automated
            patches to domains, CMS accounts, and GitHub repositories you own or are contractually
            authorized to manage.
          </p>
          <p>
            <strong>Usage Quotas &amp; Billing:</strong> Plan quotas (crawled pages, tracked keywords,
            GEO prompts, and AI actions) apply per monthly billing cycle. Over-quota usage requires
            plan upgrade.
          </p>
          <p>
            <strong>Autonomous Execution &amp; Rollbacks:</strong> Every automated patch captures a
            pre-mutation snapshot. You retain responsibility for reviewing Tier 2 and Tier 3 code
            changes prior to approval.
          </p>
        </section>
      </div>
    </main>
  );
}
