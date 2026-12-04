'use client';

import { useEffect } from 'react';
import { SignUp, useAuth, useUser } from '@clerk/nextjs';
import { trackEvent } from '@/lib/analytics';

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
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#0A0C10] px-4 py-12">
      <div className="mb-6 text-center">
        <span className="font-mono text-xs uppercase tracking-widest text-[#64748B]">
          Revolus 2.0 · Autonomous SEO OS
        </span>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-white">
          Create your agency or site workspace
        </h1>
      </div>
      <SignUp
        routing="path"
        path="/sign-up"
        signInUrl="/sign-in"
        fallbackRedirectUrl="/onboarding"
        signInFallbackRedirectUrl="/studios"
      />
    </main>
  );
}
