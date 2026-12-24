"use client";

import { Reveal } from "@/components/motion/Reveal";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { JOURNEY_MILESTONES, SUPPORTING_INTERNSHIPS } from "@/content/experience";
import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

const EARLIER_INTERNSHIPS_ID = "earlier-internships";

export function JourneySection({ detailed = false }: { detailed?: boolean }) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string>(JOURNEY_MILESTONES[0]?.id ?? "");
  const [isSplitMode, setIsSplitMode] = useState(false);

  useEffect(() => {
    const updateMode = () => {
      const el = scrollContainerRef.current;
      setIsSplitMode(Boolean(el && el.scrollHeight > el.clientHeight + 8));
    };
    updateMode();
    window.addEventListener("resize", updateMode);
    return () => window.removeEventListener("resize", updateMode);
  }, []);

  const navEntries = useMemo(
    () => [
      ...JOURNEY_MILESTONES.map((item) => ({
        id: item.id,
        domId: `milestone-${item.id}`,
        step: item.step,
        label: item.organization,
        meta: item.category
      })),
      {
        id: EARLIER_INTERNSHIPS_ID,
        domId: EARLIER_INTERNSHIPS_ID,
        step: "06",
        label: "Foundation Internships",
        meta: "INTERNSHIPS"
      }
    ],
    []
  );

  const activeIndex = Math.max(
    0,
    navEntries.findIndex((entry) => entry.id === activeId)
  );

  const syncActiveOnScroll = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const cRect = container.getBoundingClientRect();
    const isNearBottom =
      container.scrollTop + container.clientHeight >= container.scrollHeight - 20;

    if (isNearBottom) {
      setActiveId(EARLIER_INTERNSHIPS_ID);
      return;
    }

    let currentId = navEntries[0]?.id ?? "";
    for (const entry of navEntries) {
      const el = document.getElementById(entry.domId);
      if (!el) continue;
      const offsetTop = el.getBoundingClientRect().top - cRect.top;
      if (offsetTop <= 130) {
        currentId = entry.id;
      }
    }
    setActiveId(currentId);
  }, [navEntries]);

  const scrollToEntry = useCallback((id: string, domId: string) => {
    setActiveId(id);
    const target = document.getElementById(domId);
    if (!target) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior: ScrollBehavior = prefersReduced ? "auto" : "smooth";

    const container = scrollContainerRef.current;
    if (container && container.scrollHeight > container.clientHeight + 8) {
      const cRect = container.getBoundingClientRect();
      const tRect = target.getBoundingClientRect();
      const nextTop = container.scrollTop + (tRect.top - cRect.top);
      container.scrollTo({ top: Math.max(0, nextTop), behavior });
      return;
    }

    target.scrollIntoView({ behavior, block: "start" });
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const hash = window.location.hash.replace("#", "");
    if (!hash) return;
    const match = navEntries.find((entry) => entry.domId === hash);
    if (match) {
      scrollToEntry(match.id, match.domId);
    }
  }, [navEntries, scrollToEntry]);

  const handleStep = (delta: -1 | 1) => {
    const nextIdx = Math.min(navEntries.length - 1, Math.max(0, activeIndex + delta));
    const entry = navEntries[nextIdx];
    if (entry) {
      scrollToEntry(entry.id, entry.domId);
    }
  };

  return (
    <section
      id="journey"
      className={`border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)] ${
        detailed ? "py-16 sm:py-24 lg:py-24" : "py-12 sm:py-16 lg:py-16"
      }`}
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left constant editorial column — matched height to right scroll pane */}
          <div className="lg:col-span-4 lg:flex lg:h-[500px] lg:flex-col lg:justify-between xl:h-[520px]">
            <div>
              <SectionEyebrow label="PROFESSIONAL JOURNEY" />
              <h2 className="font-serif-display mt-3.5 text-[clamp(1.75rem,3vw,2.45rem)] font-normal leading-[1.04] tracking-[-0.025em] text-[var(--ink-primary)]">
                Work &amp; engineering path.
              </h2>

              {/* Constant vertical milestone index synchronized with right scroll panel */}
              <ol
                aria-label="Milestones index"
                className="mt-6 hidden divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] lg:block"
              >
                {navEntries.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => scrollToEntry(item.id, item.domId)}
                        aria-current={isActive ? "step" : undefined}
                        className={`flex w-full items-center justify-between px-2.5 py-3.5 text-left transition-colors duration-150 ${
                          isActive
                            ? "bg-[var(--bg-primary)] text-[var(--ink-primary)]"
                            : "text-[var(--ink-secondary)] hover:bg-[var(--bg-primary)]/55 hover:text-[var(--ink-primary)]"
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          <span
                            className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
                              isActive
                                ? "bg-[var(--accent-lime)] ring-1 ring-black/50"
                                : "bg-transparent"
                            }`}
                            aria-hidden="true"
                          />
                          <span
                            className={`font-mono-label truncate text-xs tracking-[0.11em] ${
                              isActive ? "font-semibold" : "font-normal"
                            }`}
                          >
                            {item.step} · {item.label}
                          </span>
                        </span>
                        <span className="font-mono-label ml-2 shrink-0 text-[10px] uppercase tracking-[0.1em] opacity-75">
                          {item.meta}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Bottom balanced anchor bar on desktop so zero blank column space appears */}
            <div className="hidden items-center justify-between border-t border-[var(--border-hairline)] pt-4 lg:flex">
              <div className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                <span className="font-semibold text-[var(--ink-primary)]">
                  {String(activeIndex + 1).padStart(2, "0")}
                </span>{" "}
                / {String(navEntries.length).padStart(2, "0")} · Scroll right panel
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  disabled={activeIndex <= 0}
                  aria-label="Previous milestone"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-hairline-strong)] bg-[var(--bg-primary)] text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-dark)] hover:text-[var(--ink-light)] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  disabled={activeIndex >= navEntries.length - 1}
                  aria-label="Next milestone"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-hairline-strong)] bg-[var(--bg-primary)] text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-dark)] hover:text-[var(--ink-light)] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Right scrollable timeline pane — only this side moves on desktop */}
          <div className="relative lg:col-span-8">
            <div
              ref={scrollContainerRef}
              onScroll={syncActiveOnScroll}
              role="region"
              aria-label="Scrollable professional journey timeline"
              tabIndex={0}
              className="journey-scroll-panel focus:outline-none lg:h-[500px] lg:overflow-y-auto lg:pl-2 lg:pr-4 xl:h-[520px]"
            >
              <ol className="relative ml-2.5 space-y-6 border-l border-[var(--border-hairline-strong)] pl-6 sm:pl-10">
                {JOURNEY_MILESTONES.map((item, idx) => (
                  <li
                    key={item.id}
                    id={`milestone-${item.id}`}
                    className="relative scroll-mt-4"
                  >
                    <Reveal
                      delay={idx * 0.04}
                      viewportRoot={isSplitMode ? scrollContainerRef : undefined}
                    >
                    {/* Timeline node marker on left spine */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[31px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border sm:-left-[47px] ${
                        item.isCurrent
                          ? "border-black/40 bg-[var(--accent-lime)]"
                          : "border-[var(--ink-primary)] bg-[var(--bg-primary)]"
                      }`}
                    />

                    <article
                      className={`border ${detailed ? "p-6 sm:p-8" : "p-5 sm:p-6"} ${
                        item.isCurrent
                          ? "border-[var(--ink-primary)] bg-[var(--bg-dark)] text-[var(--ink-light)]"
                          : "border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--ink-primary)]"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`font-mono-label text-[10px] uppercase tracking-[0.14em] ${
                            item.isCurrent
                              ? "text-[var(--accent-lime)]"
                              : "text-[var(--ink-secondary)]"
                          }`}
                        >
                          {item.step} · {item.category}
                        </span>
                        <span
                          className={`font-mono-label text-[10px] uppercase tracking-[0.12em] ${
                            item.isCurrent
                              ? "text-[var(--ink-light-muted)]"
                              : "text-[var(--ink-secondary)]"
                          }`}
                        >
                          {item.period}
                        </span>
                      </div>

                      <h3 className="font-serif-display mt-3 text-2xl tracking-[-0.02em] sm:text-3xl">
                        {item.organization}
                      </h3>

                      <div
                        className={`mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm font-medium ${
                          item.isCurrent ? "text-white/95" : "text-[var(--ink-primary)]"
                        }`}
                      >
                        <span>{item.role}</span>
                        <span
                          className={`font-mono-label text-[11px] uppercase tracking-[0.1em] ${
                            item.isCurrent
                              ? "text-[var(--ink-light-muted)]"
                              : "text-[var(--ink-secondary)]"
                          }`}
                        >
                          · {item.location}
                        </span>
                      </div>

                      <p
                        className={`mt-4 text-sm leading-relaxed sm:text-[15px] ${
                          item.isCurrent
                            ? "text-[var(--ink-light)]/85"
                            : "text-[var(--ink-secondary)]"
                        }`}
                      >
                        {item.summary}
                      </p>

                      {detailed && item.highlights.length > 0 && (
                        <ul
                          className={`mt-4 space-y-2 border-t pt-4 text-sm leading-relaxed ${
                            item.isCurrent
                              ? "border-[var(--border-dark)] text-[var(--ink-light)]/80"
                              : "border-[var(--border-hairline)] text-[var(--ink-secondary)]"
                          }`}
                        >
                          {item.highlights.map((highlight) => (
                            <li key={highlight} className="flex gap-2.5">
                              <span
                                className={`mt-2 h-1 w-1 shrink-0 ${
                                  item.isCurrent
                                    ? "bg-[var(--accent-lime)]"
                                    : "bg-[var(--ink-primary)]"
                                }`}
                                aria-hidden="true"
                              />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {item.stack && item.stack.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {(detailed ? item.stack : item.stack.slice(0, 4)).map((tech) => (
                            <span
                              key={tech}
                              className="font-mono-label border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[10px] text-[var(--ink-secondary)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}

                      {(item.caseStudySlug || item.liveUrl || item.repoUrl || item.documentUrl) && (
                        <div className="mt-5 flex flex-wrap gap-4 border-t border-[var(--border-hairline)] pt-4 text-xs font-medium">
                          {item.caseStudySlug && (
                            <Link
                              href={`/work/${item.caseStudySlug}`}
                              className="inline-flex items-center gap-1 border-b border-[var(--ink-primary)] py-1 text-[var(--ink-primary)] hover:opacity-70"
                            >
                              <span>Case study</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                          )}
                          {item.liveUrl && (
                            <a
                              href={item.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 border-b border-[var(--border-hairline-strong)] py-1 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                            >
                              <span>Live site</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}
                          {item.repoUrl && (
                            <a
                              href={item.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 border-b border-[var(--border-hairline-strong)] py-1 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                            >
                              <span>GitHub</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}
                          {item.documentUrl && (
                            <a
                              href={item.documentUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 border-b border-[var(--border-hairline-strong)] py-1 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                            >
                              <span>{item.documentLabel}</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      )}
                    </article>
                    </Reveal>
                  </li>
                ))}
              </ol>

              {/* Supporting earlier internships — stacked vertically */}
              <div
                id={EARLIER_INTERNSHIPS_ID}
                className="ml-2.5 mt-10 scroll-mt-4 border-t border-[var(--border-hairline)] pb-2 pt-8"
              >
                <div className="font-mono-label mb-5 text-[10px] uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                  EARLIER FOUNDATION INTERNSHIPS
                </div>
                <div className="space-y-4">
                  {SUPPORTING_INTERNSHIPS.map((role, idx) => (
                    <Reveal
                      key={role.id}
                      delay={idx * 0.05}
                      viewportRoot={isSplitMode ? scrollContainerRef : undefined}
                    >
                    <div
                      className={`flex flex-col justify-between gap-3 border border-[var(--border-hairline)] bg-[var(--bg-primary)] sm:flex-row sm:items-center ${
                        detailed ? "p-6 gap-4" : "p-4 sm:p-5"
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="font-mono-label flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                          <span>{role.duration}</span>
                          <span aria-hidden="true">·</span>
                          <span>{role.division}</span>
                        </div>
                        <h4 className="font-serif-display text-xl text-[var(--ink-primary)] sm:text-2xl">
                          {role.organization} — {role.role}
                        </h4>
                        {detailed && (
                          <p className="max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
                            {role.summary}
                          </p>
                        )}
                      </div>

                      {role.documentUrl && (
                        <a
                          href={role.documentUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--border-hairline-strong)] px-4 py-2 text-xs font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-dark)] hover:text-[var(--ink-light)]"
                        >
                          <span>{role.documentLabel}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
