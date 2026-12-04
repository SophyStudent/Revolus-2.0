'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Check, Calculator, Sparkles, ArrowRight } from 'lucide-react';

export function PricingRoiSection() {
  const [clientSites, setClientSites] = useState(8);
  const devHoursSavedPerSite = 6;
  const hourlyRate = 110;
  const monthlySavings = clientSites * devHoursSavedPerSite * hourlyRate;

  const plans = [
    {
      name: 'Starter',
      subtitle: 'Solo operators & early SaaS teams',
      price: '$199',
      unit: '/mo',
      highlights: [
        '1 Workspace · 3 Managed Sites',
        '5,000 crawled pages / month',
        '250 daily SERP keywords · 25 GEO prompts',
        '1-Click GitHub PR & 1.2s Rollback',
      ],
      cta: 'Start Starter Trial',
      featured: false,
    },
    {
      name: 'Agency',
      subtitle: 'Multi-client growth agencies & scaleups',
      price: '$499',
      unit: '/mo',
      highlights: [
        '10 Workspaces · 25 Managed Sites',
        '50,000 crawled pages / month',
        '2,000 daily keywords · 150 AI GEO prompts',
        'White-label Client PDFs & Edge <15ms deploys',
      ],
      cta: 'Start Agency Trial',
      featured: true,
    },
    {
      name: 'Enterprise',
      subtitle: 'High-SKU catalogs & global brands',
      price: '$1,500+',
      unit: '/mo',
      highlights: [
        'Unlimited Workspaces & 250k+ pages/mo',
        '10,000+ daily keywords · 1,000+ GEO prompts',
        'Custom RBAC, SSO, DPA & dedicated SLA',
        'Priority Cloudflare Worker & API throughput',
      ],
      cta: 'Book Enterprise Demo',
      featured: false,
    },
  ];

  return (
    <section id="pricing" className="mx-auto max-w-6xl px-6 py-20">
      {/* Interactive ROI Calculator */}
      <div className="relative mb-12 overflow-hidden rounded-2xl border border-[#232B3E] bg-gradient-to-br from-[#121726] via-[#0C1018] to-[#080B11] p-6 sm:p-8">
        <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#8B5CF6]/15 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-lg">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#A78BFA]">
              <Calculator className="h-3.5 w-3.5" />
              Interactive Agency ROI Calculator
            </div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Replace dev backlog tickets with 1-click deployments
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
              Drag the slider to estimate engineering hours and monthly billing value recovered when
              your team stops waiting weeks for simple SEO code fixes.
            </p>

            <div className="mt-5 rounded-xl border border-[#1E2638] bg-[#080B12] p-4">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#CBD5E1]">Client sites managed</span>
                <span className="rounded bg-[#8B5CF6]/20 px-2.5 py-0.5 font-mono font-semibold text-[#C4B5FD]">
                  {clientSites} {clientSites === 1 ? 'site' : 'sites'}
                </span>
              </div>
              <input
                type="range"
                aria-label="Number of managed client sites"
                min={1}
                max={30}
                value={clientSites}
                onChange={(e) => setClientSites(Number(e.target.value))}
                className="mt-3 w-full cursor-pointer accent-[#8B5CF6]"
              />
              <div className="mt-1 flex justify-between font-mono text-[10px] text-[#64748B]">
                <span>1 site</span>
                <span>15 sites</span>
                <span>30 sites</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:w-[380px]">
            <div className="rounded-xl border border-[#1E2638] bg-[#080B12] p-5">
              <div className="font-mono text-[10px] uppercase text-[#64748B]">Dev Hours Saved</div>
              <div className="mt-2 font-mono text-3xl font-semibold text-white">
                {clientSites * devHoursSavedPerSite}h
                <span className="text-sm font-normal text-[#64748B]">/mo</span>
              </div>
              <div className="mt-1 text-[11px] text-[#94A3B8]">~6h/site engineering time</div>
            </div>
            <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-5">
              <div className="font-mono text-[10px] uppercase text-emerald-300/80">
                Est. Monthly Value
              </div>
              <div className="mt-2 font-mono text-3xl font-semibold text-emerald-400">
                ${monthlySavings.toLocaleString()}
              </div>
              <div className="mt-1 text-[11px] text-emerald-300/80">
                At $110/hr blended eng rate
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid gap-5 md:grid-cols-3">
        {plans.map((p) => (
          <div
            key={p.name}
            className={`relative flex flex-col justify-between rounded-2xl border p-6 transition ${
              p.featured
                ? 'border-[#8B5CF6] bg-gradient-to-b from-[#151A2E] to-[#0C1018] shadow-[0_20px_60px_-24px_rgba(139,92,246,0.55)]'
                : 'border-[#1B2233] bg-[#0B0F17] hover:border-[#2B354E]'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-base font-semibold text-white">{p.name}</span>
                {p.featured && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#8B5CF6]/50 bg-[#8B5CF6]/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#C4B5FD]">
                    <Sparkles className="h-3 w-3" />
                    MOST POPULAR
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-[#94A3B8]">{p.subtitle}</p>

              <div className="mt-5 flex items-baseline gap-1">
                <span className="font-mono text-4xl font-semibold tracking-tight text-white">
                  {p.price}
                </span>
                <span className="font-mono text-xs text-[#64748B]">{p.unit}</span>
              </div>

              <ul className="mt-6 space-y-2.5 border-t border-[#192030] pt-5 text-xs text-[#CBD5E1]">
                {p.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <Check
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        p.featured ? 'text-[#A78BFA]' : 'text-emerald-400'
                      }`}
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/sign-up"
              className={`mt-7 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                p.featured
                  ? 'bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] text-white shadow-[0_8px_24px_-6px_rgba(139,92,246,0.7)] hover:brightness-110'
                  : 'border border-[#262F44] bg-[#121723] text-white hover:bg-[#192032]'
              }`}
            >
              {p.cta}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
