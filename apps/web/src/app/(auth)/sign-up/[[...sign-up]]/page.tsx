'use client';

import { useEffect } from 'react';
import { SignUp, useAuth, useUser } from '@clerk/nextjs';
import { CheckCircle2 } from 'lucide-react';
import { AuthSplitLayout } from '@/components/auth/AuthSplitLayout';
import { trackEvent } from '@/lib/analytics';

const ONBOARDING_STEPS = [
  {
    step: '01',
    title: 'Create Account',
    detail: 'Google OAuth or email + password',
    active: true,
  },
  {
    step: '02',
    title: 'Name Organization',
    detail: 'Provision isolated multi-tenant workspace',
    active: false,
  },
  {
    step: '03',
    title: 'Launch Studio 1',
    detail: 'Run market radar & competitor keyword gaps',
    active: false,
  },
];

export default function SignUpPage() {
  const { isSignedIn } = useAuth();
  const { user } = useUser();

  useEffect(() => {
    if (isSignedIn && user) {
      trackEvent('auth_sign_up_completed', {
        email: user.primaryEmailAddress?.emailAddress,
        plan: 'starter',
      });
    }
  }, [isSignedIn, user]);

  return (
    <AuthSplitLayout
      badge="60-SECOND SETUP · NO CREDIT CARD"
      headline="Launch your first autonomous SEO workspace."
      description="Stop exporting static audit PDFs. Provision an isolated workspace for your brand or agency clients and run Studio 1 Market Intelligence immediately."
      railContent={
        <div className="space-y-3">
          <div className="rounded-xl border border-[#1E2638] bg-[#0B0F17]/90 p-4 space-y-2.5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
              ONBOARDING SEQUENCE
            </div>
            {ONBOARDING_STEPS.map((item) => (
              <div
                key={item.step}
                className={`flex items-start gap-3 rounded-lg border px-3 py-2 ${
                  item.active
                    ? 'border-[#8B5CF6]/55 bg-[#131829]'
                    : 'border-[#171E2D] bg-[#070A10]'
                }`}
              >
                <span
                  className={`mt-0.5 rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
                    item.active
                      ? 'bg-[#8B5CF6] text-white'
                      : 'bg-[#151B29] text-[#64748B]'
                  }`}
                >
                  {item.step}
                </span>
                <div>
                  <div className="text-xs font-semibold text-white">{item.title}</div>
                  <div className="text-[11px] text-[#94A3B8]">{item.detail}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[#CBD5E1]">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              463-metric diagnostic engine
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              1-click rollback protection
            </span>
          </div>
        </div>
      }
    >
      <div className="mb-5">
        <div className="font-mono text-[11px] uppercase tracking-wider text-[#A78BFA]">
          Create Workspace Account
        </div>
        <h2 className="mt-1 text-lg font-semibold text-white">Get started in under 60 seconds</h2>
      </div>

      <SignUp
        routing="path"
        path="/sign-up"
        signInUrl="/sign-in"
        fallbackRedirectUrl="/onboarding"
        signInFallbackRedirectUrl="/studios"
      />
    </AuthSplitLayout>
  );
}
