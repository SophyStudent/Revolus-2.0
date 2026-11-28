'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@clerk/nextjs';
import { trackEvent } from '@/lib/analytics';
import { apiFetchV2 } from '@/lib/v2-api';

export default function OnboardingPage() {
  const router = useRouter();
  const { getToken } = useAuth();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [workspaceName, setWorkspaceName] = useState('');
  const [domain, setDomain] = useState('');
  const [cmsType, setCmsType] = useState<'CUSTOM' | 'WORDPRESS' | 'SHOPIFY' | 'WEBFLOW'>('CUSTOM');
  const [isLocalBusiness, setIsLocalBusiness] = useState(false);
  const [competitorsText, setCompetitorsText] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleComplete = async () => {
    setError('');
    setSubmitting(true);
    try {
      const token = await getToken();
      const competitors = competitorsText
        .split(',')
        .map((c) => c.trim())
        .filter(Boolean)
        .slice(0, 3);

      await apiFetchV2('/api/v1/workspaces/onboarding', token, {
        method: 'POST',
        body: {
          workspaceName: workspaceName.trim() || domain.trim(),
          domain: domain.trim(),
          cmsType,
          isLocalBusiness,
          competitors,
        },
      });

      trackEvent('onboarding_domain_connected', {
        domain: domain.trim(),
        cms_type: cmsType,
        is_local_business: isLocalBusiness,
      });

      if (inviteEmail.trim()) {
        await apiFetchV2('/api/v1/auth/invite', token, {
          method: 'POST',
          body: { email: inviteEmail.trim(), role: 'SEO_LEAD' },
        }).catch(() => undefined);
      }

      router.push('/studios');
    } catch (err: any) {
      setError(err?.message || 'Could not complete onboarding.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0A0C10] px-4 py-12">
      <div className="w-full max-w-xl rounded-lg border border-[#1E2430] bg-[#101319] p-6">
        <div className="flex items-center justify-between border-b border-[#1A1F29] pb-4">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-widest text-[#64748B]">
              Workspace Setup · Step {step} of 3
            </div>
            <h1 className="mt-1 text-xl font-semibold text-white">
              {step === 1 && 'Connect Your Primary Website'}
              {step === 2 && 'Competitors & Integration Mode'}
              {step === 3 && 'Invite Team & Launch Studio 1'}
            </h1>
          </div>
          <div className="flex gap-1.5">
            {[1, 2, 3].map((s) => (
              <span
                key={s}
                className={`h-1.5 w-7 rounded-full ${step >= s ? 'bg-white' : 'bg-[#232936]'}`}
              />
            ))}
          </div>
        </div>

        {error && (
          <div className="mt-4 rounded border border-[#F43F5E]/40 bg-[#F43F5E]/10 px-3 py-2 text-xs text-[#FB7185]">
            {error}
          </div>
        )}

        {step === 1 && (
          <div className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#CBD5E1]">Workspace / Client Name</label>
              <input
                type="text"
                value={workspaceName}
                onChange={(e) => setWorkspaceName(e.target.value)}
                placeholder="Acme Corp"
                className="mt-1.5 w-full rounded-md border border-[#1E2430] bg-[#0A0C10] px-3 py-2 text-sm text-white outline-none focus:border-[#5E6AD2]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#CBD5E1]">Primary Domain</label>
              <input
                type="text"
                required
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                placeholder="acme-corp.com"
                className="mt-1.5 w-full rounded-md border border-[#1E2430] bg-[#0A0C10] px-3 py-2 font-mono text-sm text-white outline-none focus:border-[#5E6AD2]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#CBD5E1]">Website Platform / CMS</label>
              <select
                value={cmsType}
                onChange={(e) => setCmsType(e.target.value as any)}
                className="mt-1.5 w-full rounded-md border border-[#1E2430] bg-[#0A0C10] px-3 py-2 text-sm text-white outline-none focus:border-[#5E6AD2]"
              >
                <option value="CUSTOM">Custom / GitHub / Next.js</option>
                <option value="WORDPRESS">WordPress</option>
                <option value="SHOPIFY">Shopify</option>
                <option value="WEBFLOW">Webflow</option>
              </select>
            </div>
            <label className="flex cursor-pointer items-start gap-3 rounded-md border border-[#1E2430] bg-[#0A0C10] p-3">
              <input
                type="checkbox"
                checked={isLocalBusiness}
                onChange={(e) => setIsLocalBusiness(e.target.checked)}
                className="mt-0.5 accent-white"
              />
              <div>
                <div className="text-xs font-semibold text-white">
                  Does this site serve physical/local customers?
                </div>
                <div className="text-[11px] text-[#94A3B8]">
                  Enables Local GBP, 3-Pack Geo-Grid &amp; EXIF image geotagging hubs in Studio 2.
                </div>
              </div>
            </label>
            <div className="flex justify-end pt-2">
              <button
                type="button"
                disabled={!domain.trim()}
                onClick={() => setStep(2)}
                className="rounded-md bg-white px-5 py-2 text-xs font-semibold text-[#0A0C10] hover:bg-slate-200 disabled:opacity-50"
              >
                Next: Competitors →
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#CBD5E1]">
                Competitor Domains (up to 3, comma-separated)
              </label>
              <input
                type="text"
                value={competitorsText}
                onChange={(e) => setCompetitorsText(e.target.value)}
                placeholder="linearflow.io, scaleops.ai"
                className="mt-1.5 w-full rounded-md border border-[#1E2430] bg-[#0A0C10] px-3 py-2 font-mono text-sm text-white outline-none focus:border-[#5E6AD2]"
              />
            </div>
            <div className="rounded-md border border-[#1E2430] bg-[#0A0C10] p-4 text-xs text-[#94A3B8]">
              <div className="font-semibold text-white">Audit-Only Mode Ready</div>
              <p className="mt-1">
                You can start immediately without CMS or OAuth credentials, and connect WordPress,
                Shopify, GitHub, Cloudflare, GSC, or GA4 later in Studio 3 &amp; Settings.
              </p>
            </div>
            <div className="flex justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="rounded-md border border-[#242A38] bg-[#161A23] px-4 py-2 text-xs text-white"
              >
                ← Back
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="rounded-md bg-white px-5 py-2 text-xs font-semibold text-[#0A0C10] hover:bg-slate-200"
              >
                Next: Team &amp; Launch →
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#CBD5E1]">
                Invite a Teammate (Optional)
              </label>
              <input
                type="email"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                placeholder="seo-lead@company.com"
                className="mt-1.5 w-full rounded-md border border-[#1E2430] bg-[#0A0C10] px-3 py-2 text-sm text-white outline-none focus:border-[#5E6AD2]"
              />
            </div>
            <div className="rounded-md border border-[#1E2430] bg-[#0A0C10] p-4 text-xs text-[#CBD5E1]">
              <div>
                Workspace: <strong className="text-white">{workspaceName || domain}</strong>
              </div>
              <div className="mt-1 font-mono text-[#94A3B8]">
                Domain: {domain} · CMS: {cmsType} · Local Mode: {isLocalBusiness ? 'ON' : 'OFF'}
              </div>
            </div>
            <div className="flex justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="rounded-md border border-[#242A38] bg-[#161A23] px-4 py-2 text-xs text-white"
              >
                ← Back
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={handleComplete}
                className="rounded-md bg-white px-5 py-2 text-xs font-semibold text-[#0A0C10] hover:bg-slate-200 disabled:opacity-60"
              >
                {submitting ? 'Provisioning...' : 'Provision Workspace & Open Studio 1'}
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
