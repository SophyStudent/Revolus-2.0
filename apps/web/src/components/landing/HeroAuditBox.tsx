'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Lock,
  Search,
  Sparkles,
  Unlock,
} from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { FreeAuditResult, runFreeAudit, unlockFreeAudit } from '@/lib/v2-api';

export function HeroAuditBox() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<FreeAuditResult | null>(null);
  const [email, setEmail] = useState('');
  const [unlocking, setUnlocking] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;
    setError('');
    setLoading(true);
    setUnlocked(false);
    trackEvent('free_audit_submitted', { domain: url.trim(), source: 'hero' });
    try {
      const data = await runFreeAudit(url.trim());
      setResult(data);
    } catch (err: any) {
      setError(err?.message || 'Unable to run instant audit for this URL.');
    } finally {
      setLoading(false);
    }
  };

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!result || !email.trim()) return;
    setError('');
    setUnlocking(true);
    try {
      await unlockFreeAudit(result.url, email.trim());
      setUnlocked(true);
    } catch (err: any) {
      setError(err?.message || 'Enter a valid work email.');
    } finally {
      setUnlocking(false);
    }
  };

  const scoreCircumference = 2 * Math.PI * 22;
  const scoreOffset = result
    ? scoreCircumference - (Math.max(0, Math.min(100, result.healthScore)) / 100) * scoreCircumference
    : scoreCircumference;

  return (
    <div className="mt-7 w-full">
      <form
        onSubmit={handleSubmit}
        className="group relative flex flex-col gap-2 rounded-xl border border-[#252D40] bg-[#0D121C]/95 p-2 shadow-[0_0_40px_-14px_rgba(139,92,246,0.45)] transition focus-within:border-[#8B5CF6] sm:flex-row sm:items-center"
      >
        <div className="flex flex-1 items-center gap-2.5 px-3">
          <Search className="h-4 w-4 shrink-0 text-[#8B5CF6]" />
          <input
            type="text"
            required
            aria-label="Website URL to audit"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://yourwebsite.com"
            className="w-full bg-transparent py-2 font-mono text-sm text-white outline-none placeholder:text-[#64748B]"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_24px_-6px_rgba(139,92,246,0.7)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <>
              <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              Auditing (&lt;3s)...
            </>
          ) : (
            <>
              Test My Site Free
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      {/* Micro-assurances under bar */}
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[#94A3B8]">
        <span className="inline-flex items-center gap-1.5">
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
          Live DOM &amp; Schema scan in &lt;3s
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-[#A78BFA]" />
          Previews actual Level 3 code fix
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Lock className="h-3.5 w-3.5 text-[#22D3EE]" />
          No credit card or read-write access required
        </span>
      </div>

      {error && (
        <div className="mt-3 flex items-center gap-2 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-300">
          <AlertTriangle className="h-4 w-4 shrink-0 text-rose-400" />
          <span>{error}</span>
        </div>
      )}

      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="mt-5 rounded-xl border border-[#232B3E] bg-[#0D121B] p-5 text-left shadow-2xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1A2130] pb-4">
              <div className="flex items-center gap-3.5">
                <div className="relative flex h-14 w-14 items-center justify-center">
                  <svg className="h-14 w-14 -rotate-90" viewBox="0 0 56 56">
                    <circle
                      cx="28"
                      cy="28"
                      r="22"
                      stroke="#1E2638"
                      strokeWidth="5"
                      fill="none"
                    />
                    <motion.circle
                      cx="28"
                      cy="28"
                      r="22"
                      stroke={result.healthScore >= 80 ? '#10B981' : result.healthScore >= 55 ? '#F59E0B' : '#F43F5E'}
                      strokeWidth="5"
                      strokeLinecap="round"
                      fill="none"
                      strokeDasharray={scoreCircumference}
                      initial={{ strokeDashoffset: scoreCircumference }}
                      animate={{ strokeDashoffset: scoreOffset }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                    />
                  </svg>
                  <span className="absolute font-mono text-xs font-semibold text-white">
                    {result.healthScore}
                  </span>
                </div>
                <div>
                  <div className="font-mono text-[11px] text-[#64748B]">
                    {result.hostname} · HTTP {result.statusCode} · {result.latencyMs}ms
                  </div>
                  <div className="mt-0.5 text-base font-semibold text-white">
                    Site Health Score:{' '}
                    <span className="font-mono text-emerald-400">{result.healthScore}/100</span>
                  </div>
                </div>
              </div>
              <div className="rounded-md border border-[#1E2638] bg-[#121826] px-3 py-1.5 font-mono text-xs text-[#CBD5E1]">
                {result.checksPassed}/{result.totalChecks} core checks passed
              </div>
            </div>

            <div className="mt-4 space-y-2">
              {result.findings.slice(0, 3).map((f) => (
                <div
                  key={f.title}
                  className="flex items-start justify-between gap-3 rounded-lg border border-[#192030] bg-[#080B11] px-3.5 py-2.5 text-xs"
                >
                  <div>
                    <span className="font-semibold text-white">{f.title}</span>
                    <span className="ml-2 text-[#94A3B8]">{f.detail}</span>
                  </div>
                  <span className="shrink-0 rounded bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] font-medium text-amber-400">
                    {f.severity}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-lg border border-[#222B3F] bg-[#080B11] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                  {unlocked ? (
                    <Unlock className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Lock className="h-3.5 w-3.5 text-[#A78BFA]" />
                  )}
                  Level 3 Auto-Fix Diff Preview ({result.teaserFix.target})
                </span>
                <span className="font-mono text-[11px] text-[#94A3B8]">
                  {unlocked ? 'Unlocked' : 'Work email unlocks AST patch'}
                </span>
              </div>

              <pre
                className={`mt-2.5 overflow-x-auto rounded-md border border-[#151B28] bg-[#05070B] p-3 font-mono text-[11px] leading-relaxed text-emerald-400 transition duration-300 ${
                  unlocked ? '' : 'select-none blur-xs'
                }`}
              >
                {`- ${result.teaserFix.beforeHtml}\n+ ${result.teaserFix.afterFix}`}
              </pre>

              {!unlocked ? (
                <form onSubmit={handleUnlock} className="mt-3 flex flex-col gap-2 sm:flex-row">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@agency.com — unlock full AST patch"
                    className="flex-1 rounded-lg border border-[#232B3E] bg-[#0F1420] px-3 py-2 text-xs text-white outline-none focus:border-[#8B5CF6]"
                  />
                  <button
                    type="submit"
                    disabled={unlocking}
                    className="rounded-lg bg-white px-4 py-2 text-xs font-semibold text-[#0A0C10] transition hover:bg-slate-200 disabled:opacity-60"
                  >
                    {unlocking ? 'Unlocking...' : 'Unlock Code Fix'}
                  </button>
                </form>
              ) : (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-emerald-400">
                  <span>Full diff unlocked for {email}. Deploy in 1 click inside Studio 3.</span>
                  <Link
                    href="/sign-up"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#8B5CF6] px-3.5 py-1.5 font-semibold text-white transition hover:bg-[#7C3AED]"
                  >
                    Deploy Free
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
