import { AboutSection } from "@/components/sections/AboutSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { ContactFooter } from "@/components/sections/ContactFooter";
import { CredentialsSection } from "@/components/sections/CredentialsSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { Navbar } from "@/components/sections/Navbar";
import { PhilosophySection } from "@/components/sections/PhilosophySection";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { PROFILE } from "@/content/profile";
import { buildAboutJsonLd } from "@/lib/seo";
import { ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

const url = `${PROFILE.portfolioUrls.primary}/about`;

export const metadata: Metadata = {
  title: "About",
  description:
    "About Hemasai Vattikuti — Software Engineer focused on backend engineering, distributed systems and applied AI. Tech Apprentice @ Target, former DRDO intern, VIT-AP CSE.",
  alternates: { canonical: url },
  openGraph: {
    title: `About ${PROFILE.name} | ${PROFILE.positioning}`,
    description:
      "Background, engineering principles, technical capabilities and verified credentials of Hemasai Vattikuti.",
    url,
    siteName: PROFILE.name,
    type: "profile",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${PROFILE.name} — ${PROFILE.positioning}`
      }
    ]
  }
};

export default function AboutPage() {
  const jsonLd = buildAboutJsonLd();

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--ink-primary)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      <main id="main-content">
        <div className="mx-auto max-w-[1360px] px-4 pb-8 pt-10 sm:px-8 sm:pt-14">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2.5 text-sm font-medium text-[var(--ink-secondary)] sm:text-base"
          >
            <Link href="/" className="hover:text-[var(--ink-primary)]">
              Home
            </Link>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
            <span className="font-medium text-[var(--ink-primary)]">About</span>
          </nav>

          <header className="pb-4">
            <SectionEyebrow label="CANONICAL PROFILE" />
            <h1 className="font-serif-display mt-5 text-[clamp(2.6rem,6vw,4.75rem)] font-normal leading-[0.96] tracking-[-0.03em]">
              {PROFILE.name} — Software Engineer &amp; Builder.
            </h1>
          </header>
        </div>

        <AboutSection />
        <PhilosophySection />
        <CapabilitiesSection />
        <CredentialsSection />
        <EducationSection />
      </main>

      <ContactFooter />
    </div>
  );
}
