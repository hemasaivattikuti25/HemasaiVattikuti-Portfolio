import { PROFILE } from "@/content/profile";
import { MotionConfig } from "motion/react";
import type { Metadata } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap"
});

const newsreaderSerif = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.portfolioUrls.primary),
  title: {
    default: "Hemasai Vattikuti | Software Engineer · Applied AI · Product Builder",
    template: "%s | Hemasai Vattikuti"
  },
  description:
    "Hemasai Vattikuti — Tech Apprentice @ Target (Target Corporation India). Software Engineer & Applied AI Product Builder behind getArole.in, Mithra Life OS, Orion Movers and DRDL-DRDO DAMS.",
  keywords: [
    "Hemasai Vattikuti",
    "Software Engineer",
    "Backend Engineer",
    "Distributed Systems",
    "Applied AI",
    "Product Builder",
    "Tech Apprentice Target",
    "Target Corporation India",
    "DRDL DRDO Intern",
    "getArole.in",
    "Mithra Life OS",
    "Orion Movers",
    "FastAPI",
    "pgvector",
    "VIT-AP",
    "India"
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.portfolioUrls.primary }],
  creator: PROFILE.name,
  alternates: {
    canonical: PROFILE.portfolioUrls.primary
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: PROFILE.portfolioUrls.primary,
    title: "Hemasai Vattikuti | Software Engineer · Applied AI · Product Builder",
    description:
      "Tech Apprentice @ Target (Target Corporation India). Software engineer and product builder focused on backend systems and applied AI — creator of getArole.in and Mithra Life OS.",
    siteName: "Hemasai Vattikuti"
  },
  twitter: {
    card: "summary_large_image",
    title: "Hemasai Vattikuti | Software Engineer · Applied AI · Product Builder",
    description:
      "Tech Apprentice @ Target (Target Corporation India). Software engineer and product builder focused on backend systems and applied AI — creator of getArole.in and Mithra Life OS."
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },
  other: {
    "geo.region": "IN",
    "geo.placename": "India"
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" }
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }]
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
  process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
    ? {
        verification: {
          ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
            ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
            : {}),
          ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
            ? {
                other: {
                  "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
                }
              }
            : {})
        }
      }
    : {})
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${newsreaderSerif.variable}`}
    >
      <body className="min-h-screen antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-[var(--bg-dark)] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-[var(--ink-light)]"
        >
          Skip to main content
        </a>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
