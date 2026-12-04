import type { Metadata } from "next";
import localFont from "next/font/local";
import { ClerkProvider } from "@clerk/nextjs";
import { PostHogAuthBridge } from "@/components/providers/PostHogAuthBridge";
import { CookieConsentBanner } from "@/components/legal/CookieConsentBanner";
import "./globals.css";

const inter = localFont({
  src: [
    { path: "../../public/fonts/inter-400.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/inter-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-body",
  display: "swap",
});

const headlineFont = localFont({
  src: [
    { path: "../../public/fonts/inter-600.woff2", weight: "600", style: "normal" },
    { path: "../../public/fonts/inter-600.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-headline",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: [
    { path: "../../public/fonts/jetbrains-mono-400.woff2", weight: "400", style: "normal" },
  ],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Revolus 2.0 — Autonomous SEO & GEO Operating System",
  description:
    "Diagnose 463+ SEO & AI Search signals, stage AST-validated diffs, deploy fixes in 1 click via GitHub PR or Cloudflare Edge with 1.2s rollback.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      signInUrl="/sign-in"
      signUpUrl="/sign-up"
      signInFallbackRedirectUrl="/studios"
      signUpFallbackRedirectUrl="/onboarding"
      appearance={{
        variables: {
          colorPrimary: "#8B5CF6",
          colorBackground: "#0C1018",
          borderRadius: "10px",
        },
        elements: {
          rootBox: "w-full",
          cardBox: "w-full shadow-none border-0 bg-transparent",
          card: "w-full bg-transparent border-0 shadow-none p-0 gap-5",
          headerTitle: "text-xl font-semibold tracking-tight text-white",
          headerSubtitle: "text-xs text-[#94A3B8]",
          socialButtonsBlockButton:
            "border border-[#26314A] bg-[#111725] text-white hover:bg-[#172035] hover:border-[#8B5CF6]/60 transition rounded-xl py-2.5",
          socialButtonsBlockButtonText: "text-xs font-semibold text-white",
          dividerLine: "bg-[#1E2638]",
          dividerText: "text-[11px] font-mono uppercase text-[#64748B]",
          formFieldLabel: "text-xs font-medium text-[#CBD5E1]",
          formFieldInput:
            "bg-[#070A10] border border-[#1E2638] text-sm text-[#F8FAFC] rounded-xl px-3.5 py-2.5 focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#8B5CF6]/20 transition",
          formButtonPrimary:
            "bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] text-white hover:brightness-110 font-semibold text-xs py-2.5 rounded-xl shadow-[0_8px_24px_-6px_rgba(139,92,246,0.65)] transition",
          otpCodeFieldInput:
            "bg-[#070A10] border border-[#242D42] text-white font-mono rounded-lg focus:border-[#8B5CF6]",
          footer: "bg-transparent border-t border-[#192030] pt-4 mt-2",
          footerActionText: "text-xs text-[#94A3B8]",
          footerActionLink: "text-xs font-semibold text-[#C4B5FD] hover:text-white",
          identityPreview: "bg-[#090D15] border border-[#1E2638] rounded-xl",
          identityPreviewText: "text-xs text-white font-mono",
          identityPreviewEditButton: "text-xs text-[#A78BFA] hover:text-white",
          formResendCodeLink: "text-xs text-[#A78BFA] hover:text-white",
        },
      }}
    >
      <html
        lang="en"
        className={`${inter.variable} ${headlineFont.variable} ${jetbrainsMono.variable} dark`}
        suppressHydrationWarning
      >
        <body className="bg-[#0A0C10] text-[#F8FAFC]" suppressHydrationWarning>
          <PostHogAuthBridge />
          {children}
          <CookieConsentBanner />
        </body>
      </html>
    </ClerkProvider>
  );
}
