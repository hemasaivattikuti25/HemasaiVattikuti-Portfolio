import { Reveal } from "@/components/motion/Reveal";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { CAPABILITIES } from "@/content/sections";
import {
  BrainCircuit,
  Code2,
  Database,
  LayoutTemplate,
  Server,
  TerminalSquare
} from "lucide-react";

const CATEGORY_ICONS: Record<string, typeof Server> = {
  backend: Server,
  "distributed-db": Database,
  "applied-ai": BrainCircuit,
  "product-frontend": LayoutTemplate,
  "infra-tools": TerminalSquare,
  languages: Code2
};

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-primary)] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-6 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionEyebrow label="ENGINEERING CAPABILITIES" />
            <h2 className="font-serif-display mt-4 text-[clamp(2.25rem,5vw,4.1rem)] font-normal leading-[0.98] tracking-[-0.03em] text-[var(--ink-primary)]">
              Technical depth across the stack.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[var(--ink-secondary)] lg:col-span-5 lg:max-w-md lg:justify-self-end">
            Focused capabilities grounded in production projects and internship systems — organized by engineering discipline rather than arbitrary percentages.
          </p>
        </div>

        <div className="grid grid-cols-1 border-t border-l border-[var(--border-hairline)] md:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((group, idx) => {
            const Icon = CATEGORY_ICONS[group.id] ?? Server;
            return (
              <Reveal
                key={group.id}
                delay={idx * 0.04}
                className="flex flex-col justify-between border-r border-b border-[var(--border-hairline)] bg-[var(--bg-primary)] p-7 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-label text-[11px] tracking-[0.14em] text-[var(--ink-secondary)]">
                      0{idx + 1}
                    </span>
                    <Icon
                      className="h-4 w-4 text-[var(--ink-primary)]"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-serif-display mt-5 text-2xl tracking-[-0.02em] text-[var(--ink-primary)]">
                    {group.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {group.summary}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[var(--border-hairline)] pt-5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="font-mono-label border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[11px] text-[var(--ink-primary)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
