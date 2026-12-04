'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { SignIn, useAuth } from '@clerk/nextjs';
import { trackEvent } from '@/lib/analytics';

export default function SignInPage() {
  const { isSignedIn, userId } = useAuth();

  useEffect(() => {
    if (isSignedIn && userId) {
      trackEvent('auth_sign_in_completed', { userId });
    }
  }, [isSignedIn, userId]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#0A0C10] px-4 py-12">
      <div className="mb-6 text-center">
        <span className="font-mono text-xs uppercase tracking-widest text-[#64748B]">
          Revolus 2.0 · Monochrome Telemetry
        </span>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-white">
          Sign in to your Studio
        </h1>
      </div>
      <SignIn
        routing="path"
        path="/sign-in"
        signUpUrl="/sign-up"
        fallbackRedirectUrl="/studios"
        signUpFallbackRedirectUrl="/onboarding"
      />
      <div className="mt-5 text-xs text-[#94A3B8]">
        Forgot your password?{' '}
        <Link href="/forgot-password" className="font-medium text-white underline underline-offset-4">
          Reset it here
        </Link>
      </div>
    </main>
  );
}
