'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { SignIn, useAuth } from '@clerk/nextjs';
import { Activity, GitPullRequest, KeyRound, RotateCcw } from 'lucide-react';
import { AuthSplitLayout } from '@/components/auth/AuthSplitLayout';
import { trackEvent } from '@/lib/analytics';

export default function SignInPage() {
  const { isSignedIn, userId } = useAuth();

  useEffect(() => {
    if (isSignedIn && userId) {
      trackEvent('auth_sign_in_completed', { userId });
    }
  }, [isSignedIn, userId]);

  return (
    <AuthSplitLayout
      badge="STUDIO ACCESS · WORKSPACE OS"
      headline="Welcome back to your autonomous SEO cockpit."
      description="Sign in with Google or email/username to access your 4-Studio telemetry, staged AST code diffs, and live GEO citations."
      railContent={
        <div className="rounded-xl border border-[#1E2638] bg-[#0B0F17]/90 p-4 space-y-3">
          <div className="flex items-center justify-between border-b border-[#171E2E] pb-2.5">
            <span className="font-mono text-[11px] text-[#94A3B8]">PLATFORM READINESS</span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-400">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              ONLINE
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 font-mono text-[11px]">
            <div className="rounded-lg border border-[#171E2D] bg-[#070A10] p-2.5">
              <Activity className="mb-1 h-3.5 w-3.5 text-[#A78BFA]" />
              <div className="font-semibold text-white">463</div>
              <div className="text-[10px] text-[#64748B]">Audit Signals</div>
            </div>
            <div className="rounded-lg border border-[#171E2D] bg-[#070A10] p-2.5">
              <GitPullRequest className="mb-1 h-3.5 w-3.5 text-[#22D3EE]" />
              <div className="font-semibold text-white">&lt;15ms</div>
              <div className="text-[10px] text-[#64748B]">Edge Deploy</div>
            </div>
            <div className="rounded-lg border border-[#171E2D] bg-[#070A10] p-2.5">
              <RotateCcw className="mb-1 h-3.5 w-3.5 text-emerald-400" />
              <div className="font-semibold text-white">1.2s</div>
              <div className="text-[10px] text-[#64748B]">Rollback</div>
            </div>
          </div>
        </div>
      }
    >
      <div className="mb-5">
        <div className="font-mono text-[11px] uppercase tracking-wider text-[#A78BFA]">
          Sign In
        </div>
        <h2 className="mt-1 text-lg font-semibold text-white">Enter your Studio workspace</h2>
      </div>

      <SignIn
        routing="path"
        path="/sign-in"
        signUpUrl="/sign-up"
        fallbackRedirectUrl="/studios"
        signUpFallbackRedirectUrl="/onboarding"
      />

      <div className="mt-5 flex items-center justify-between rounded-xl border border-[#192030] bg-[#080B12] px-3.5 py-2.5 text-xs">
        <span className="inline-flex items-center gap-1.5 text-[#94A3B8]">
          <KeyRound className="h-3.5 w-3.5 text-[#A78BFA]" />
          Locked out?
        </span>
        <Link
          href="/forgot-password"
          className="font-semibold text-[#C4B5FD] transition hover:text-white"
        >
          Reset password →
        </Link>
      </div>
    </AuthSplitLayout>
  );
}
