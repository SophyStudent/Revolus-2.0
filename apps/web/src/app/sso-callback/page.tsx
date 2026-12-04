'use client';

import { AuthenticateWithRedirectCallback } from '@clerk/nextjs';

export default function SsoCallbackPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#0A0C10] text-white">
      <div className="mb-3 font-mono text-xs text-[#94A3B8]">Completing sign-in...</div>
      <AuthenticateWithRedirectCallback
        signInFallbackRedirectUrl="/studios"
        signUpFallbackRedirectUrl="/onboarding"
      />
    </main>
  );
}
