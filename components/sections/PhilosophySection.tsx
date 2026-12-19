import { Reveal } from "@/components/motion/Reveal";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { PHILOSOPHY_PRINCIPLES } from "@/content/sections";

export function PhilosophySection() {
  return (
    <section
      id="philosophy"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-primary)] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-6 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionEyebrow label="ENGINEERING PHILOSOPHY" />
            <h2 className="font-serif-display mt-4 text-[clamp(2.25rem,5vw,4.1rem)] font-normal leading-[0.98] tracking-[-0.03em] text-[var(--ink-primary)]">
              Principles that guide how I build.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[var(--ink-secondary)] lg:col-span-5 lg:max-w-md lg:justify-self-end">
            Working heuristics shaped by maintaining live products and high-availability backend infrastructure.
          </p>
        </div>

        <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
          {PHILOSOPHY_PRINCIPLES.map((item, idx) => (
            <Reveal key={item.number} delay={idx * 0.04}>
              <div className="grid grid-cols-1 items-baseline gap-4 py-7 sm:py-9 lg:grid-cols-12 lg:gap-8">
                <span className="font-mono-label text-xs tracking-[0.14em] text-[var(--ink-secondary)] lg:col-span-1">
                  {item.number}
                </span>
                <h3 className="font-serif-display text-2xl tracking-[-0.02em] text-[var(--ink-primary)] sm:text-3xl lg:col-span-5">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[15px] lg:col-span-6">
                  {item.statement}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
