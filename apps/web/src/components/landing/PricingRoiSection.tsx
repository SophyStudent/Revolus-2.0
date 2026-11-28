'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export function PricingRoiSection() {
  const [clientSites, setClientSites] = useState(8);
  const devHoursSavedPerSite = 6;
  const hourlyRate = 110;
  const monthlySavings = clientSites * devHoursSavedPerSite * hourlyRate;

  const plans = [
    {
      name: 'Starter',
      price: '$199',
      desc: '1 Workspace · 3 Sites · 5,000 pages/mo · 250 daily keywords · 25 GEO prompts',
      cta: 'Start Starter Trial',
      featured: false,
    },
    {
      name: 'Agency',
      price: '$499',
      desc: '10 Workspaces · 25 Sites · 50,000 pages/mo · 2,000 daily keywords · 150 GEO prompts',
      cta: 'Start Agency Trial',
      featured: true,
    },
    {
      name: 'Enterprise',
      price: '$1,500+',
      desc: 'Unlimited Workspaces · 250k+ pages/mo · 10k+ keywords · 1,000+ GEO prompts · SLA',
      cta: 'Book Enterprise Demo',
      featured: false,
    },
  ];

  return (
    <section id="pricing" className="mx-auto max-w-6xl px-6 py-20">
      <div className="mb-10 rounded-lg border border-[#1E2430] bg-[#101319] p-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-md">
            <div className="font-mono text-[11px] uppercase tracking-widest text-[#64748B]">
              Agency ROI Calculator
            </div>
            <h2 className="mt-1 text-xl font-semibold text-white">
              Replace manual dev tickets with 1-click SEO fixes
            </h2>
            <p className="mt-1 text-xs text-[#94A3B8]">
              Sites managed: <strong className="font-mono text-white">{clientSites}</strong>
            </p>
            <input
              type="range"
              min={1}
              max={30}
              value={clientSites}
              onChange={(e) => setClientSites(Number(e.target.value))}
              className="mt-3 w-full accent-white"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded border border-[#1E2430] bg-[#0A0C10] px-4 py-3">
              <div className="font-mono text-[10px] uppercase text-[#64748B]">Dev Hours Saved</div>
              <div className="mt-1 font-mono text-2xl font-semibold text-white">
                {clientSites * devHoursSavedPerSite}h/mo
              </div>
            </div>
            <div className="rounded border border-[#1E2430] bg-[#0A0C10] px-4 py-3">
              <div className="font-mono text-[10px] uppercase text-[#64748B]">Est. Monthly Value</div>
              <div className="mt-1 font-mono text-2xl font-semibold text-emerald-400">
                ${monthlySavings.toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {plans.map((p) => (
          <div
            key={p.name}
            className={`flex flex-col justify-between rounded-lg border p-6 ${
              p.featured
                ? 'border-[#5E6AD2] bg-[#101319]'
                : 'border-[#1E2430] bg-[#0D1016]'
            }`}
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white">{p.name}</span>
                {p.featured && (
                  <span className="font-mono text-[10px] text-[#818CF8]">MOST POPULAR</span>
                )}
              </div>
              <div className="mt-3 font-mono text-3xl font-semibold text-white">
                {p.price}
                <span className="text-xs font-normal text-[#64748B]">/mo</span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#94A3B8]">{p.desc}</p>
            </div>
            <Link
              href="/sign-up"
              className={`mt-6 block rounded-md px-4 py-2 text-center text-xs font-semibold ${
                p.featured
                  ? 'bg-white text-[#0A0C10] hover:bg-slate-200'
                  : 'border border-[#242A38] bg-[#161A23] text-white hover:bg-[#1C2230]'
              }`}
            >
              {p.cta}
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
