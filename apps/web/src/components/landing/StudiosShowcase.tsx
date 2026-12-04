'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Bot,
  CheckCircle2,
  Code2,
  Compass,
  GitPullRequest,
  Globe,
  RotateCcw,
  Sparkles,
} from 'lucide-react';

interface StudioSpec {
  id: '01' | '02' | '03' | '04';
  code: string;
  title: string;
  tagline: string;
  coverage: string;
  summary: string;
  bullets: string[];
  ctaLabel: string;
}

const STUDIOS: StudioSpec[] = [
  {
    id: '01',
    code: 'STUDIO 01',
    title: 'Market Intelligence',
    tagline: 'Competitor Venn Gaps, Ad Spy & Link Prospects',
    coverage: '70+ Market & SERP Signals',
    summary:
      'Reveal keywords your competitors rank for that you miss, benchmark paid ad creatives, and inspect live Top-100 SERP blueprints in one interactive radar.',
    bullets: [
      '3-way Competitor Keyword Gap Venn & Jaccard overlap',
      'Commercial search intent + difficulty scoring',
      '1-click send opportunities straight to Studio 2 Content Briefs',
    ],
    ctaLabel: 'Open Studio 01 Radar',
  },
  {
    id: '02',
    code: 'STUDIO 02',
    title: 'Audit & Live Studio',
    tagline: '463-Metric Diagnostic Core & Real-Time NLP Editor',
    coverage: '290+ Technical, On-Page & Local Signals',
    summary:
      'Inspect XPath DOM anomalies alongside live Surfer-style entity optimization, GSC indexing telemetry, and Google Local/EXIF checks.',
    bullets: [
      'Progressive 3-level drilldown (Macro Pulse -> Studio -> XPath Ledger)',
      'Real-time Entity Salience & NLP score gauge as you edit copy',
      'Instant auto-fix patch generation queued straight to Studio 3',
    ],
    ctaLabel: 'Explore Studio 02 Audit',
  },
  {
    id: '03',
    code: 'STUDIO 03',
    title: 'Autonomous Execution',
    tagline: '1-Click GitHub PR, Edge Rewriter & 1.2s Rollback',
    coverage: 'Zero Dev-Ticket Bottlenecks',
    summary:
      'Review AST-validated HTML, canonical, redirect, and JSON-LD schema diffs in an approval inbox—then deploy globally in <15ms with an atomic undo ledger.',
    bullets: [
      'Creates clean reviewed GitHub Pull Requests automatically',
      'Cloudflare Workers V8 edge rewrites across 310+ global PoPs',
      '1.2-second immutable Rollback Time Machine per deployment',
    ],
    ctaLabel: 'Preview Studio 03 Inbox',
  },
  {
    id: '04',
    code: 'STUDIO 04',
    title: 'Tracking & GEO Analytics',
    tagline: 'Daily Google Rank Radar + ChatGPT & Perplexity Citations',
    coverage: '107+ AI Visibility & Attribution Metrics',
    summary:
      'Prove true ROI across both classic SERPs and generative engines (ChatGPT Search, Perplexity, Google AIO), complete with automated white-label PDFs.',
    bullets: [
      'Dual-axis Google Rank + AI Answer Citation Share tracking',
      'GA4 organic & GEO revenue attribution per deployed patch',
      'One-click branded Agency Client PDF reports',
    ],
    ctaLabel: 'Inspect Studio 04 GEO',
  },
];

function StudioPreviewGraphic({ id }: { id: StudioSpec['id'] }) {
  if (id === '01') {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#1A2130] pb-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-white">
            <Compass className="h-4 w-4 text-[#A78BFA]" />
            Competitor Overlap &amp; Untapped Demand
          </div>
          <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-400">
            148 Gaps Found ($14.2k/mo)
          </span>
        </div>

        {/* Animated Venn Diagram SVG */}
        <div className="grid gap-4 sm:grid-cols-5 sm:items-center">
          <div className="flex justify-center sm:col-span-2">
            <svg className="h-36 w-48" viewBox="0 0 220 150" fill="none">
              <motion.circle
                cx="86"
                cy="75"
                r="48"
                stroke="#8B5CF6"
                strokeWidth="1.5"
                fill="#8B5CF6"
                fillOpacity="0.16"
                animate={{ scale: [1, 1.03, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.circle
                cx="134"
                cy="75"
                r="48"
                stroke="#22D3EE"
                strokeWidth="1.5"
                fill="#22D3EE"
                fillOpacity="0.14"
                animate={{ scale: [1.02, 0.99, 1.02] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              />
              <text x="58" y="78" fill="#E2E8F0" fontSize="10" fontFamily="monospace">
                You
              </text>
              <text x="136" y="78" fill="#67E8F9" fontSize="10" fontFamily="monospace">
                Rival
              </text>
              <text x="98" y="64" fill="#A7F3D0" fontSize="10" fontFamily="monospace">
                +148
              </text>
              <text x="95" y="92" fill="#94A3B8" fontSize="8" fontFamily="monospace">
                Gaps
              </text>
            </svg>
          </div>

          <div className="space-y-2 sm:col-span-3">
            {[
              { kw: 'autonomous seo platform', vol: '6,400', kd: '34', val: '$5.8k' },
              { kw: 'cloudflare edge canonical fix', vol: '2,900', kd: '22', val: '$4.1k' },
              { kw: 'ai citation share tracker', vol: '4,200', kd: '28', val: '$4.3k' },
            ].map((row) => (
              <div
                key={row.kw}
                className="flex items-center justify-between rounded-lg border border-[#1B2233] bg-[#080B12] px-3 py-2 font-mono text-[11px]"
              >
                <span className="truncate text-[#E2E8F0]">{row.kw}</span>
                <div className="flex shrink-0 items-center gap-3">
                  <span className="text-[#94A3B8]">Vol {row.vol}</span>
                  <span className="rounded bg-[#8B5CF6]/20 px-1.5 py-0.5 text-[#C4B5FD]">
                    KD {row.kd}
                  </span>
                  <span className="text-emerald-400">{row.val}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (id === '02') {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#1A2130] pb-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-white">
            <Activity className="h-4 w-4 text-[#22D3EE]" />
            463-Metric Core + Live NLP Content Gauge
          </div>
          <span className="rounded bg-[#22D3EE]/15 px-2 py-0.5 font-mono text-[10px] text-[#67E8F9]">
            XPath DOM Active
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-4 rounded-xl border border-[#1B2233] bg-[#080B12] p-4">
            <svg className="h-20 w-20 shrink-0 -rotate-90" viewBox="0 0 64 64">
              <circle cx="32" cy="32" r="25" stroke="#1E2638" strokeWidth="6" fill="none" />
              <motion.circle
                cx="32"
                cy="32"
                r="25"
                stroke="#10B981"
                strokeWidth="6"
                strokeLinecap="round"
                fill="none"
                strokeDasharray={157}
                initial={{ strokeDashoffset: 157 }}
                animate={{ strokeDashoffset: 25 }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
              />
            </svg>
            <div>
              <div className="font-mono text-[10px] text-[#64748B]">NLP TOPICAL DEPTH</div>
              <div className="font-mono text-2xl font-semibold text-white">
                84<span className="text-sm text-[#64748B]">/100</span>
              </div>
              <div className="mt-1 text-[11px] text-emerald-400">+19 target entities matched</div>
            </div>
          </div>

          <div className="space-y-2 rounded-xl border border-[#1B2233] bg-[#080B12] p-3.5 font-mono text-[11px]">
            <div className="text-[#94A3B8]">Detected DOM Selector</div>
            <div className="truncate rounded bg-[#05070B] px-2.5 py-1.5 text-[#C4B5FD]">
              /html/head/script[@type=&quot;application/ld+json&quot;]
            </div>
            <div className="flex items-center justify-between pt-1">
              <span className="text-amber-400">2 schema properties missing</span>
              <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-emerald-400">
                Fix Ready
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === '03') {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#1A2130] pb-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-white">
            <Code2 className="h-4 w-4 text-emerald-400" />
            AST Execution Inbox · Safe Diff Dispatch
          </div>
          <span className="inline-flex items-center gap-1 rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-400">
            <RotateCcw className="h-3 w-3" />
            1.2s Rollback Armed
          </span>
        </div>

        <div className="rounded-xl border border-[#1B2233] bg-[#06080E] p-3.5 font-mono text-[11px] leading-relaxed">
          <div className="mb-2 flex items-center justify-between text-[#64748B]">
            <span>apps/web/app/pricing/page.tsx</span>
            <span className="text-[#A78BFA]">PR #418 · AST Validated</span>
          </div>
          <div className="rounded bg-rose-500/10 px-2 py-1 text-rose-300">
            - &lt;meta name=&quot;robots&quot; content=&quot;noindex&quot; /&gt;
          </div>
          <div className="mt-1 rounded bg-emerald-500/10 px-2 py-1 text-emerald-300">
            + &lt;link rel=&quot;canonical&quot; href=&quot;https://acme.io/pricing&quot; /&gt;
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center font-mono text-[11px]">
          <div className="rounded-lg border border-[#1D2436] bg-[#0B1019] py-2 text-[#E2E8F0]">
            <GitPullRequest className="mx-auto mb-1 h-4 w-4 text-[#A78BFA]" />
            GitHub PR Ready
          </div>
          <div className="rounded-lg border border-[#1D2436] bg-[#0B1019] py-2 text-[#E2E8F0]">
            <Globe className="mx-auto mb-1 h-4 w-4 text-[#22D3EE]" />
            Edge 14ms Live
          </div>
          <div className="rounded-lg border border-emerald-500/35 bg-emerald-500/10 py-2 text-emerald-300">
            <CheckCircle2 className="mx-auto mb-1 h-4 w-4 text-emerald-400" />
            Snapshot Locked
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-[#1A2130] pb-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-white">
          <Bot className="h-4 w-4 text-[#A78BFA]" />
          SERP Rank + Generative Engine Citation Share
        </div>
        <span className="rounded bg-[#8B5CF6]/20 px-2 py-0.5 font-mono text-[10px] text-[#C4B5FD]">
          ChatGPT · Perplexity · AIO
        </span>
      </div>

      {/* Animated SVG Multi-Series Growth Curve */}
      <div className="rounded-xl border border-[#1B2233] bg-[#070A10] p-4">
        <svg className="h-28 w-full" viewBox="0 0 360 100" fill="none">
          <line x1="0" y1="25" x2="360" y2="25" stroke="#151C2C" strokeDasharray="3 3" />
          <line x1="0" y1="55" x2="360" y2="55" stroke="#151C2C" strokeDasharray="3 3" />
          <line x1="0" y1="85" x2="360" y2="85" stroke="#151C2C" strokeDasharray="3 3" />
          <motion.path
            d="M 10 84 C 70 80, 120 65, 175 50 C 230 35, 290 24, 350 14"
            stroke="#8B5CF6"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          />
          <motion.path
            d="M 10 88 C 75 86, 130 74, 185 62 C 245 48, 300 36, 350 28"
            stroke="#22D3EE"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.05, ease: 'easeOut' }}
          />
        </svg>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
          <span className="text-[#C4B5FD]">● AI Citation Share: 34% (+26%)</span>
          <span className="text-[#67E8F9]">● Avg SERP Pos: #2.4 (+11 spots)</span>
          <span className="inline-flex items-center gap-1 text-emerald-400">
            <BarChart3 className="h-3.5 w-3.5" />
            $28.4k GA4 ROI
          </span>
        </div>
      </div>
    </div>
  );
}

export function StudiosShowcase() {
  const [activeId, setActiveId] = useState<StudioSpec['id']>('01');
  const activeStudio = STUDIOS.find((s) => s.id === activeId) ?? STUDIOS[0];

  return (
    <section id="studios" className="mx-auto max-w-6xl px-6 py-20">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#242C3F] bg-[#101522] px-3 py-1 font-mono text-[11px] text-[#67E8F9]">
            <Sparkles className="h-3.5 w-3.5 text-[#22D3EE]" />
            4-STUDIO AUTONOMOUS ARCHITECTURE
          </div>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            One cohesive Operating System from discovery to deployed code.
          </h2>
        </div>
        <p className="max-w-sm text-xs leading-relaxed text-[#94A3B8]">
          Click any studio below to inspect its workflow telemetry before launching your workspace.
        </p>
      </div>

      {/* Interactive Studio Selector Pills */}
      <div className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {STUDIOS.map((s) => {
          const isActive = s.id === activeId;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveId(s.id)}
              className={`relative cursor-pointer rounded-xl border px-4 py-3.5 text-left transition ${
                isActive
                  ? 'border-[#8B5CF6]/70 bg-[#131829]'
                  : 'border-[#1B2233] bg-[#0B0F17] hover:border-[#2B354E]'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="studioTabPill"
                  className="pointer-events-none absolute inset-0 rounded-xl border border-[#8B5CF6]/70 bg-[#8B5CF6]/5"
                />
              )}
              <div className="relative flex items-center justify-between font-mono text-[10px] text-[#64748B]">
                <span className={isActive ? 'text-[#C4B5FD]' : ''}>{s.code}</span>
                <span>→</span>
              </div>
              <div className="relative mt-1 text-sm font-semibold text-white">{s.title}</div>
              <div className="relative mt-0.5 line-clamp-1 text-[11px] text-[#94A3B8]">
                {s.tagline}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Studio Showcase Stage */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStudio.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="mt-6 grid gap-6 rounded-2xl border border-[#21293C] bg-[#0C1018] p-6 lg:grid-cols-12 lg:items-center lg:p-8"
        >
          <div className="lg:col-span-5">
            <div className="font-mono text-xs font-semibold text-[#A78BFA]">
              {activeStudio.code} · {activeStudio.coverage}
            </div>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white">
              {activeStudio.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">{activeStudio.summary}</p>
            <ul className="mt-5 space-y-2.5 text-xs text-[#CBD5E1]">
              {activeStudio.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Link
                href="/sign-up"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-[#0A0C10] transition hover:bg-slate-200"
              >
                {activeStudio.ctaLabel}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="rounded-xl border border-[#1E2638] bg-[#090D15] p-5 lg:col-span-7">
            <StudioPreviewGraphic id={activeStudio.id} />
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
