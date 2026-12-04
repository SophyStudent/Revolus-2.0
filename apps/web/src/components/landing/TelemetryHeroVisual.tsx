'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity,
  CheckCircle2,
  GitPullRequest,
  Globe,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';

interface PipelineStep {
  id: string;
  step: string;
  title: string;
  latency: string;
  badge: string;
  accent: string;
  beforeLine: string;
  afterLine: string;
  target: string;
  metrics: { label: string; value: string; delta: string }[];
}

const PIPELINE_STEPS: PipelineStep[] = [
  {
    id: 'crawl',
    step: '01',
    title: '463-Metric AST Scan',
    latency: '38ms DOM parse',
    badge: 'STUDIO 02',
    accent: '#A78BFA',
    target: 'https://client-store.io/pricing',
    beforeLine: '  <title>Pricing | Home Page Copy v2</title>',
    afterLine: '+ <link rel="canonical" href="https://client-store.io/pricing" />',
    metrics: [
      { label: 'DOM Signals', value: '463', delta: 'Audited' },
      { label: 'Critical Issues', value: '4', delta: 'Auto-fixable' },
      { label: 'Core Score', value: '68 -> 96', delta: '+28 pts' },
    ],
  },
  {
    id: 'diff',
    step: '02',
    title: 'Schema & Metadata Synthesis',
    latency: '120ms AST check',
    badge: 'AST VERIFIED',
    accent: '#22D3EE',
    target: 'JSON-LD · Product + FAQ',
    beforeLine: '- // Missing hasMerchantReturnPolicy & Offer priceCurrency',
    afterLine: '+ "@type": "Product", "offers": { "priceCurrency": "USD" }',
    metrics: [
      { label: 'Syntax Valid', value: '100%', delta: 'Zero errors' },
      { label: 'Salience Lift', value: '+41%', delta: 'GEO ready' },
      { label: 'Dev Tickets', value: '0', delta: 'No sprint wait' },
    ],
  },
  {
    id: 'deploy',
    step: '03',
    title: '1-Click PR & Edge Deploy',
    latency: '14ms global edge',
    badge: 'STUDIO 03',
    accent: '#10B981',
    target: 'GitHub PR #418 · Cloudflare Edge',
    beforeLine: '- Status: Pending Jira DEV-2041 (Est. 4 weeks)',
    afterLine: '+ Deployed: Worker Edge Rule #e81a · Snapshot Saved',
    metrics: [
      { label: 'Edge TTFB', value: '14ms', delta: 'Global V8' },
      { label: 'Rollback', value: '1.2s', delta: '1-click undo' },
      { label: 'PR Checks', value: 'Passed', delta: 'AST clean' },
    ],
  },
  {
    id: 'geo',
    step: '04',
    title: 'SERP & AI Citation Lift',
    latency: 'Live GEO telemetry',
    badge: 'STUDIO 04',
    accent: '#A78BFA',
    target: 'ChatGPT · Perplexity · Google AIO',
    beforeLine: '- AI Share of Voice: 8% (Uncited on commercial prompts)',
    afterLine: '+ Cited Primary Source: 34% Share (+26% MoM)',
    metrics: [
      { label: 'Top-3 Terms', value: '+19', delta: '14d lift' },
      { label: 'AI Citations', value: '34%', delta: '+26% share' },
      { label: 'Attr. Revenue', value: '$14.2k', delta: 'GA4 verified' },
    ],
  },
];

export function TelemetryHeroVisual() {
  const [activeIdx, setActiveIdx] = useState(2);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % PIPELINE_STEPS.length);
    }, 3600);
    return () => clearInterval(id);
  }, [paused]);

  const current = PIPELINE_STEPS[activeIdx];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative rounded-2xl border border-[#22293B] bg-[#0B0F17]/95 p-4 shadow-[0_24px_80px_-24px_rgba(139,92,246,0.35)] backdrop-blur-xl sm:p-5"
    >
      {/* Top window chrome */}
      <div className="flex items-center justify-between border-b border-[#1A2130] pb-3">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#334155]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#334155]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#8B5CF6]" />
          </div>
          <span className="ml-2 font-mono text-[11px] text-[#94A3B8]">
            revolus-autopilot.engine
          </span>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-400">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          LIVE PIPELINE
        </div>
      </div>

      {/* Animated SVG telemetry node flow */}
      <div className="relative mt-4">
        <svg
          className="pointer-events-none absolute top-5 left-0 hidden h-6 w-full sm:block"
          viewBox="0 0 400 24"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M 40 12 L 360 12"
            stroke="#1E2638"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          <motion.path
            d="M 40 12 L 360 12"
            stroke="url(#heroFlowGrad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0.25, pathOffset: 0 }}
            animate={{ pathOffset: [0, 0.75, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          />
          <defs>
            <linearGradient id="heroFlowGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="50%" stopColor="#22D3EE" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>
          </defs>
        </svg>

        <div className="relative grid grid-cols-4 gap-2">
          {PIPELINE_STEPS.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`group relative z-10 flex flex-col items-center rounded-xl border px-2 py-2.5 text-center transition ${
                  isActive
                    ? 'border-[#8B5CF6]/70 bg-[#141A29] shadow-[0_0_24px_-6px_rgba(139,92,246,0.5)]'
                    : 'border-[#1B2232] bg-[#0F141F] hover:border-[#2C364F]'
                }`}
              >
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-md font-mono text-[10px] font-semibold transition ${
                    isActive
                      ? 'bg-[#8B5CF6] text-white'
                      : 'bg-[#171E2E] text-[#94A3B8] group-hover:text-white'
                  }`}
                >
                  {item.step}
                </span>
                <span className="mt-1.5 line-clamp-1 text-[10px] font-medium text-[#CBD5E1]">
                  {item.title.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Stage Detail Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22 }}
          className="mt-4 rounded-xl border border-[#1E2536] bg-[#070A10] p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded bg-[#8B5CF6]/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#C4B5FD]">
                  {current.badge}
                </span>
                <span className="font-mono text-[11px] text-[#64748B]">{current.latency}</span>
              </div>
              <h3 className="mt-1.5 text-sm font-semibold text-white">{current.title}</h3>
            </div>
            <span className="inline-flex items-center gap-1 rounded-md border border-[#1E2638] bg-[#101522] px-2 py-1 font-mono text-[10px] text-[#94A3B8]">
              <Terminal className="h-3 w-3 text-[#22D3EE]" />
              {current.target}
            </span>
          </div>

          {/* Code Diff Preview */}
          <div className="mt-3 space-y-1 rounded-lg border border-[#171D2B] bg-[#05070B] p-3 font-mono text-[11px] leading-relaxed">
            <div className="truncate text-rose-400/85">{current.beforeLine}</div>
            <div className="truncate text-emerald-400">{current.afterLine}</div>
          </div>

          {/* 3 Telemetry KPIs */}
          <div className="mt-3 grid grid-cols-3 gap-2">
            {current.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-lg border border-[#171E2C] bg-[#0D111A] px-2.5 py-2"
              >
                <div className="text-[10px] text-[#64748B]">{m.label}</div>
                <div className="mt-0.5 font-mono text-xs font-semibold text-white">{m.value}</div>
                <div className="font-mono text-[10px] text-emerald-400">{m.delta}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Bottom Action Footer */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#192030] bg-[#0E131D] px-3 py-2 text-[11px]">
        <div className="flex items-center gap-3 text-[#94A3B8]">
          <span className="inline-flex items-center gap-1">
            <GitPullRequest className="h-3.5 w-3.5 text-[#A78BFA]" />
            GitHub PR
          </span>
          <span className="inline-flex items-center gap-1">
            <Globe className="h-3.5 w-3.5 text-[#22D3EE]" />
            Edge &lt;15ms
          </span>
          <span className="inline-flex items-center gap-1">
            <RotateCcw className="h-3.5 w-3.5 text-emerald-400" />
            1.2s Rollback
          </span>
        </div>
        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-400">
          <ShieldCheck className="h-3.5 w-3.5" />
          AST Safe
        </span>
      </div>

      {/* Subtle spark corner badge */}
      <div className="pointer-events-none absolute -right-3 -bottom-3 hidden items-center gap-1.5 rounded-full border border-[#8B5CF6]/40 bg-[#120F24] px-3 py-1 font-mono text-[10px] text-[#C4B5FD] shadow-lg sm:flex">
        <Sparkles className="h-3 w-3 text-[#A78BFA]" />
        4 Studios · 463 Metrics · 1 OS
      </div>
    </div>
  );
}
