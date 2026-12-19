"use client";

import type { ProjectEvidenceProfile } from "@/content/evidence";
import { CheckCircle2, FileWarning, GitBranch, Layers, Map } from "lucide-react";
import { useState } from "react";

type EvidenceTab =
  | "verified"
  | "contributions"
  | "unverified"
  | "metrics"
  | "roadmap";

const TABS: { id: EvidenceTab; label: string }[] = [
  { id: "verified", label: "Verified Codebase" },
  { id: "contributions", label: "My Contributions" },
  { id: "unverified", label: "Caveats & Unverified Claims" },
  { id: "metrics", label: "Metrics & Attribution" },
  { id: "roadmap", label: "Planned Hardening" }
];

export function EvidenceHierarchyPanel({
  profile
}: {
  profile: ProjectEvidenceProfile;
}) {
  const [activeTab, setActiveTab] = useState<EvidenceTab>("verified");

  return (
    <section
      aria-label="Engineering evidence hierarchy and verification boundaries"
      className="mt-12 border border-[var(--border-hairline)] bg-[var(--bg-elevated)]"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] bg-[var(--bg-dark)] px-6 py-5 text-[var(--ink-light)] sm:flex-row sm:items-center">
        <div>
          <div className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[var(--accent-lime)]">
            FIVE-TIER EVIDENCE &amp; VERIFICATION BOUNDARY
          </div>
          <h2 className="font-serif-display mt-1 text-2xl tracking-[-0.02em]">
            What is verified vs. documented for {profile.displayLabel}
          </h2>
        </div>
        <p className="max-w-md text-xs leading-relaxed text-[var(--ink-light-muted)]">
          {profile.dataBoundaryNote}
        </p>
      </div>

      {/* Tablist */}
      <div
        role="tablist"
        aria-label="Evidence hierarchy views"
        className="flex flex-wrap border-b border-[var(--border-hairline)] bg-[var(--bg-primary)]"
      >
        {TABS.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`evidence-panel-${profile.slug}-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`font-mono-label border-r border-b border-[var(--border-hairline)] px-4 py-3 text-[11px] uppercase tracking-[0.1em] transition-colors sm:border-b-0 ${
                isActive
                  ? "bg-[var(--bg-dark)] text-[var(--accent-lime)]"
                  : "bg-[var(--bg-primary)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Active panel */}
      <div
        id={`evidence-panel-${profile.slug}-${activeTab}`}
        role="tabpanel"
        className="p-6 sm:p-8"
      >
        {activeTab === "verified" && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-medium text-[var(--ink-primary)]">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Observed in inspected modules, schemas &amp; deployment configs</span>
            </div>
            <ul className="space-y-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {profile.verifiedImplemented.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="mt-2 h-1 w-1 shrink-0 bg-[var(--ink-primary)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === "contributions" && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-medium text-[var(--ink-primary)]">
              <GitBranch className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Direct individual engineering ownership &amp; architecture decisions</span>
            </div>
            <ul className="space-y-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {profile.personalContributions.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="mt-2 h-1 w-1 shrink-0 bg-[var(--ink-primary)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === "unverified" && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-medium text-[var(--ink-primary)]">
              <FileWarning className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                Claims from READMEs/documentation that lack an active benchmark log or differ across docs
              </span>
            </div>
            <ul className="space-y-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {profile.documentedUnverified.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="mt-2 h-1 w-1 shrink-0 bg-[var(--ink-primary)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === "metrics" && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-medium text-[var(--ink-primary)]">
              <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Exact source attribution for every quantitative statement</span>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {profile.measuredOrReportedStats.map((stat) => (
                <div
                  key={stat.label}
                  className="border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-4"
                >
                  <div className="font-mono-label text-[10px] uppercase tracking-[0.12em] text-[var(--ink-secondary)]">
                    {stat.label}
                  </div>
                  <div className="font-serif-display mt-1.5 text-xl text-[var(--ink-primary)]">
                    {stat.value}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {stat.attribution}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "roadmap" && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-medium text-[var(--ink-primary)]">
              <Map className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Planned next iterations &amp; reliability improvements</span>
            </div>
            <ul className="space-y-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {profile.plannedImprovements.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="mt-2 h-1 w-1 shrink-0 bg-[var(--ink-primary)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
