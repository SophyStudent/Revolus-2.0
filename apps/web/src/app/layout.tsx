import type { Metadata } from "next";
import localFont from "next/font/local";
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
  title: "Revolus - Site Health Intelligence Engine",
  description: "Advanced SEO SaaS for agencies and businesses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${headlineFont.variable} dark`}
      suppressHydrationWarning
    >
      <body className="bg-background text-on-surface noise-bg" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
