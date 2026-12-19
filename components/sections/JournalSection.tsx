import { Reveal } from "@/components/motion/Reveal";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { JOURNAL_NOTES } from "@/content/sections";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function JournalSection() {
  if (!JOURNAL_NOTES.length) return null;

  return (
    <section
      id="journal"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-6 border-b border-[var(--border-hairline)] pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionEyebrow label="ENGINEERING JOURNAL" />
            <h2 className="font-serif-display mt-3 text-[clamp(2rem,4vw,3.35rem)] font-normal leading-[1] tracking-[-0.03em] text-[var(--ink-primary)]">
              Notes from building real systems.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[var(--ink-secondary)] lg:col-span-5 lg:max-w-md lg:justify-self-end">
            Architectural trade-offs and code-review lessons observed while shipping getArole.in, Mithra Life OS, Orion Movers and DRDO DAMS.{" "}
            <Link
              href="/journal"
              className="font-medium text-[var(--ink-primary)] underline underline-offset-4 hover:opacity-75"
            >
              Read journal archive →
            </Link>
          </p>
        </div>

        <div className="grid grid-cols-1 border-l border-[var(--border-hairline)] md:grid-cols-3">
          {JOURNAL_NOTES.map((note, idx) => (
            <Reveal
              key={note.id}
              delay={idx * 0.05}
              className="flex flex-col justify-between border-r border-b border-[var(--border-hairline)] bg-[var(--bg-primary)] p-7"
            >
              <div>
                <div className="font-mono-label flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                  <span>{note.topic}</span>
                  <span>0{idx + 1}</span>
                </div>
                <div className="font-mono-label mt-1.5 text-[10px] text-[var(--ink-secondary)]">
                  {note.date}
                </div>

                <h3 className="font-serif-display mt-4 text-2xl leading-snug tracking-[-0.02em] text-[var(--ink-primary)]">
                  {note.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {note.summary}
                </p>
              </div>

              <div className="mt-6 space-y-3 border-t border-[var(--border-hairline)] pt-4">
                <p className="text-xs font-medium text-[var(--ink-primary)]">
                  Takeaway: {note.takeaway}
                </p>
                {note.caseStudySlug && (
                  <Link
                    href={`/work/${note.caseStudySlug}`}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-primary)] hover:underline"
                  >
                    <span>Read related case study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
