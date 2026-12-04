'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSignIn } from '@clerk/nextjs';
import { trackEvent } from '@/lib/analytics';

export function PasswordResetFlow({ initialTitle }: { initialTitle: string }) {
  const router = useRouter();
  const { signIn, fetchStatus } = useSignIn();
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [codeSent, setCodeSent] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const sendCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!signIn) return;
    setError('');
    setLoading(true);
    try {
      const { error: createErr } = await signIn.create({ identifier: email });
      if (createErr) {
        setError(createErr.longMessage || createErr.message || 'Could not locate account.');
        return;
      }
      const { error: sendErr } = await signIn.resetPasswordEmailCode.sendCode();
      if (sendErr) {
        setError(sendErr.longMessage || sendErr.message || 'Could not send reset code.');
        return;
      }
      trackEvent('auth_forgot_password_clicked', { email });
      setCodeSent(true);
    } catch (err: any) {
      setError(err?.message || 'Could not send reset code.');
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!signIn) return;
    setError('');
    setLoading(true);
    try {
      const { error: verifyErr } = await signIn.resetPasswordEmailCode.verifyCode({ code });
      if (verifyErr) {
        setError(verifyErr.longMessage || verifyErr.message || 'Invalid verification code.');
        return;
      }
      const { error: passErr } = await signIn.resetPasswordEmailCode.submitPassword({ password });
      if (passErr) {
        setError(passErr.longMessage || passErr.message || 'Could not update password.');
        return;
      }
      await signIn.finalize({
        navigate: () => {
          router.push('/studios');
        },
      });
    } catch (err: any) {
      setError(err?.message || 'Could not reset password.');
    } finally {
      setLoading(false);
    }
  };

  const isBusy = loading || fetchStatus === 'fetching';

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0A0C10] px-4">
      <div className="w-full max-w-md rounded-lg border border-[#1E2430] bg-[#101319] p-6">
        <div className="font-mono text-[11px] uppercase tracking-widest text-[#64748B]">
          Revolus 2.0 Security
        </div>
        <h1 className="mt-1.5 text-xl font-semibold text-white">{initialTitle}</h1>
        <p className="mt-1 text-xs text-[#94A3B8]">
          {codeSent
            ? `Enter the 6-digit code sent to ${email} and choose a new password.`
            : 'Enter your account email and we will send a verification code.'}
        </p>

        {error && (
          <div className="mt-4 rounded border border-[#F43F5E]/40 bg-[#F43F5E]/10 px-3 py-2 text-xs text-[#FB7185]">
            {error}
          </div>
        )}

        {!codeSent ? (
          <form onSubmit={sendCode} className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#CBD5E1]">Email or Username</label>
              <input
                type="text"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@agency.com or username"
                className="mt-1.5 w-full rounded-md border border-[#1E2430] bg-[#0A0C10] px-3 py-2 text-sm text-white outline-none focus:border-[#5E6AD2]"
              />
            </div>
            <button
              type="submit"
              disabled={isBusy}
              className="w-full rounded-md bg-white px-4 py-2 text-sm font-semibold text-[#0A0C10] hover:bg-slate-200 disabled:opacity-60"
            >
              {isBusy ? 'Sending Code...' : 'Send Reset Code'}
            </button>
          </form>
        ) : (
          <form onSubmit={resetPassword} className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#CBD5E1]">6-Digit Code</label>
              <input
                type="text"
                required
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="123456"
                className="mt-1.5 w-full rounded-md border border-[#1E2430] bg-[#0A0C10] px-3 py-2 font-mono text-sm text-white outline-none focus:border-[#5E6AD2]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#CBD5E1]">New Password</label>
              <input
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 8 characters"
                className="mt-1.5 w-full rounded-md border border-[#1E2430] bg-[#0A0C10] px-3 py-2 text-sm text-white outline-none focus:border-[#5E6AD2]"
              />
            </div>
            <button
              type="submit"
              disabled={isBusy}
              className="w-full rounded-md bg-white px-4 py-2 text-sm font-semibold text-[#0A0C10] hover:bg-slate-200 disabled:opacity-60"
            >
              {isBusy ? 'Updating Password...' : 'Reset Password & Sign In'}
            </button>
          </form>
        )}

        <div className="mt-5 text-center text-xs text-[#64748B]">
          <Link href="/sign-in" className="text-[#CBD5E1] hover:text-white">
            ← Back to Sign In
          </Link>
        </div>
      </div>
    </main>
  );
}
