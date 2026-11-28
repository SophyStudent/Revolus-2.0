import Link from 'next/link';
import { HeroAuditBox } from '@/components/landing/HeroAuditBox';
import { PricingRoiSection } from '@/components/landing/PricingRoiSection';

export default function HomePage() {
  const studios = [
    {
      num: '01',
      name: 'Market Intelligence',
      desc: 'Uncover competitor keyword gaps, paid ad spend, and high-authority link prospects.',
    },
    {
      num: '02',
      name: 'Audit & Live Studio',
      desc: '463-metric diagnostic core, XPath DOM inspection, Local/EXIF hub & real-time NLP editor.',
    },
    {
      num: '03',
      name: 'Autonomous Execution',
      desc: 'Push metadata, schema, and redirects in 1 click via GitHub PR, CMS, or Edge with 1.2s rollback.',
    },
    {
      num: '04',
      name: 'Tracking & GEO',
      desc: 'Daily SERP rank radar, ChatGPT/Perplexity/AIO citation share, GA4 ROI & client PDFs.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#0A0C10] text-[#F8FAFC]">
      <header className="border-b border-[#1C2029] bg-[#080A0D]">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-2.5">
            <span className="font-semibold tracking-tight text-white">Revolus</span>
            <span className="rounded border border-[#232936] bg-[#131720] px-1.5 py-0.5 font-mono text-[10px] text-[#94A3B8]">
              v2.0
            </span>
          </div>
          <nav className="flex items-center gap-4 text-xs">
            <a href="#studios" className="text-[#94A3B8] hover:text-white">
              4 Studios
            </a>
            <a href="#pricing" className="text-[#94A3B8] hover:text-white">
              Pricing
            </a>
            <Link href="/sign-in" className="text-[#CBD5E1] hover:text-white">
              Sign In
            </Link>
            <Link
              href="/sign-up"
              className="rounded-md bg-white px-3.5 py-1.5 font-semibold text-[#0A0C10] hover:bg-slate-200"
            >
              Get Started
            </Link>
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-6 pt-20 pb-14 text-center">
        <div className="inline-flex items-center gap-2 rounded-md border border-[#1E2430] bg-[#101319] px-3 py-1 font-mono text-[11px] text-[#94A3B8]">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Autonomous SEO &amp; GEO Operating System
        </div>
        <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Find SEO &amp; AI Search gaps.
          <br />
          Deploy fixes in 1 click.
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#94A3B8]">
          Stop handing clients 200-page passive audit PDFs. Revolus 2.0 diagnoses 463+ signals,
          stages AST-validated code diffs, deploys across GitHub/CMS/Edge with instant rollback, and
          proves Google + AI citation ROI.
        </p>

        <HeroAuditBox />
      </section>

      <section id="studios" className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {studios.map((s) => (
            <div
              key={s.num}
              className="rounded-lg border border-[#1E2430] bg-[#101319] p-5"
            >
              <div className="font-mono text-xs text-[#64748B]">STUDIO {s.num}</div>
              <h3 className="mt-2 text-sm font-semibold text-white">{s.name}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <PricingRoiSection />

      <footer className="border-t border-[#1C2029] bg-[#080A0D] py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 text-xs text-[#64748B]">
          <span>© 2026 Revolus Inc. Monochrome Telemetry SEO OS.</span>
          <div className="flex items-center gap-5">
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
            <Link href="/privacy" className="hover:text-white">
              Privacy
            </Link>
            <Link href="/dpa" className="hover:text-white">
              DPA (GDPR)
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
