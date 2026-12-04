'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  Bot,
  CheckCircle2,
  Clock,
  GitPullRequest,
  Layers,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';

interface ProblemSolutionItem {
  id: string;
  problemTitle: string;
  problemAudience: string;
  problemImpact: string;
  painBadge: string;
  solutionStudio: string;
  solutionTitle: string;
  solutionSummary: string;
  beforeMetric: { label: string; value: string };
  afterMetric: { label: string; value: string };
  visualLines: { type: 'remove' | 'add' | 'info'; text: string }[];
  icon: 'clock' | 'bot' | 'shield' | 'layers';
}

const MAPPINGS: ProblemSolutionItem[] = [
  {
    id: 'backlog',
    problemTitle: '200-page audit PDFs rot in Jira dev queues',
    problemAudience: 'Agencies & Growth Leads',
    painBadge: '6-Week Engineering Bottleneck',
    problemImpact:
      'Legacy crawlers export CSVs and screenshots, forcing marketers to beg engineers for basic title, canonical, and JSON-LD changes.',
    solutionStudio: 'STUDIO 03 · AUTONOMOUS EXECUTION',
    solutionTitle: 'AST-validated diffs deployed via 1-Click PR or Edge',
    solutionSummary:
      'Revolus stages syntax-checked HTML & schema patches right inside your workspace—ship a clean GitHub PR or rewrite Cloudflare Edge responses in <15ms.',
    beforeMetric: { label: 'Legacy Fix Cycle', value: '38 days' },
    afterMetric: { label: 'Revolus 1-Click', value: '14ms live' },
    visualLines: [
      { type: 'remove', text: '- Jira DEV-1842: "Update 420 product canonicals" (Stalled 5 wks)' },
      { type: 'add', text: '+ Revolus Patch #912 -> AST Verified -> GitHub PR #418 Created' },
      { type: 'info', text: '✓ Edge Worker synchronized across 310 PoPs · Zero layout shift' },
    ],
    icon: 'clock',
  },
  {
    id: 'ai-search',
    problemTitle: 'Organic clicks vanish to ChatGPT & Perplexity answers',
    problemAudience: 'B2B SaaS & Marketing VPs',
    painBadge: 'AI Search Blindspot',
    problemImpact:
      'Traditional rank trackers only check 10 blue Google links while buyers ask ChatGPT, Perplexity, and Google AI Overviews directly.',
    solutionStudio: 'STUDIO 04 · GEO CITATION RADAR',
    solutionTitle: 'Track AI Share of Voice & boost entity salience',
    solutionSummary:
      'Monitor live prompt citations across ChatGPT, Perplexity, and Google AIO daily—then patch missing entities & schema inside Studio 2 to win primary source links.',
    beforeMetric: { label: 'AI Engine Visibility', value: 'Untracked' },
    afterMetric: { label: 'GEO Citation Share', value: '34% (+26%)' },
    visualLines: [
      { type: 'remove', text: '- Prompt: "Best enterprise payroll API" -> 0 brand mentions' },
      { type: 'add', text: '+ Studio 2 injected Organization + SoftwareApplication JSON-LD' },
      { type: 'info', text: '✓ Perplexity & ChatGPT now cite docs.brand.io as primary source' },
    ],
    icon: 'bot',
  },
  {
    id: 'risk',
    problemTitle: 'Fear an automated script will break checkout or layouts',
    problemAudience: 'High-SKU E-Commerce & CTOs',
    painBadge: 'Production Risk',
    problemImpact:
      'Blind bulk plugins mutate live templates unpredictably—a single broken tag or redirect loop costs tens of thousands per hour.',
    solutionStudio: 'ROLLBACK TIME MACHINE',
    solutionTitle: 'Pre-flight DOM guards & atomic 1.2s rollback',
    solutionSummary:
      'Every deployment passes strict AST schema validation, preserves before-state immutable snapshots, and rolls back globally in 1.2 seconds with one click.',
    beforeMetric: { label: 'Hotfix Recovery', value: '45m revert' },
    afterMetric: { label: 'Time Machine', value: '1.2s undo' },
    visualLines: [
      { type: 'info', text: '● Snapshot #snap_9f2a captured pre-deploy (SHA256 verified)' },
      { type: 'add', text: '+ Pre-flight DOM guard: 0 broken selectors, 200 OK checkout ping' },
      { type: 'info', text: '↺ Instant Rollback armed: 1 click restores exact origin state' },
    ],
    icon: 'shield',
  },
  {
    id: 'sprawl',
    problemTitle: 'Paying for 4 disconnected tools & reconciling spreadsheets',
    problemAudience: 'Multi-Client Agency Teams',
    painBadge: 'Tool Sprawl ($900+/mo)',
    problemImpact:
      'Teams bounce between Ahrefs, Screaming Frog, Surfer, and Looker Studio while spending Friday afternoons screenshotting client PDFs.',
    solutionStudio: 'UNIFIED 4-STUDIO OS',
    solutionTitle: 'Research -> Audit -> Deploy -> Client ROI PDF in one flow',
    solutionSummary:
      'Discover competitor keyword gaps in Studio 1, optimize content in Studio 2, deploy in Studio 3, and send white-label GA4 ROI reports from Studio 4.',
    beforeMetric: { label: 'Disconnected Stack', value: '5 logins' },
    afterMetric: { label: 'Revolus 2.0', value: '1 Workspace' },
    visualLines: [
      { type: 'remove', text: '- Export CSV from Tool A -> Edit in Doc B -> Wait for Dev C' },
      { type: 'add', text: '+ Studio 1 Keyword -> Studio 2 Live Brief -> Studio 3 1-Click PR' },
      { type: 'info', text: '✓ Studio 4 auto-mails branded GA4 + GEO ROI PDF on 1st of month' },
    ],
    icon: 'layers',
  },
];

function PainIcon({ icon, active }: { icon: ProblemSolutionItem['icon']; active: boolean }) {
  const cls = `h-4 w-4 ${active ? 'text-[#A78BFA]' : 'text-[#64748B]'}`;
  if (icon === 'clock') return <Clock className={cls} />;
  if (icon === 'bot') return <Bot className={cls} />;
  if (icon === 'shield') return <ShieldAlert className={cls} />;
  return <Layers className={cls} />;
}

export function ProblemSolutionMapper() {
  const [selectedId, setSelectedId] = useState<string>(MAPPINGS[0].id);
  const current = MAPPINGS.find((m) => m.id === selectedId) ?? MAPPINGS[0];

  return (
    <section id="problem-solution" className="mx-auto max-w-6xl px-6 py-20">
      <div className="max-w-2xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#242C3F] bg-[#101522] px-3 py-1 font-mono text-[11px] text-[#C4B5FD]">
          <AlertCircle className="h-3.5 w-3.5 text-[#8B5CF6]" />
          PROBLEM → SOLUTION MATRIX
        </div>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Every SEO bottleneck, mapped directly to autonomous execution.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
          Select an agency or marketing bottleneck on the left to inspect how Revolus 2.0 turns
          manual diagnostic pain into verified, reversible output.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Left: Pain Selector Cards */}
        <div className="space-y-3 lg:col-span-5">
          {MAPPINGS.map((item) => {
            const active = item.id === current.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`relative w-full cursor-pointer rounded-xl border p-4 text-left transition ${
                  active
                    ? 'border-[#8B5CF6]/70 bg-[#121726] shadow-[0_12px_36px_-16px_rgba(139,92,246,0.5)]'
                    : 'border-[#1B2233] bg-[#0C1018] hover:border-[#2A344D]'
                }`}
              >
                {active && (
                  <motion.div
                    layoutId="painActiveBar"
                    className="absolute top-3 bottom-3 left-0 w-1 rounded-r-full bg-gradient-to-b from-[#A78BFA] to-[#22D3EE]"
                  />
                )}
                <div className="flex items-center justify-between gap-2 pl-2">
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-wide uppercase text-[#94A3B8]">
                    <PainIcon icon={item.icon} active={active} />
                    {item.problemAudience}
                  </span>
                  <span
                    className={`rounded px-2 py-0.5 font-mono text-[10px] ${
                      active
                        ? 'bg-rose-500/15 text-rose-300'
                        : 'bg-[#151B28] text-[#64748B]'
                    }`}
                  >
                    {item.painBadge}
                  </span>
                </div>
                <div className="mt-2 pl-2 text-sm font-semibold text-white">
                  {item.problemTitle}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Animated Solution Visualizer */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.22 }}
              className="flex h-full flex-col justify-between rounded-2xl border border-[#222A3D] bg-gradient-to-br from-[#101524] via-[#0B0F18] to-[#080B11] p-6 sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-md border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#C4B5FD]">
                    {current.solutionStudio}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-400">
                    <CheckCircle2 className="h-4 w-4" />
                    Automated Resolution
                  </span>
                </div>

                {/* Pain recap pill */}
                <div className="mt-4 rounded-lg border border-rose-500/20 bg-rose-500/5 px-3.5 py-2.5 text-xs leading-relaxed text-[#CBD5E1]">
                  <span className="font-mono font-semibold text-rose-300">PAIN: </span>
                  {current.problemImpact}
                </div>

                <h3 className="mt-5 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                  {current.solutionTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                  {current.solutionSummary}
                </p>

                {/* Execution Trace */}
                <div className="mt-5 space-y-2 rounded-xl border border-[#1B2233] bg-[#06090F] p-4 font-mono text-xs">
                  {current.visualLines.map((line, i) => (
                    <motion.div
                      key={line.text}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className={`truncate ${
                        line.type === 'remove'
                          ? 'text-rose-400/85'
                          : line.type === 'add'
                          ? 'text-emerald-400'
                          : 'text-[#38BDF8]'
                      }`}
                    >
                      {line.text}
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Before -> After Metric Comparison Bar */}
              <div className="mt-6 grid grid-cols-1 gap-3 border-t border-[#1A2131] pt-5 sm:grid-cols-3 sm:items-center">
                <div className="rounded-lg border border-[#1E2536] bg-[#0B0F18] px-3.5 py-2.5">
                  <div className="font-mono text-[10px] uppercase text-[#64748B]">
                    {current.beforeMetric.label}
                  </div>
                  <div className="mt-0.5 font-mono text-base font-semibold text-rose-300 line-through decoration-rose-400/60">
                    {current.beforeMetric.value}
                  </div>
                </div>
                <div className="hidden items-center justify-center sm:flex">
                  <div className="flex items-center gap-2 rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/10 px-3 py-1 font-mono text-[11px] text-[#C4B5FD]">
                    <GitPullRequest className="h-3.5 w-3.5" />
                    <ArrowRight className="h-3.5 w-3.5" />
                    <RotateCcw className="h-3.5 w-3.5" />
                  </div>
                </div>
                <div className="rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2.5">
                  <div className="font-mono text-[10px] uppercase text-emerald-300/80">
                    {current.afterMetric.label}
                  </div>
                  <div className="mt-0.5 font-mono text-base font-semibold text-emerald-400">
                    {current.afterMetric.value}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
