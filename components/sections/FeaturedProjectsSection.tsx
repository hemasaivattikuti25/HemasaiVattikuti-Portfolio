import { ArchitectureFlow } from "@/components/architecture/ArchitectureFlow";
import { Reveal } from "@/components/motion/Reveal";
import { PillButton } from "@/components/ui/PillButton";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import {
  ADDITIONAL_PROJECTS,
  ALL_CASE_STUDIES,
  FEATURED_PROJECTS
} from "@/content/projects";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function FeaturedProjectsSection() {
  return (
    <section
      id="work"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-primary)] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        {/* Section header */}
        <div className="grid grid-cols-1 gap-6 border-b border-[var(--border-hairline)] pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionEyebrow label="SELECTED PRODUCTS & SYSTEMS" />
            <h2 className="font-serif-display mt-4 text-[clamp(2.25rem,5vw,4.25rem)] font-normal leading-[0.98] tracking-[-0.03em] text-[var(--ink-primary)]">
              Work built for real users.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[var(--ink-secondary)] lg:col-span-5 lg:max-w-md lg:justify-self-end">
            Three user-facing software products plus an internal distributed-systems internship build — each paired with verified implementation notes and architecture flows.
            {" "}
            <Link
              href="/work"
              className="font-medium text-[var(--ink-primary)] underline underline-offset-4 hover:opacity-75"
            >
              View full archive →
            </Link>
          </p>
        </div>

        {/* 3 Large-format varied editorial showcases */}
        <div className="divide-y divide-[var(--border-hairline)]">
          {FEATURED_PROJECTS.map((project, index) => {
            const isReversed = index === 1;
            const isCommercial = index === 2;

            return (
              <article key={project.slug} className="py-16 sm:py-24">
                <div>
                  {/* Top metadata strip */}
                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span className="font-serif-display text-5xl leading-none tracking-[-0.04em] text-[var(--ink-secondary)]/55 sm:text-7xl">
                        {project.number}.
                      </span>
                      <div>
                        <div className="font-mono-label flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                          <span>{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.duration}</span>
                        </div>
                        <h3 className="font-serif-display mt-1.5 text-3xl tracking-[-0.025em] text-[var(--ink-primary)] sm:text-5xl">
                          {project.name}
                        </h3>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono-label inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline-strong)] bg-[var(--bg-elevated)] px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-[var(--ink-primary)]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-lime)] ring-1 ring-black/30" />
                        {project.status}
                      </span>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline-strong)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-dark)] hover:text-[var(--ink-light)]"
                      >
                        <span>Visit live</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline-strong)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-dark)] hover:text-[var(--ink-light)]"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Varied editorial body layout */}
                  <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                    {/* Screenshot showcase + stack + primary CTA */}
                    <div
                      className={`lg:col-span-7 ${
                        isReversed ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <div className="lg:sticky lg:top-24">
                        <Reveal className="space-y-5">
                          <Link
                            href={`/work/${project.slug}`}
                            className="group block overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-elevated)] transition-all duration-300 hover:border-[var(--ink-primary)] active:scale-[0.99]"
                          >
                          <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-4 py-2.5">
                            <div className="flex items-center gap-1.5" aria-hidden="true">
                              <span className="h-2 w-2 rounded-full bg-black/20" />
                              <span className="h-2 w-2 rounded-full bg-black/20" />
                              <span className="h-2 w-2 rounded-full bg-black/20" />
                            </div>
                            <span className="font-mono-label text-[10px] tracking-[0.08em] text-[var(--ink-secondary)]">
                              {project.liveUrl.replace("https://", "")}
                            </span>
                            <span className="font-mono-label text-[10px] uppercase tracking-[0.12em] text-[var(--ink-primary)] opacity-80 transition-opacity lg:opacity-0 lg:group-hover:opacity-100">
                              Case study →
                            </span>
                          </div>
                          <div
                            className={`relative w-full overflow-hidden bg-white ${
                              project.slug === "orion-movers"
                                ? "aspect-[16/9]"
                                : "aspect-[16/10]"
                            }`}
                          >
                            <Image
                              src={project.screenshot}
                              alt={project.screenshotAlt}
                              fill
                              sizes="(max-width: 1024px) 100vw, 58vw"
                              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                            />
                          </div>
                        </Link>

                        <div className="flex flex-col justify-between gap-4 border-t border-[var(--border-hairline)] pt-4 sm:flex-row sm:items-center">
                          <div className="flex flex-wrap gap-1.5">
                            {project.stack.map((tech) => (
                              <span
                                key={tech}
                                className="font-mono-label border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[10px] tracking-[0.04em] text-[var(--ink-secondary)]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                          <PillButton
                            href={`/work/${project.slug}`}
                            label="Read engineering case study"
                            variant="dark"
                            className="shrink-0 self-start sm:self-auto"
                          />
                        </div>
                        </Reveal>
                      </div>
                    </div>

                    {/* Engineering narrative */}
                    <Reveal
                      className={`space-y-6 lg:col-span-5 ${
                        isReversed ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <p className="text-base leading-relaxed text-[var(--ink-primary)] sm:text-[17px]">
                        {project.shortDescription}
                      </p>

                      {isCommercial && (
                        <div className="border-l-2 border-[var(--ink-primary)] pl-4 text-xs leading-relaxed text-[var(--ink-secondary)]">
                          <span className="font-mono-label block text-[10px] uppercase tracking-[0.14em] text-[var(--ink-primary)]">
                            {project.role} · {project.location}
                          </span>
                          Delivered independently for an international client with automated form-to-CRM intake.
                        </div>
                      )}

                      <div className="space-y-4 border-t border-[var(--border-hairline)] pt-5">
                        <div>
                          <div className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                            Engineering Challenge
                          </div>
                          <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-primary)]">
                            {project.challenge}
                          </p>
                        </div>

                        <div>
                          <div className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                            Key Technical Decisions
                          </div>
                          <ul className="mt-2 space-y-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                            {project.decisions.map((decision) => (
                              <li key={decision} className="flex gap-2.5">
                                <span
                                  className="mt-2 h-1 w-1 shrink-0 bg-[var(--ink-primary)]"
                                  aria-hidden="true"
                                />
                                <span>{decision}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <div className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                            Measurable Outcomes
                          </div>
                          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-[var(--ink-primary)]">
                            {project.outcomes.map((outcome) => (
                              <li key={outcome} className="flex gap-2.5">
                                <span
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-lime)] ring-1 ring-black/40"
                                  aria-hidden="true"
                                />
                                <span>{outcome}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </Reveal>
                  </div>

                  {/* Interactive Architecture Visualization */}
                  <div className="mt-10">
                    <ArchitectureFlow
                      title={project.diagramTitle}
                      caption={project.diagramCaption}
                      stages={project.architectureStages}
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Project 04 — Systems Internship Case Study */}
        {(() => {
          const drdo = ALL_CASE_STUDIES.find((p) => p.slug === "drdo-dams");
          if (!drdo) return null;
          return (
            <div className="border-t border-[var(--border-hairline-strong)] py-14 sm:py-20">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <SectionEyebrow label="SYSTEMS ARCHITECTURE CASE STUDY" />
                  <h3 className="font-serif-display mt-3 text-3xl tracking-[-0.025em] text-[var(--ink-primary)] sm:text-4xl">
                    04. {drdo.name} — 3-Node MongoDB Replica Set Prototype
                  </h3>
                </div>
                <span className="font-mono-label inline-flex w-fit items-center gap-2 rounded-full border border-[var(--border-hairline-strong)] bg-[var(--bg-elevated)] px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-[var(--ink-primary)]">
                  {drdo.status} · Simulated Scope
                </span>
              </div>

              <Reveal className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
                <Link
                  href="/work/drdo-dams"
                  className="group block overflow-hidden border border-[var(--border-hairline)] bg-[#111111] transition-transform duration-300 active:scale-[0.99] lg:col-span-6"
                >
                  <div className="relative aspect-[2/1] w-full overflow-hidden">
                    <Image
                      src={drdo.screenshot}
                      alt={drdo.screenshotAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                    />
                  </div>
                </Link>

                <div className="space-y-5 lg:col-span-6">
                  <p className="text-base leading-relaxed text-[var(--ink-primary)]">
                    {drdo.shortDescription}
                  </p>
                  <ul className="space-y-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {drdo.decisions.map((decision) => (
                      <li key={decision} className="flex gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 bg-[var(--ink-primary)]" />
                        <span>{decision}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1.5">
                    {drdo.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-label border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[10px] text-[var(--ink-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <PillButton
                      href="/work/drdo-dams"
                      label="Read DRDO DAMS case study"
                      variant="dark"
                    />
                    <a
                      href={drdo.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline-strong)] px-4 py-2 text-xs font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-dark)] hover:text-[var(--ink-light)]"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          );
        })()}

        {/* Additional verified work — compact secondary band */}
        <div className="mt-8 border-t border-[var(--border-hairline-strong)] pt-14">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <SectionEyebrow label="ADDITIONAL VERIFIED WORK" />
              <h3 className="font-serif-display mt-3 text-2xl tracking-[-0.025em] text-[var(--ink-primary)] sm:text-3xl">
                Earlier production & hackathon builds
              </h3>
            </div>
            <p className="text-xs text-[var(--ink-secondary)]">
              Verified from existing repository records and live deployments.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {ADDITIONAL_PROJECTS.map((item, idx) => (
              <Reveal
                key={item.id}
                delay={idx * 0.06}
                className="flex flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 transition-transform duration-300 active:scale-[0.99]"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                      {item.category} · {item.duration}
                    </span>
                    <span className="font-mono-label bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[10px] text-[var(--ink-primary)]">
                      {item.verifiedMetric}
                    </span>
                  </div>

                  <h4 className="font-serif-display text-2xl text-[var(--ink-primary)]">
                    {item.name}
                  </h4>

                  {item.screenshot && (
                    <div className="relative aspect-[16/9] w-full overflow-hidden border border-[var(--border-hairline)] bg-black">
                      <Image
                        src={item.screenshot}
                        alt={`Logo and identity preview of ${item.name}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 45vw"
                        className="object-contain p-6"
                      />
                    </div>
                  )}

                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-label text-[10px] text-[var(--ink-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-4 text-xs font-medium text-[var(--ink-primary)]">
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
