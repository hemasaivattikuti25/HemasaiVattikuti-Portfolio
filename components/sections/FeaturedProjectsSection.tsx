import { Reveal } from "@/components/motion/Reveal";
import { PillButton } from "@/components/ui/PillButton";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import {
  ADDITIONAL_PROJECTS,
  ALL_CASE_STUDIES
} from "@/content/projects";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function FeaturedProjectsSection() {
  return (
    <section
      id="work"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-primary)] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        {/* Section header */}
        <div className="grid grid-cols-1 gap-4 border-b border-[var(--border-hairline)] pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionEyebrow label="SELECTED PRODUCTS & SYSTEMS" />
            <h2 className="font-serif-display mt-3 text-[clamp(2.1rem,4.5vw,3.85rem)] font-normal leading-[0.98] tracking-[-0.03em] text-[var(--ink-primary)]">
              Work built for real users.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[var(--ink-secondary)] lg:col-span-5 lg:max-w-md lg:justify-self-end">
            Live screenshots, demonstrated outcomes and concise overviews. Open any case study for animated architecture diagrams and system trade-offs.{" "}
            <Link
              href="/work"
              className="font-medium text-[var(--ink-primary)] underline underline-offset-4 hover:opacity-75"
            >
              View full archive →
            </Link>
          </p>
        </div>

        {/* 2x2 Editorial Grid across all 4 flagship builds */}
        <div className="grid grid-cols-1 border-l border-[var(--border-hairline)] lg:grid-cols-2">
          {ALL_CASE_STUDIES.map((project, index) => {
            const visibleResults = project.caseStudy.performanceOutcomes.slice(0, 2);
            const visibleStack = project.stack.slice(0, 4);
            const remainingStackCount = Math.max(
              0,
              project.stack.length - visibleStack.length
            );
            const domainLabel =
              project.slug === "drdo-dams"
                ? "drdl-drdo · 3-node rs0 prototype"
                : project.liveUrl
                    .replace(/^https?:\/\/(www\.)?/, "")
                    .split("/")[0];

            return (
              <article
                key={project.slug}
                className="flex flex-col justify-between border-r border-b border-[var(--border-hairline)] bg-[var(--bg-primary)] p-5 sm:p-8"
              >
                <div>
                  {/* Metadata & Status Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-mono-label flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.14em] text-[var(--ink-secondary)] sm:text-[11px]">
                      <span className="font-semibold text-[var(--ink-primary)]">
                        {project.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.category}</span>
                    </div>
                    <span className="font-mono-label inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline-strong)] bg-[var(--bg-elevated)] px-2.5 py-0.5 text-[10px] uppercase tracking-[0.12em] text-[var(--ink-primary)]">
                      {project.status === "Live" && (
                        <span
                          className="status-dot-pulse h-1.5 w-1.5 rounded-full bg-[var(--accent-lime)] ring-1 ring-black/40"
                          aria-hidden="true"
                        />
                      )}
                      <span>{project.status}</span>
                    </span>
                  </div>

                  {/* Clickable Product Screenshot */}
                  <Reveal delay={index * 0.04} className="mt-4">
                    <Link
                      href={`/work/${project.slug}`}
                      className="group block overflow-hidden border border-[var(--border-hairline-strong)] bg-[#111111] transition-transform duration-300 active:scale-[0.99]"
                    >
                      <div className="flex items-center justify-between border-b border-white/10 bg-[#181818] px-3 py-2 text-[10px] text-white/60">
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          <span className="h-2 w-2 rounded-full bg-white/25" />
                          <span className="h-2 w-2 rounded-full bg-white/25" />
                          <span className="h-2 w-2 rounded-full bg-white/25" />
                        </div>
                        <span className="font-mono-label truncate pl-3 text-[10px]">
                          {domainLabel}
                        </span>
                        <ArrowUpRight
                          className="h-3 w-3 shrink-0 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                          aria-hidden="true"
                        />
                      </div>

                      <div className="relative aspect-[16/10] w-full overflow-hidden">
                        <Image
                          src={project.screenshot}
                          alt={project.screenshotAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 46vw"
                          className={`transition-transform duration-700 ease-out group-hover:scale-[1.02] ${
                            project.slug === "drdo-dams"
                              ? "object-cover object-center"
                              : "object-cover object-top"
                          }`}
                        />
                      </div>
                    </Link>
                  </Reveal>

                  {/* Title, Role & Concise Overview */}
                  <div className="mt-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-serif-display text-2xl tracking-[-0.025em] text-[var(--ink-primary)] sm:text-3xl">
                        <Link
                          href={`/work/${project.slug}`}
                          className="hover:underline hover:decoration-1 hover:underline-offset-4"
                        >
                          {project.name}
                        </Link>
                      </h3>
                      <span className="font-mono-label text-[10px] uppercase tracking-[0.12em] text-[var(--ink-secondary)]">
                        {project.duration}
                      </span>
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {project.shortDescription}
                    </p>
                  </div>

                  {/* Demonstrated Results */}
                  <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-[var(--border-hairline)] pt-4 sm:grid-cols-2">
                    {visibleResults.map((result) => (
                      <div
                        key={result.metric}
                        className="border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-3"
                      >
                        <div className="font-mono-label text-xs font-semibold tracking-[0.06em] text-[var(--ink-primary)]">
                          {result.metric}
                        </div>
                        <p className="mt-1 text-xs leading-snug text-[var(--ink-secondary)]">
                          {result.note}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Stack Pills & Case Study Links */}
                <div className="mt-5 space-y-4 border-t border-[var(--border-hairline)] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {visibleStack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-label border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2 py-0.5 text-[10px] text-[var(--ink-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                    {remainingStackCount > 0 && (
                      <span className="font-mono-label px-1.5 py-0.5 text-[10px] text-[var(--ink-secondary)]">
                        +{remainingStackCount}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <PillButton
                      href={`/work/${project.slug}`}
                      label="Case study & architecture"
                      variant="dark"
                    />
                    <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[var(--ink-primary)]">
                      {project.slug !== "drdo-dams" && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 hover:underline"
                        >
                          <span>Live</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 hover:underline"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Additional verified work — compact single-row strip */}
        <div className="mt-10">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <SectionEyebrow label="ADDITIONAL VERIFIED WORK" />
            <span className="text-xs text-[var(--ink-secondary)]">
              Earlier production &amp; hackathon builds
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {ADDITIONAL_PROJECTS.map((item, idx) => (
              <Reveal
                key={item.id}
                delay={idx * 0.05}
                className="flex flex-col justify-between gap-3 border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 sm:p-5"
              >
                <div className="flex items-start gap-4">
                  {item.screenshot && (
                    <div className="relative h-14 w-20 shrink-0 overflow-hidden border border-[var(--border-hairline)] bg-black">
                      <Image
                        src={item.screenshot}
                        alt={`Preview of ${item.name}`}
                        fill
                        sizes="80px"
                        className="object-contain p-2"
                      />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <h3 className="font-serif-display text-xl text-[var(--ink-primary)]">
                        {item.name}
                      </h3>
                      <span className="font-mono-label bg-[var(--bg-subtle)] px-2 py-0.5 text-[10px] text-[var(--ink-primary)]">
                        {item.verifiedMetric}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-2.5 text-xs">
                  <span className="font-mono-label text-[10px] text-[var(--ink-secondary)]">
                    {item.stack.slice(0, 4).join(" · ")}
                  </span>
                  <div className="flex items-center gap-3 font-medium text-[var(--ink-primary)]">
                    {item.liveUrl && (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:underline"
                      >
                        <span>Live</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {item.githubUrl && (
                      <a
                        href={item.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:underline"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
