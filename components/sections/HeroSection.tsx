import { Reveal } from "@/components/motion/Reveal";
import { GmailButton } from "@/components/ui/GmailButton";
import { PillButton } from "@/components/ui/PillButton";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { PROFILE } from "@/content/profile";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Image from "next/image";

const REEL_ITEMS = [
  { src: "/projects/getarole.png", label: "getArole.in" },
  { src: "/projects/mithra.png", label: "Mithra Life OS" },
  { src: "/projects/orion-banner.jpg", label: "Orion Movers" },
  { src: "/projects/drdo-drdl.jpg", label: "DRDO DAMS" },
  { src: "/projects/vitap.png", label: "VitAp-UniOs" }
];

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex flex-col overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-primary)] pt-5 pb-10 sm:pt-7 sm:pb-16 lg:pb-20"
    >
      {/* Subtle horizontal product reel: top on desktop, below primary CTA & portrait on mobile so Name/Role/CTA land above the fold */}
      <div
        className="pointer-events-none relative order-2 mx-auto mt-6 w-full overflow-hidden opacity-90 lg:order-1 lg:mt-0 lg:mb-5 lg:opacity-85"
        aria-hidden="true"
      >
        <div className="hero-reel-track gap-3 px-3 sm:gap-5 sm:px-4">
          {[...REEL_ITEMS, ...REEL_ITEMS].map((item, idx) => (
            <div
              key={`${item.label}-${idx}`}
              className="relative h-20 w-36 shrink-0 overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-elevated)] shadow-xs sm:h-28 sm:w-52 lg:h-32 lg:w-60"
            >
              <Image
                src={item.src}
                alt=""
                fill
                loading="eager"
                unoptimized={item.src.endsWith(".svg")}
                sizes="(max-width: 640px) 144px, 240px"
                className="object-cover object-top"
              />
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[var(--bg-primary)] to-transparent sm:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[var(--bg-primary)] to-transparent sm:w-24" />
      </div>

      <div className="relative order-1 mx-auto w-full max-w-[1360px] px-4 sm:px-8 lg:order-2">
        <div className="relative grid grid-cols-1 items-end gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial identity, tagline & CTAs — rendered first on mobile so Name, Role & CTA appear immediately */}
          <div className="relative z-20 order-1 lg:col-span-7 lg:pb-4">
            <Reveal immediate delay={0.04}>
              <SectionEyebrow
                label={PROFILE.hero.designation}
                size="lg"
                className="mb-3 sm:mb-5"
              />
            </Reveal>

            <Reveal immediate delay={0.1}>
              <h1 className="font-serif-display text-[clamp(2.55rem,6.3vw,5.4rem)] font-normal leading-[0.94] tracking-[-0.035em] text-[var(--ink-primary)]">
                {PROFILE.name}
              </h1>
              <p className="font-serif-display mt-2.5 max-w-2xl text-[clamp(1.3rem,2.6vw,2.15rem)] leading-[1.15] tracking-[-0.02em] text-[var(--ink-secondary)] sm:mt-3.5">
                {PROFILE.hero.tagline}
              </p>
            </Reveal>

            <Reveal immediate delay={0.18}>
              <p className="mt-3.5 max-w-xl text-[14px] leading-relaxed text-[var(--ink-primary)] sm:mt-5 sm:text-[17px]">
                {PROFILE.hero.description}
              </p>

              {/* Restrained professional indicators */}
              <ul
                aria-label="Experience and product highlights"
                className="mt-3.5 flex flex-col gap-1.5 border-l border-[var(--border-hairline-strong)] pl-3.5 text-[12px] font-medium text-[var(--ink-primary)] sm:mt-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-2 sm:pl-4 sm:text-[13px]"
              >
                {PROFILE.hero.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-center gap-2">
                    <span
                      className="status-dot-pulse h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-lime)] ring-1 ring-black/40"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal immediate delay={0.26}>
              <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-7 sm:gap-3">
                <PillButton
                  href={PROFILE.hero.primaryCta.href}
                  label={PROFILE.hero.primaryCta.label}
                  variant="dark"
                />
                <PillButton
                  href={PROFILE.hero.secondaryCta.href}
                  label={PROFILE.hero.secondaryCta.label}
                  variant="outline"
                />
                <a
                  href={PROFILE.hero.tertiaryCta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-[13px] font-medium text-[var(--ink-primary)] underline decoration-[var(--border-hairline-strong)] underline-offset-4 transition-colors hover:decoration-[var(--ink-primary)]"
                >
                  <span>{PROFILE.hero.tertiaryCta.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] font-medium text-[var(--ink-secondary)] sm:mt-7 sm:gap-x-7 sm:text-base">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-1 transition-colors hover:text-[var(--ink-primary)]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-1 transition-colors hover:text-[var(--ink-primary)]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-1 transition-colors hover:text-[var(--ink-primary)]"
                >
                  <span>Instagram</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <GmailButton label="Gmail" className="py-1" />
              </div>
            </Reveal>
          </div>

          {/* Right studio portrait + clean editorial nameplate */}
          <div className="relative z-10 order-2 flex flex-col items-center lg:col-span-5 lg:-mt-20">
            <Reveal
              immediate
              delay={0.08}
              y={22}
              className="relative w-full max-w-[168px] sm:max-w-[280px] lg:max-w-[430px]"
            >
              <div className="relative aspect-[834/1024] w-full">
                <Image
                  src={PROFILE.portraitCutout}
                  alt="Portrait of Hemasai Vattikuti — Software Engineer, Applied AI, Product Builder"
                  fill
                  priority
                  sizes="(max-width: 640px) 168px, (max-width: 1024px) 280px, 430px"
                  className="portrait-fade-mask object-contain object-bottom"
                />
              </div>

              <div className="mt-2 hidden border-t border-[var(--border-hairline)] pt-3.5 lg:block">
                <div className="font-serif-display text-2xl leading-tight text-[var(--ink-primary)]">
                  {PROFILE.name}
                </div>
                <div className="font-mono-label mt-1.5 text-xs font-medium uppercase tracking-[0.11em] text-[var(--ink-secondary)] xl:text-[13px]">
                  {PROFILE.hero.designation}
                </div>
              </div>
            </Reveal>
          </div>
        </div>

      </div>

      {/* Bottom status & scroll indicator */}
      <div className="order-3 mx-auto mt-6 flex w-full max-w-[1360px] items-center justify-between border-t border-[var(--border-hairline)] px-4 pt-3.5 text-[11px] text-[var(--ink-secondary)] sm:px-8 lg:mt-8">
        <span className="font-mono-label uppercase tracking-[0.14em]">
          SELECTED WORK · SYSTEMS &amp; APPLIED AI
        </span>
        <a
          href="#journey"
          className="font-mono-label inline-flex shrink-0 items-center gap-1.5 uppercase tracking-[0.14em] text-[var(--ink-primary)] hover:opacity-70"
        >
          <span>Scroll</span>
          <ArrowDown className="scroll-arrow-float h-3 w-3" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
