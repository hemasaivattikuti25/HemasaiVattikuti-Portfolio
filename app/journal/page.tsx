import { ContactFooter } from "@/components/sections/ContactFooter";
import { Navbar } from "@/components/sections/Navbar";
import { PillButton } from "@/components/ui/PillButton";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { EXTENDED_JOURNAL_ARTICLES } from "@/content/evidence";
import { PROFILE } from "@/content/profile";
import { buildJournalJsonLd } from "@/lib/seo";
import { ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

const url = `${PROFILE.portfolioUrls.primary}/journal`;

export const metadata: Metadata = {
  title: "Engineering Journal",
  description:
    "Original engineering notes and architectural trade-offs documented while building getArole.in, Mithra Life OS, Orion Movers and DRDO DAMS.",
  alternates: { canonical: url },
  openGraph: {
    title: `Engineering Journal | ${PROFILE.name}`,
    description:
      "Technical architecture notes on local ONNX embeddings, bounded LLM context injection, and single-authoritative fallback design.",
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

export default function JournalPage() {
  const jsonLd = buildJournalJsonLd(EXTENDED_JOURNAL_ARTICLES);

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--ink-primary)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      <main id="main-content" className="mx-auto max-w-[1100px] px-4 pb-24 pt-10 sm:px-8 sm:pt-14">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex items-center gap-2.5 text-sm font-medium text-[var(--ink-secondary)] sm:text-base"
        >
          <Link href="/" className="hover:text-[var(--ink-primary)]">
            Home
          </Link>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
          <span className="font-medium text-[var(--ink-primary)]">
            Journal
          </span>
        </nav>

        <header className="border-b border-[var(--border-hairline)] pb-12">
          <SectionEyebrow label="ENGINEERING JOURNAL & ARCHITECTURE NOTES" />
          <h1 className="font-serif-display mt-5 text-[clamp(2.6rem,6vw,4.6rem)] font-normal leading-[0.96] tracking-[-0.03em]">
            Notes from real codebases.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
            Concise engineering write-ups grounded directly in inspected behavior and architectural trade-offs across getArole.in, Mithra Life OS, Orion Movers and DRDO DAMS.
          </p>
        </header>

        <div className="divide-y divide-[var(--border-hairline)]">
          {EXTENDED_JOURNAL_ARTICLES.map((article, idx) => (
            <article
              key={article.slug}
              id={article.slug}
              className="py-14 scroll-mt-24"
            >
              <div className="font-mono-label flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                <span>0{idx + 1}</span>
                <span aria-hidden="true">·</span>
                <span>{article.topic}</span>
                <span aria-hidden="true">·</span>
                <span>{article.date}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
              </div>

              <h2 className="font-serif-display mt-4 text-3xl leading-[1.1] tracking-[-0.025em] sm:text-4xl">
                {article.title}
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--ink-secondary)]">
                {article.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6 border-l-2 border-[var(--ink-primary)] bg-[var(--bg-elevated)] p-5">
                <div className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--ink-primary)]">
                  KEY ENGINEERING TAKEAWAYS
                </div>
                <ul className="mt-2.5 space-y-1.5 text-sm text-[var(--ink-primary)]">
                  {article.keyTakeaways.map((point) => (
                    <li key={point}>• {point}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <PillButton
                  href={`/work/${article.relatedProjectSlug}`}
                  label={`Inspect ${article.relatedProjectName} case study`}
                  variant="outline"
                />
              </div>
            </article>
          ))}
        </div>
      </main>

      <ContactFooter />
    </div>
  );
}
