'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Rocket, ShoppingBag, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const AUDIENCES = [
  {
    icon: Building2,
    segment: 'SEO & Growth Agencies',
    scale: 'Managing 10 – 50+ Client Accounts',
    bottleneck: 'Drowning in manual audits, Jira dev delays, and fragile client retention.',
    outcome:
      'Deploy fixes without client dev bottlenecks, isolate every brand by workspace, and export automated white-label GA4 + GEO ROI PDFs.',
    stat: '30 dev hrs/mo saved on 5 sites',
    accent: 'from-[#8B5CF6]/20 to-transparent',
  },
  {
    icon: Rocket,
    segment: 'B2B SaaS & Tech Scaleups',
    scale: 'In-House Growth & Product Marketing',
    bottleneck:
      'Technical SEO sits behind product sprints while AI search engines answer buyer prompts directly.',
    outcome:
      'Open AST-verified GitHub Pull Requests directly against your repo and boost brand citations inside ChatGPT, Perplexity & Google AIO.',
    stat: '+26% AI citation share',
    accent: 'from-[#06B6D4]/20 to-transparent',
  },
  {
    icon: ShoppingBag,
    segment: 'High-SKU E-Commerce',
    scale: '50,000+ Catalog & Collection URLs',
    bottleneck:
      'Missing Merchant Product schema, redirect chains, and canonical leaks quietly kill checkout revenue.',
    outcome:
      'Apply streaming Cloudflare Edge HTML rewrites in <15ms globally with pre-flight DOM checks and instant 1.2s atomic rollback.',
    stat: '<15ms global edge patch',
    accent: 'from-emerald-500/20 to-transparent',
  },
];

export function AudienceFitSection() {
  return (
    <section id="audience" className="mx-auto max-w-6xl px-6 py-16">
      <div className="text-center">
        <div className="font-mono text-[11px] uppercase tracking-widest text-[#A78BFA]">
          BUILT FOR HIGH-VELOCITY TEAMS
        </div>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Tailored for teams tired of waiting on tickets.
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-[#94A3B8]">
          Whether you bill retainers across 25 domains or protect a high-SKU storefront, Revolus 2.0
          bridges the exact gap between finding an issue and shipping the fix.
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {AUDIENCES.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.segment}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#1D2436] bg-[#0B0F17] p-6 transition hover:border-[#8B5CF6]/55"
            >
              <div
                className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b ${item.accent}`}
              />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#252E44] bg-[#111726]">
                    <Icon className="h-5 w-5 text-[#A78BFA]" />
                  </div>
                  <span className="font-mono text-[10px] text-[#64748B]">{item.scale}</span>
                </div>

                <h3 className="mt-5 text-lg font-semibold text-white">{item.segment}</h3>

                <div className="mt-4 rounded-lg border border-[#1A2130] bg-[#070A10] p-3 text-xs leading-relaxed text-[#94A3B8]">
                  <span className="font-mono text-[10px] font-semibold uppercase text-rose-300">
                    Problem:{' '}
                  </span>
                  {item.bottleneck}
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#CBD5E1]">{item.outcome}</p>
              </div>

              <div className="relative mt-6 flex items-center justify-between border-t border-[#171E2E] pt-4">
                <span className="font-mono text-xs font-semibold text-emerald-400">{item.stat}</span>
                <Link
                  href="/sign-up"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-white group-hover:text-[#C4B5FD]"
                >
                  Start free <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
