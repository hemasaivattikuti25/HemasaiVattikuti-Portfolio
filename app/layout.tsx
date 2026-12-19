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
    "Hemasai Vattikuti — Software Engineer, Applied AI & Product Builder. Engineering intelligence and reliable systems. Tech Apprentice @ Target, former DRDO Project Intern, builder of getArole.in and Mithra Life OS.",
  keywords: [
    "Hemasai Vattikuti",
    "Software Engineer",
    "Backend Engineer",
    "Distributed Systems",
    "Applied AI Engineer",
    "FastAPI",
    "RAG",
    "pgvector",
    "getArole.in",
    "Mithra Life OS",
    "DRDO Intern"
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.portfolioUrls.primary }],
  creator: PROFILE.name,
  alternates: {
    canonical: "/"
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: PROFILE.portfolioUrls.primary,
    title: "Hemasai Vattikuti | Software Engineer · Applied AI · Product Builder",
    description:
      "I build intelligent software, engineer reliable systems, and transform complex ideas into products that solve real-world problems.",
    siteName: "Hemasai Vattikuti",
    images: [
      {
        url: PROFILE.secondaryPhoto,
        width: 800,
        height: 800,
        alt: "Hemasai Vattikuti — Software Engineer"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Hemasai Vattikuti | Software Engineer · Applied AI · Product Builder",
    description:
      "I build intelligent software, engineer reliable systems, and transform complex ideas into products that solve real-world problems.",
    images: [PROFILE.secondaryPhoto]
  },
  robots: {
    index: true,
    follow: true
  }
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
