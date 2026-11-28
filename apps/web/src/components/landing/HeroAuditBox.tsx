'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { trackEvent } from '@/lib/analytics';
import { FreeAuditResult, runFreeAudit, unlockFreeAudit } from '@/lib/v2-api';

export function HeroAuditBox() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<FreeAuditResult | null>(null);
  const [email, setEmail] = useState('');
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
    try {
      await unlockFreeAudit(result.url, email.trim());
      setUnlocked(true);
    } catch (err: any) {
      setError(err?.message || 'Enter a valid work email.');
    }
  };

  return (
    <div className="mx-auto mt-8 max-w-2xl">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-2 rounded-lg border border-[#1E2430] bg-[#101319] p-2 sm:flex-row"
      >
        <input
          type="text"
          required
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://yourwebsite.com"
          className="flex-1 bg-transparent px-3 py-2.5 font-mono text-sm text-white outline-none placeholder:text-[#64748B]"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-[#0A0C10] hover:bg-slate-200 disabled:opacity-60"
        >
          {loading ? 'Auditing (<3s)...' : 'Test My Site Free'}
        </button>
      </form>

      {error && (
        <div className="mt-3 rounded-md border border-[#F43F5E]/40 bg-[#F43F5E]/10 px-3 py-2 text-xs text-[#FB7185]">
          {error}
        </div>
      )}

      {result && (
        <div className="mt-5 rounded-lg border border-[#1E2430] bg-[#101319] p-5 text-left">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1A1F29] pb-4">
            <div>
              <div className="font-mono text-xs text-[#64748B]">
                {result.hostname} · HTTP {result.statusCode} · {result.latencyMs}ms
              </div>
              <div className="mt-1 text-base font-semibold text-white">
                Instant Site Health Score:{' '}
                <span className="font-mono text-emerald-400">{result.healthScore}/100</span>
              </div>
            </div>
            <div className="font-mono text-xs text-[#94A3B8]">
              {result.checksPassed}/{result.totalChecks} core checks passed
            </div>
          </div>

          <div className="mt-4 space-y-2">
            {result.findings.slice(0, 3).map((f) => (
              <div
                key={f.title}
                className="flex items-start justify-between gap-3 rounded border border-[#1A1F29] bg-[#0A0C10] px-3 py-2 text-xs"
              >
                <div>
                  <span className="font-semibold text-white">{f.title}</span>
                  <span className="ml-2 text-[#94A3B8]">{f.detail}</span>
                </div>
                <span className="font-mono text-[#F59E0B]">{f.severity}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-md border border-[#1E2430] bg-[#0A0C10] p-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-white">
                Level 3 Auto-Fix Diff Preview ({result.teaserFix.target})
              </span>
              <span className="font-mono text-[#64748B]">
                {unlocked ? 'Unlocked' : 'Work email required'}
              </span>
            </div>

            <pre
              className={`mt-2 overflow-x-auto rounded bg-[#080A0D] p-3 font-mono text-[11px] leading-relaxed text-emerald-400 transition ${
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
                  placeholder="Enter work email to unlock code fix..."
                  className="flex-1 rounded border border-[#1E2430] bg-[#101319] px-3 py-2 text-xs text-white outline-none focus:border-[#5E6AD2]"
                />
                <button
                  type="submit"
                  className="rounded bg-white px-4 py-2 text-xs font-semibold text-[#0A0C10] hover:bg-slate-200"
                >
                  Unlock Code Fix
                </button>
              </form>
            ) : (
              <div className="mt-3 flex items-center justify-between text-xs text-emerald-400">
                <span>Full diff unlocked for {email}. Ready to deploy in 1 click inside Studio 3.</span>
                <Link
                  href="/sign-up"
                  className="rounded bg-white px-3 py-1.5 font-semibold text-[#0A0C10] hover:bg-slate-200"
                >
                  Deploy Free →
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
