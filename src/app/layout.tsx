import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "PreBuy Copilot — Smarter inventory buys",
  description:
    "Demand forecasting, budget optimization, and supplier risk control in one inventory copilot.",
  applicationName: "PreBuy Copilot",
  keywords: [
    "inventory optimization",
    "demand forecasting",
    "hotel inventory",
    "budget planning",
    "supplier risk",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "PreBuy Copilot",
    description:
      "Buy the right inventory, at the right time, within budget.",
    type: "website",
    locale: "en_IN",
    siteName: "PreBuy Copilot",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "PreBuy Copilot — Smarter inventory buys",
    description:
      "Explore demand forecasts, ranked buys and risk-aware budget scenarios.",
  },
};

export const viewport: Viewport = {
  themeColor: "#10243a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
