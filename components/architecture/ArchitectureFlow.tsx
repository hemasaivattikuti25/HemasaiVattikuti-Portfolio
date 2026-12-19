"use client";

import type { ArchitectureStage } from "@/content/types";
import { useState } from "react";

interface ArchitectureFlowProps {
  title: string;
  caption: string;
  stages: ArchitectureStage[];
  tone?: "light" | "dark";
  headingAs?: "h3" | "h4";
}

export function ArchitectureFlow({
  title,
  caption,
  stages,
  tone = "light",
  headingAs = "h4"
}: ArchitectureFlowProps) {
  const Heading = headingAs;
  const [activeId, setActiveId] = useState<string>(stages[0]?.id ?? "");
  const activeStage = stages.find((s) => s.id === activeId) ?? stages[0];

  const isDark = tone === "dark";
  const borderCls = isDark ? "border-[var(--border-dark)]" : "border-[var(--border-hairline)]";
  const surfaceCls = isDark ? "bg-[var(--bg-dark-elevated)]" : "bg-[var(--bg-elevated)]";
  const mutedTextCls = isDark ? "text-[var(--ink-light-muted)]" : "text-[var(--ink-secondary)]";
  const headingTextCls = isDark ? "text-[var(--ink-light)]" : "text-[var(--ink-primary)]";

  return (
    <div className={`border ${borderCls} ${surfaceCls} p-5 sm:p-7`}>
      <div className="flex flex-col gap-2 border-b border-[var(--border-hairline)] pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className={`font-mono-label text-[11px] uppercase tracking-[0.14em] ${mutedTextCls}`}>
            SYSTEM ARCHITECTURE FLOW
          </p>
          <Heading className={`mt-1 text-base font-medium tracking-tight ${headingTextCls}`}>{title}</Heading>
        </div>
        <span className={`font-mono-label text-[11px] ${mutedTextCls}`}>
          Select any stage to inspect
        </span>
      </div>

      {/* Interactive horizontal flow on desktop, vertical animated flow on mobile/tablet */}
      <div className="mt-6 flex flex-col lg:flex-row lg:flex-wrap lg:items-stretch lg:gap-0">
        {stages.map((stage, idx) => {
          const isSelected = stage.id === activeId;
          return (
            <div
              key={stage.id}
              className="flex flex-col items-stretch lg:min-w-[140px] lg:flex-1 lg:flex-row lg:items-center"
            >
              <button
                type="button"
                onClick={() => setActiveId(stage.id)}
                aria-pressed={isSelected}
                className={`group w-full border p-3.5 text-left transition-all duration-200 ${
                  isSelected
                    ? "border-[var(--ink-primary)] bg-[var(--bg-dark)] text-[var(--ink-light)]"
                    : isDark
                      ? "border-[var(--border-dark)] bg-transparent text-[var(--ink-light)] hover:border-white/40"
                      : "border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--ink-primary)] hover:border-[var(--border-hairline-strong)]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono-label text-[10px] tracking-[0.14em] ${
                      isSelected ? "text-[var(--accent-lime)]" : mutedTextCls
                    }`}
                  >
                    {stage.step}
                  </span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isSelected ? "bg-[var(--accent-lime)]" : "bg-current opacity-25"
                    }`}
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-2 text-[13px] font-medium leading-snug">{stage.title}</div>
                <div
                  className={`font-mono-label mt-1 text-[10px] ${
                    isSelected ? "text-white/75" : mutedTextCls
                  }`}
                >
                  {stage.tech}
                </div>
              </button>

              {idx < stages.length - 1 && (
                <>
                  {/* Vertical animated packet connector for mobile/tablet */}
                  <div className="flex h-6 w-full items-center justify-center lg:hidden" aria-hidden="true">
                    <svg viewBox="0 0 12 24" className="h-6 w-3 overflow-visible">
                      <line
                        x1="6"
                        y1="0"
                        x2="6"
                        y2="18"
                        stroke={isDark ? "rgba(248,247,242,0.45)" : "rgba(21,21,21,0.38)"}
                        strokeWidth="1.2"
                        className="flow-connector-animated"
                      />
                      <polyline
                        points="2,15 6,20 10,15"
                        fill="none"
                        stroke={isDark ? "rgba(248,247,242,0.6)" : "rgba(21,21,21,0.52)"}
                        strokeWidth="1.2"
                      />
                    </svg>
                  </div>

                  {/* Horizontal animated packet connector for desktop */}
                  <div className="hidden w-6 shrink-0 items-center justify-center lg:flex" aria-hidden="true">
                    <svg viewBox="0 0 24 12" className="h-3 w-6 overflow-visible">
                      <line
                        x1="0"
                        y1="6"
                        x2="19"
                        y2="6"
                        stroke={isDark ? "rgba(248,247,242,0.4)" : "rgba(21,21,21,0.35)"}
                        strokeWidth="1.2"
                        className="flow-connector-animated"
                      />
                      <polyline
                        points="16,2 21,6 16,10"
                        fill="none"
                        stroke={isDark ? "rgba(248,247,242,0.55)" : "rgba(21,21,21,0.5)"}
                        strokeWidth="1.2"
                      />
                    </svg>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* Active stage inspection readout */}
      {activeStage && (
        <div
          className={`mt-4 flex flex-col gap-1 border-t pt-4 sm:flex-row sm:items-center sm:justify-between ${borderCls}`}
        >
          <div className="flex items-baseline gap-3">
            <span className="font-mono-label bg-[var(--accent-lime)] px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--accent-lime-ink)]">
              Stage {activeStage.step}
            </span>
            <span className={`text-sm font-medium ${headingTextCls}`}>{activeStage.title}</span>
          </div>
          <p className={`text-xs sm:text-[13px] ${mutedTextCls}`}>{activeStage.detail}</p>
        </div>
      )}

      <p className={`font-mono-label mt-3 text-[10px] leading-relaxed ${mutedTextCls}`}>{caption}</p>
    </div>
  );
}
