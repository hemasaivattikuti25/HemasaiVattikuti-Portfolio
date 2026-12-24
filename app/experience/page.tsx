import { ContactFooter } from "@/components/sections/ContactFooter";
import { JourneySection } from "@/components/sections/JourneySection";
import { Navbar } from "@/components/sections/Navbar";
import { PillButton } from "@/components/ui/PillButton";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { PROFILE } from "@/content/profile";
import { buildExperienceJsonLd } from "@/lib/seo";
import { ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

const url = `${PROFILE.portfolioUrls.primary}/experience`;

export const metadata: Metadata = {
  title: "Experience & Engineering Journey",
  description:
    "Engineering progression of Hemasai Vattikuti — Tech Apprentice at Target Corporation India, creator of getArole.in and Mithra Life OS, former Sole Full-Stack Developer for Orion Movers NZ, and former DRDL, DRDO Project Intern.",
  alternates: { canonical: url },
  openGraph: {
    title: `Experience & Engineering Journey | ${PROFILE.name}`,
    description:
      "Career timeline featuring current Tech Apprentice role at Target Corporation India, AI products (getArole.in, Mithra Life OS), Orion Movers NZ and DRDO backend systems internship.",
    url,
    siteName: PROFILE.name,
    type: "website",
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

export default function ExperiencePage() {
  const jsonLd = buildExperienceJsonLd();

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--ink-primary)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      <main id="main-content">
        <div className="mx-auto max-w-[1360px] px-4 pb-10 pt-10 sm:px-8 sm:pt-14">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2.5 text-sm font-medium text-[var(--ink-secondary)] sm:text-base"
          >
            <Link href="/" className="hover:text-[var(--ink-primary)]">
              Home
            </Link>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
            <span className="font-medium text-[var(--ink-primary)]">
              Experience
            </span>
          </nav>

          <header className="border-b border-[var(--border-hairline)] pb-10">
            <SectionEyebrow label="CAREER TIMELINE & ROLES" />
            <h1 className="font-serif-display mt-5 text-[clamp(2.6rem,6vw,4.75rem)] font-normal leading-[0.96] tracking-[-0.03em]">
              Engineering experience &amp; trajectory.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
              Reverse-chronological record across my current Tech Apprentice role at Target Corporation India, independent AI products, commercial full-stack delivery and backend systems internships.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <PillButton
                href="/work/drdo-dams"
                label="Inspect DRDO DAMS case study"
                variant="dark"
              />
              <PillButton
                href={PROFILE.resumeUrl}
                label="Download latest résumé"
                variant="outline"
                external
              />
            </div>
          </header>
        </div>

        <JourneySection detailed />
      </main>

      <ContactFooter />
    </div>
  );
}
