import { ContactFooter } from "@/components/sections/ContactFooter";
import { Navbar } from "@/components/sections/Navbar";
import { GmailButton } from "@/components/ui/GmailButton";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { PROFILE } from "@/content/profile";
import { buildContactJsonLd } from "@/lib/seo";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

const url = `${PROFILE.portfolioUrls.primary}/contact`;

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Hemasai Vattikuti — Software Engineer focused on backend engineering and applied AI. Direct email, GitHub, LinkedIn, Instagram and résumé links.",
  alternates: { canonical: url },
  openGraph: {
    title: `Contact ${PROFILE.name} | ${PROFILE.positioning}`,
    description:
      "Reach Hemasai Vattikuti directly via email, LinkedIn, GitHub or Instagram.",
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

export default function ContactPage() {
  const jsonLd = buildContactJsonLd();

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--ink-primary)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      <main id="main-content" className="mx-auto max-w-[1360px] px-4 pt-10 sm:px-8 sm:pt-14">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex items-center gap-2.5 text-sm font-medium text-[var(--ink-secondary)] sm:text-base"
        >
          <Link href="/" className="hover:text-[var(--ink-primary)]">
            Home
          </Link>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
          <span className="font-medium text-[var(--ink-primary)]">
            Contact
          </span>
        </nav>

        <section className="border-b border-[var(--border-hairline)] pb-12">
          <SectionEyebrow label="DIRECT CHANNELS & AVAILABILITY" />
          <h1 className="font-serif-display mt-5 text-[clamp(2.6rem,6vw,4.75rem)] font-normal leading-[0.96] tracking-[-0.03em]">
            Direct engineering contact.
          </h1>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6">
              <div className="font-mono-label text-xs uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                DIRECT EMAIL
              </div>
              <div className="mt-3">
                <GmailButton
                  label="Gmail"
                  className="text-base font-medium text-[var(--ink-primary)] sm:text-lg"
                />
              </div>
            </div>
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6">
              <div className="font-mono-label text-xs uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                PROFILES
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-5 text-base font-medium sm:text-lg">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:underline"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:underline"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:underline"
                >
                  <span>Instagram</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6">
              <div className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                CURRENT STATUS
              </div>
              <p className="mt-2 text-sm text-[var(--ink-primary)]">
                {PROFILE.statusLabel}
              </p>
            </div>
          </div>
        </section>
      </main>

      <ContactFooter />
    </div>
  );
}
