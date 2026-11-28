import Link from 'next/link';

export const metadata = {
  title: 'Data Processing Addendum (DPA) — Revolus 2.0',
};

export default function DpaPage() {
  return (
    <main className="min-h-screen bg-[#0A0C10] px-6 py-16 text-[#E2E8F0]">
      <div className="mx-auto max-w-3xl space-y-6">
        <Link href="/" className="font-mono text-xs text-[#94A3B8] hover:text-white">
          ← Back to Revolus 2.0
        </Link>
        <h1 className="text-3xl font-semibold tracking-tight text-white">
          Data Processing Addendum (GDPR / CCPA)
        </h1>
        <p className="font-mono text-xs text-[#64748B]">Standard Controller-to-Processor Terms</p>
        <section className="space-y-3 text-sm leading-relaxed text-[#CBD5E1]">
          <p>
            When agencies process client analytics or search console properties inside Revolus 2.0,
            Customer acts as Data Controller and Revolus acts as Data Processor.
          </p>
          <p>
            <strong>Sub-Processors:</strong> Clerk (authentication), PostgreSQL/Supabase (primary
            storage), Redis/Upstash (ephemeral job queue &amp; 72h cache), Resend (transactional
            email), and user-configured SEO/AI providers.
          </p>
          <p>
            <strong>Security Controls:</strong> TLS 1.3 in transit, AES-256-GCM for stored OAuth
            credentials, immutable workspace audit logs, and post-DNS SSRF egress validation.
          </p>
        </section>
      </div>
    </main>
  );
}
