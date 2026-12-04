'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, ShieldCheck } from 'lucide-react';

interface AuthSplitLayoutProps {
  badge: string;
  headline: string;
  description: string;
  railContent: React.ReactNode;
  children: React.ReactNode;
}

export function AuthSplitLayout({
  badge,
  headline,
  description,
  railContent,
  children,
}: AuthSplitLayoutProps) {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#06080D] text-[#F8FAFC]">
      {/* Matching Obsidian Telemetry Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/3 h-[520px] w-[760px] -translate-x-1/2 rounded-full bg-[#7C3AED]/15 blur-[130px]" />
        <div className="absolute right-0 bottom-0 h-[380px] w-[480px] rounded-full bg-[#06B6D4]/8 blur-[120px]" />
        <div className="telemetry-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_80%)]" />
      </div>

      {/* Top Navigation Bar */}
      <header className="relative z-10 border-b border-[#171E2E]/80 bg-[#06080D]/75 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <img
              src="/brand/revolus-ribbon-r.png"
              alt="Revolus"
              width={32}
              height={22}
              className="h-6 w-auto object-contain"
            />
            <span className="text-base font-semibold tracking-tight text-white">REVOLUS</span>
            <span className="rounded-md border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#C4B5FD]">
              v2.0
            </span>
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#1E2638] bg-[#0C1018] px-3 py-1.5 text-xs font-medium text-[#CBD5E1] transition hover:border-[#8B5CF6]/60 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to homepage
          </Link>
        </div>
      </header>

      {/* Main Split Stage */}
      <main className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center px-6 py-10 lg:py-14">
        <div className="grid w-full gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Context & Telemetry Rail */}
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#242D42] bg-[#0D121D] px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-[#C4B5FD]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#A78BFA]" />
                {badge}
              </div>

              <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
                {headline}
              </h1>

              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">{description}</p>

              <div className="mt-6">{railContent}</div>
            </div>

            <div className="mt-8 border-t border-[#171E2E] pt-5">
              <div className="flex items-center gap-2 font-mono text-[11px] text-emerald-400">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                Tenant-Isolated Schema · AES-256 Encrypted Tokens · GDPR Ready
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-[11px] text-[#64748B]">
                <Link href="/terms" className="hover:text-white">
                  Terms
                </Link>
                <Link href="/privacy" className="hover:text-white">
                  Privacy
                </Link>
                <Link href="/dpa" className="hover:text-white">
                  DPA
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Right Auth Window Frame */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.05 }}
            className="flex justify-center lg:col-span-7 lg:justify-end"
          >
            <div className="relative w-full max-w-[460px] rounded-2xl border border-[#222A3D] bg-[#0C1018]/95 p-6 shadow-[0_24px_80px_-24px_rgba(139,92,246,0.38)] backdrop-blur-xl sm:p-7">
              {/* Top luminous specular hairline */}
              <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#A78BFA]/70 to-transparent" />
              {children}
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
