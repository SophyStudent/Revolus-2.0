import Link from 'next/link';
import {
  ArrowRight,
  Bot,
  Code2,
  GitPullRequest,
  Globe,
  LineChart,
  ShieldCheck,
} from 'lucide-react';
import { HeroAuditBox } from '@/components/landing/HeroAuditBox';
import { TelemetryHeroVisual } from '@/components/landing/TelemetryHeroVisual';
import { ProblemSolutionMapper } from '@/components/landing/ProblemSolutionMapper';
import { StudiosShowcase } from '@/components/landing/StudiosShowcase';
import { AudienceFitSection } from '@/components/landing/AudienceFitSection';
import { PricingRoiSection } from '@/components/landing/PricingRoiSection';

const STACK_ECOSYSTEM = [
  { name: 'GitHub Pull Requests', tag: 'AST-Verified Diffs', icon: GitPullRequest },
  { name: 'Cloudflare Workers', tag: '<15ms Global Edge', icon: Globe },
  { name: 'WordPress · Shopify · Webflow', tag: 'CMS Direct Push', icon: Code2 },
  { name: 'Google Search Console & GA4', tag: 'Revenue Attribution', icon: LineChart },
  { name: 'ChatGPT · Perplexity · Google AIO', tag: 'Live GEO Radar', icon: Bot },
];

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#06080D] text-[#F8FAFC]">
      {/* Ambient Radial Violet & Cyan Backlights */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[540px] w-[960px] -translate-x-1/2 rounded-full bg-[#7C3AED]/14 blur-[130px]" />
        <div className="absolute top-[38%] -right-48 h-[420px] w-[520px] rounded-full bg-[#06B6D4]/8 blur-[120px]" />
        <div className="telemetry-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      </div>

      {/* Sticky Glassmorphic Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#192030]/80 bg-[#06080D]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <img
              src="/brand/revolus-ribbon-r.png"
              alt="Revolus"
              width={32}
              height={22}
              className="h-6 w-auto object-contain"
            />
            <span className="text-base font-semibold tracking-tight text-white">REVOLUS</span>
            <span className="rounded-md border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#C4B5FD]">
              v2.0
            </span>
          </Link>

          <nav className="hidden items-center gap-6 text-xs font-medium text-[#94A3B8] md:flex">
            <a href="#problem-solution" className="transition hover:text-white">
              Problems → Fixes
            </a>
            <a href="#studios" className="transition hover:text-white">
              4 Studios
            </a>
            <a href="#audience" className="transition hover:text-white">
              Who It&apos;s For
            </a>
            <a href="#pricing" className="transition hover:text-white">
              Pricing &amp; ROI
            </a>
          </nav>

          <div className="flex items-center gap-3 text-xs">
            <Link
              href="/sign-in"
              className="rounded-lg px-3 py-1.5 font-medium text-[#CBD5E1] transition hover:bg-[#121723] hover:text-white"
            >
              Sign In
            </Link>
            <Link
              href="/sign-up"
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 font-semibold text-[#06080D] transition hover:bg-slate-200"
            >
              Start Free
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="mx-auto max-w-6xl px-6 pt-14 pb-16 lg:pt-20 lg:pb-20">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#242D42] bg-[#0D121D] px-3.5 py-1.5 font-mono text-[11px] text-[#CBD5E1]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#8B5CF6] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#A78BFA]" />
                </span>
                AUTONOMOUS SEO &amp; GEO OPERATING SYSTEM · 463+ SIGNALS
              </div>

              <h1 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[54px]">
                Stop handing clients{' '}
                <span className="bg-gradient-to-r from-[#C4B5FD] via-[#A78BFA] to-[#22D3EE] bg-clip-text text-transparent">
                  200-page audit PDFs.
                </span>
                <br />
                Deploy fixes in 1 click.
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                Revolus 2.0 turns SEO diagnosis directly into reviewed production code. Scan 463+
                signals, synthesize AST-validated diffs, deploy across GitHub PRs or Cloudflare Edge
                with <span className="font-mono text-[#E2E8F0]">1.2s</span> rollback, and track
                ChatGPT &amp; Perplexity citations.
              </p>

              <HeroAuditBox />
            </div>

            <div className="lg:col-span-5">
              <TelemetryHeroVisual />
            </div>
          </div>
        </section>

        {/* Native Execution Ecosystem Bar */}
        <section className="border-y border-[#161D2C] bg-[#090C13]/85 py-6">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-4 flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#64748B]">
              <span>Native Diagnosis-to-Deployment Pipeline</span>
              <span className="hidden items-center gap-1.5 text-emerald-400 sm:inline-flex">
                <ShieldCheck className="h-3.5 w-3.5" />
                Tenant-Isolated &amp; GDPR Ready
              </span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {STACK_ECOSYSTEM.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.name}
                    className="flex items-center gap-3 rounded-xl border border-[#192030] bg-[#0C1018] px-3.5 py-2.5"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#222B3F] bg-[#121826]">
                      <Icon className="h-4 w-4 text-[#A78BFA]" />
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold text-white">{item.name}</div>
                      <div className="font-mono text-[10px] text-[#64748B]">{item.tag}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Interactive Problem -> Solution Mapper */}
        <ProblemSolutionMapper />

        {/* Interactive 4-Studio Showcase */}
        <StudiosShowcase />

        {/* Audience Fit Cards */}
        <AudienceFitSection />

        {/* Agency ROI & Pricing Tiers */}
        <PricingRoiSection />

        {/* High-Contrast Final CTA */}
        <section className="mx-auto max-w-6xl px-6 pb-20">
          <div className="relative overflow-hidden rounded-2xl border border-[#2C244A] bg-gradient-to-r from-[#14112B] via-[#101627] to-[#0B111C] p-8 sm:p-12">
            <div className="pointer-events-none absolute -top-24 right-10 h-64 w-64 rounded-full bg-[#8B5CF6]/20 blur-3xl" />
            <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl">
                <div className="font-mono text-[11px] uppercase tracking-widest text-[#C4B5FD]">
                  READY IN 60 SECONDS
                </div>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  Turn your next site audit into deployed revenue fixes today.
                </h2>
                <p className="mt-2 text-sm text-[#94A3B8]">
                  Create your isolated workspace, run Studio 1 market radar, and review your first
                  1-click patch queue in under two minutes.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/sign-up"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#06080D] transition hover:bg-slate-200"
                >
                  Launch Workspace Free
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/studios"
                  className="rounded-xl border border-[#2C354D] bg-[#0D121D] px-5 py-3 text-sm font-semibold text-white transition hover:border-[#8B5CF6]"
                >
                  Open Studios
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Branded Footer */}
      <footer className="relative z-10 border-t border-[#171E2E] bg-[#05070B] py-10">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <img
              src="/brand/revolus-ribbon-r.png"
              alt="Revolus"
              width={28}
              height={19}
              className="h-5 w-auto object-contain"
            />
            <span className="text-xs text-[#64748B]">
              © 2026 Revolus Inc. Autonomous 4-Studio SEO &amp; GEO Operating System.
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs text-[#94A3B8]">
            <Link href="/studios" className="hover:text-white">
              Studios
            </Link>
            <Link href="/sign-in" className="hover:text-white">
              Sign In
            </Link>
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
