'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSignIn } from '@clerk/nextjs';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Mail,
  RefreshCw,
} from 'lucide-react';
import { AuthSplitLayout } from '@/components/auth/AuthSplitLayout';
import { trackEvent } from '@/lib/analytics';

export function PasswordResetFlow({ initialTitle }: { initialTitle: string }) {
  const router = useRouter();
  const { signIn, fetchStatus } = useSignIn();
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [codeSent, setCodeSent] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const t = setTimeout(() => setResendCooldown((prev) => prev - 1), 1000);
    return () => clearTimeout(t);
  }, [resendCooldown]);

  const sendCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!signIn) return;
    setError('');
    setInfo('');
    setLoading(true);
    try {
      const { error: createErr } = await signIn.create({ identifier: email.trim() });
      if (createErr) {
        setError(createErr.longMessage || createErr.message || 'Could not locate account.');
        return;
      }
      const { error: sendErr } = await signIn.resetPasswordEmailCode.sendCode();
      if (sendErr) {
        setError(sendErr.longMessage || sendErr.message || 'Could not send reset code.');
        return;
      }
      trackEvent('auth_forgot_password_clicked', { email: email.trim() });
      setCodeSent(true);
      setResendCooldown(30);
      setInfo(`Verification code sent to ${email.trim()}.`);
    } catch (err: any) {
      setError(err?.message || 'Could not send reset code.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendCode = async () => {
    if (!signIn || resendCooldown > 0) return;
    setError('');
    setInfo('');
    setLoading(true);
    try {
      const { error: sendErr } = await signIn.resetPasswordEmailCode.sendCode();
      if (sendErr) {
        setError(sendErr.longMessage || sendErr.message || 'Could not resend reset code.');
        return;
      }
      setResendCooldown(30);
      setInfo('Fresh 6-digit verification code sent.');
    } catch (err: any) {
      setError(err?.message || 'Could not resend reset code.');
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!signIn) return;
    setError('');
    setInfo('');
    setLoading(true);
    try {
      const { error: verifyErr } = await signIn.resetPasswordEmailCode.verifyCode({
        code: code.trim(),
      });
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
  const meetsLength = password.length >= 8;

  return (
    <AuthSplitLayout
      badge="ACCOUNT RECOVERY · CLERK SECURITY"
      headline="Recover access to your Studio securely."
      description="We verify account ownership using a time-limited 6-digit email code before updating your credentials and restoring your session."
      railContent={
        <div className="rounded-xl border border-[#1E2638] bg-[#0B0F17]/90 p-4 space-y-3">
          <div className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
            RECOVERY PROTOCOL
          </div>
          <div className="space-y-2 text-xs text-[#CBD5E1]">
            <div className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-[#A78BFA]" />
              <span>6-digit single-use verification via email</span>
            </div>
            <div className="flex items-center gap-2.5">
              <KeyRound className="h-4 w-4 shrink-0 text-[#22D3EE]" />
              <span>Supports email address or username lookup</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Lock className="h-4 w-4 shrink-0 text-emerald-400" />
              <span>Instant session restore directly to /studios</span>
            </div>
          </div>
        </div>
      }
    >
      {/* Header + Animated 2-Step Progress */}
      <div>
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#A78BFA]">
            Security Verification
          </span>
          <span className="font-mono text-[11px] text-[#64748B]">
            Step {codeSent ? '2' : '1'} of 2
          </span>
        </div>

        <h2 className="mt-1 text-xl font-semibold text-white">{initialTitle}</h2>
        <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
          {codeSent
            ? `Enter the 6-digit code sent to ${email} and choose a new password.`
            : 'Enter your account email or username and we will send a 6-digit reset code.'}
        </p>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <div
            className={`rounded-lg border px-3 py-1.5 font-mono text-[10px] transition ${
              !codeSent
                ? 'border-[#8B5CF6]/70 bg-[#131829] text-[#C4B5FD]'
                : 'border-emerald-500/35 bg-emerald-500/10 text-emerald-400'
            }`}
          >
            01 · Locate Account
          </div>
          <div
            className={`rounded-lg border px-3 py-1.5 font-mono text-[10px] transition ${
              codeSent
                ? 'border-[#8B5CF6]/70 bg-[#131829] text-[#C4B5FD]'
                : 'border-[#192030] bg-[#080B12] text-[#64748B]'
            }`}
          >
            02 · Verify &amp; Update
          </div>
        </div>
      </div>

      {error && (
        <div className="mt-4 flex items-start gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-300">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
          <span>{error}</span>
        </div>
      )}

      {info && !error && (
        <div className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-300">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
          <span>{info}</span>
        </div>
      )}

      <AnimatePresence mode="wait">
        {!codeSent ? (
          <motion.form
            key="step-1"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 8 }}
            transition={{ duration: 0.2 }}
            onSubmit={sendCode}
            className="mt-5 space-y-4"
          >
            <div>
              <label className="block text-xs font-medium text-[#CBD5E1]">
                Email or Username
              </label>
              <div className="relative mt-1.5">
                <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                <input
                  type="text"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@agency.com or username"
                  className="w-full rounded-xl border border-[#1E2638] bg-[#070A10] py-2.5 pr-3.5 pl-10 text-sm text-white outline-none transition focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#8B5CF6]/20"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isBusy}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_8px_24px_-6px_rgba(139,92,246,0.65)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isBusy ? 'Sending Code...' : 'Send 6-Digit Reset Code'}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </motion.form>
        ) : (
          <motion.form
            key="step-2"
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.2 }}
            onSubmit={resetPassword}
            className="mt-5 space-y-4"
          >
            {/* Active Identifier Pill */}
            <div className="flex items-center justify-between rounded-xl border border-[#1E2638] bg-[#080B12] px-3.5 py-2 text-xs">
              <span className="truncate font-mono text-[#CBD5E1]">{email}</span>
              <button
                type="button"
                onClick={() => {
                  setCodeSent(false);
                  setCode('');
                  setError('');
                  setInfo('');
                }}
                className="ml-3 shrink-0 font-semibold text-[#A78BFA] hover:text-white"
              >
                Change
              </button>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="block text-xs font-medium text-[#CBD5E1]">6-Digit Code</label>
                <button
                  type="button"
                  onClick={handleResendCode}
                  disabled={resendCooldown > 0 || isBusy}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[#A78BFA] hover:text-white disabled:text-[#64748B]"
                >
                  <RefreshCw className="h-3 w-3" />
                  {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Resend code'}
                </button>
              </div>
              <input
                type="text"
                required
                inputMode="numeric"
                maxLength={8}
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="123456"
                className="mt-1.5 w-full rounded-xl border border-[#1E2638] bg-[#070A10] px-3.5 py-2.5 font-mono text-sm tracking-widest text-white outline-none transition focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#8B5CF6]/20"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#CBD5E1]">New Password</label>
              <div className="relative mt-1.5">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 8 characters"
                  className="w-full rounded-xl border border-[#1E2638] bg-[#070A10] py-2.5 pr-10 pl-3.5 text-sm text-white outline-none transition focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#8B5CF6]/20"
                />
                <button
                  type="button"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-[#64748B] hover:text-white"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              <div
                className={`mt-1.5 flex items-center gap-1.5 font-mono text-[11px] ${
                  meetsLength ? 'text-emerald-400' : 'text-[#64748B]'
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Minimum 8 characters required
              </div>
            </div>

            <button
              type="submit"
              disabled={isBusy}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_8px_24px_-6px_rgba(139,92,246,0.65)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isBusy ? 'Updating Password...' : 'Reset Password & Enter Studio'}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </motion.form>
        )}
      </AnimatePresence>

      <div className="mt-5 border-t border-[#192030] pt-4 text-center text-xs text-[#94A3B8]">
        Remembered it?{' '}
        <Link href="/sign-in" className="font-semibold text-[#C4B5FD] hover:text-white">
          ← Back to Sign In
        </Link>
      </div>
    </AuthSplitLayout>
  );
}
