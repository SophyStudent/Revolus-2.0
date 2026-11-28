'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { setAnalyticsConsent } from '@/lib/analytics';

const STORAGE_KEY = 'revolus_cookie_consent';

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const handleDecision = (accepted: boolean) => {
    setAnalyticsConsent(accepted);
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed bottom-4 right-4 z-50 max-w-md rounded-lg border border-[#232936] bg-[#101319] p-4 shadow-2xl"
    >
      <div className="text-xs font-semibold text-white">Privacy &amp; Telemetry Preferences</div>
      <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
        Revolus uses essential auth cookies and optional PostHog/GA4 analytics (disabled until you
        accept). See our{' '}
        <Link href="/privacy" className="text-white underline underline-offset-2">
          Privacy Policy
        </Link>{' '}
        and{' '}
        <Link href="/dpa" className="text-white underline underline-offset-2">
          DPA
        </Link>
        .
      </p>
      <div className="mt-3 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => handleDecision(false)}
          className="rounded-md border border-[#232936] bg-[#161A23] px-3 py-1.5 text-xs font-medium text-[#CBD5E1] hover:text-white"
        >
          Decline Optional
        </button>
        <button
          type="button"
          onClick={() => handleDecision(true)}
          className="rounded-md bg-white px-3 py-1.5 text-xs font-semibold text-[#0A0C10] hover:bg-slate-200"
        >
          Accept Analytics
        </button>
      </div>
    </div>
  );
}
