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

export const metadata: Metadata = {
  title: "Revolus 2.0 — Autonomous SEO & GEO Operating System",
  description: "Enterprise 4-Studio SEO & Generative Engine Optimization Operating System.",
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
          colorPrimary: "#FFFFFF",
          colorBackground: "#101319",
          borderRadius: "6px",
        },
        elements: {
          card: "border border-[#1E2430] bg-[#101319] text-[#F8FAFC] shadow-none",
          headerTitle: "text-white",
          headerSubtitle: "text-[#94A3B8]",
          formFieldLabel: "text-[#CBD5E1]",
          formFieldInput: "bg-[#0A0C10] border-[#1E2430] text-[#F8FAFC]",
          formButtonPrimary: "bg-white text-[#0A0C10] hover:bg-slate-200 font-semibold",
          footerActionLink: "text-white hover:text-slate-300",
        },
      }}
    >
      <html
        lang="en"
        className={`${inter.variable} ${headlineFont.variable} dark`}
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
