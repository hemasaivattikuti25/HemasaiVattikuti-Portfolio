import { Reveal } from "@/components/motion/Reveal";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { PROFILE } from "@/content/profile";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function AboutSection({ compact = false }: { compact?: boolean }) {
  const { about } = PROFILE;
  const visibleParagraphs = compact ? about.paragraphs.slice(0, 2) : about.paragraphs;

  return (
    <section
      id="about"
      className={`relative overflow-hidden bg-[var(--bg-dark)] text-[var(--ink-light)] ${
        compact ? "py-14 sm:py-20" : "py-20 sm:py-28 lg:py-36"
      }`}
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        <div
          className={`grid grid-cols-1 items-center lg:grid-cols-12 ${
            compact ? "gap-8 lg:gap-12" : "gap-12 lg:gap-16"
          }`}
        >
          {/* Left authentic secondary photograph with restrained editorial treatment */}
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-[320px] overflow-hidden border border-[var(--border-dark)] bg-[var(--bg-dark-elevated)] lg:max-w-none">
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src={PROFILE.secondaryPhoto}
                  alt="Hemasai Vattikuti — Software Engineer"
                  fill
                  sizes="(max-width: 1024px) 320px, 40vw"
                  className="object-cover object-top grayscale contrast-105"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent opacity-60"
                  aria-hidden="true"
                />
              </div>
              <div className="flex items-center justify-between border-t border-[var(--border-dark)] px-5 py-3.5">
                <span className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--ink-light-muted)]">
                  {PROFILE.name}
                </span>
                <span className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--accent-lime)]">
                  APPLIED AI · PRODUCT BUILDER
                </span>
              </div>
            </div>
          </Reveal>

          {/* Right grounded first-person story */}
          <Reveal delay={0.1} className="space-y-6 lg:col-span-7">
            <div>
              <SectionEyebrow label={about.eyebrow} tone="dark" />
              <h2 className="font-serif-display mt-4 text-[clamp(2.15rem,4.6vw,3.9rem)] font-normal leading-[0.98] tracking-[-0.03em] text-[var(--ink-light)]">
                {about.heading}
              </h2>
            </div>

            <div className="space-y-4 text-[15px] leading-relaxed text-[var(--ink-light)]/90 sm:text-[17px]">
              {visibleParagraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-5 border-t border-[var(--border-dark)] pt-6 sm:grid-cols-3">
              <div>
                <div className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--accent-lime)]">
                  CURRENT ROLE
                </div>
                <div className="mt-1.5 text-sm font-medium text-[var(--ink-light)]">
                  {PROFILE.statusLabel}
                </div>
                <div className="text-xs text-[var(--ink-light-muted)]">
                  {PROFILE.currentRole.organization}
                </div>
              </div>
              <div>
                <div className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--ink-light-muted)]">
                  EDUCATION
                </div>
                <div className="mt-1.5 text-sm font-medium text-[var(--ink-light)]">
                  {PROFILE.education.degree}
                </div>
                <div className="text-xs text-[var(--ink-light-muted)]">
                  VIT-AP · {PROFILE.education.duration}
                </div>
              </div>
              <div>
                <div className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--ink-light-muted)]">
                  BACKGROUND
                </div>
                <div className="mt-1.5 text-sm font-medium text-[var(--ink-light)]">
                  DRDL, DRDO · Orion Movers
                </div>
                <div className="text-xs text-[var(--ink-light-muted)]">
                  getArole.in &amp; Mithra Life OS
                </div>
              </div>
            </div>

            {compact && (
              <div className="flex flex-wrap items-center gap-6 border-t border-[var(--border-dark)] pt-5 text-sm font-medium">
                <Link
                  href="/about#philosophy"
                  className="inline-flex items-center gap-1.5 text-[var(--accent-lime)] hover:underline"
                >
                  <span>Full bio, philosophy &amp; education</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/journal"
                  className="inline-flex items-center gap-1.5 text-[var(--ink-light)]/90 hover:text-[var(--ink-light)] hover:underline"
                >
                  <span>Engineering journal</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
