"use client";

import { Reveal } from "@/components/motion/Reveal";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { ACHIEVEMENTS, CERTIFICATIONS } from "@/content/sections";
import { ArrowUpRight, Expand, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface ActiveViewer {
  title: string;
  issuer: string;
  date: string;
  summary: string;
  assetUrl: string;
  assetType: "pdf" | "image";
}

export function CredentialsSection({ compact = false }: { compact?: boolean }) {
  const [viewer, setViewer] = useState<ActiveViewer | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const openViewer = (next: ActiveViewer, triggerEl: HTMLElement) => {
    lastTriggerRef.current = triggerEl;
    setViewer(next);
  };

  const closeViewer = () => {
    setViewer(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  useEffect(() => {
    if (!viewer) return;
    closeButtonRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setViewer(null);
        requestAnimationFrame(() => {
          lastTriggerRef.current?.focus();
        });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [viewer]);

  return (
    <section
      id="credentials"
      className={`border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)] ${
        compact ? "py-12 sm:py-16" : "py-20 sm:py-28 lg:py-32"
      }`}
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        {/* Achievements */}
        <div>
          <SectionEyebrow label="ACHIEVEMENTS & RECOGNITION" />
          <h2 className="font-serif-display mt-3 text-[clamp(2rem,4.2vw,3.45rem)] font-normal leading-[1] tracking-[-0.03em] text-[var(--ink-primary)]">
            Competitions &amp; open source.
          </h2>

          <div
            className={`grid grid-cols-1 border-t border-l border-[var(--border-hairline)] md:grid-cols-3 ${
              compact ? "mt-7" : "mt-10"
            }`}
          >
            {ACHIEVEMENTS.map((item, idx) => (
              <Reveal
                key={item.id}
                delay={idx * 0.05}
                className={`flex flex-col justify-between border-r border-b border-[var(--border-hairline)] bg-[var(--bg-primary)] ${
                  compact ? "p-5 sm:p-6" : "p-7"
                }`}
              >
                <div>
                  <div className="font-mono-label flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                    <span>{item.date}</span>
                    <span>{item.context}</span>
                  </div>
                  <div className="font-serif-display mt-5 text-4xl tracking-[-0.03em] text-[var(--ink-primary)]">
                    {item.placement}
                  </div>
                  <h3 className="mt-2 text-base font-medium text-[var(--ink-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--ink-secondary)]">{item.event}</p>
                </div>

                {item.assetUrl && (
                  <div className="mt-6 border-t border-[var(--border-hairline)] pt-4">
                    <button
                      type="button"
                      onClick={(e) =>
                        openViewer(
                          {
                            title: item.title,
                            issuer: item.event,
                            date: item.date,
                            summary: item.context,
                            assetUrl: item.assetUrl!,
                            assetType: "image"
                          },
                          e.currentTarget
                        )
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-primary)] hover:underline"
                    >
                      <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{item.assetLabel || "Inspect credential"}</span>
                    </button>
                  </div>
                )}
              </Reveal>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div
          className={`border-t border-[var(--border-hairline)] ${
            compact ? "mt-10 pt-10" : "mt-20 pt-16"
          }`}
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <SectionEyebrow label="CERTIFICATIONS & CREDENTIALS" />
              <h2 className="font-serif-display mt-3 text-2xl tracking-[-0.025em] text-[var(--ink-primary)] sm:text-3xl">
                Verified coursework &amp; certifications.
              </h2>
            </div>
            <p className="text-xs text-[var(--ink-secondary)]">
              Select any record with an attached document to open it in the accessible viewer.
            </p>
          </div>

          <div
            className={`divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)] ${
              compact ? "mt-6" : "mt-10"
            }`}
          >
            {CERTIFICATIONS.map((cert, idx) => (
              <Reveal key={cert.id} delay={idx * 0.04}>
                <div
                  className={`grid grid-cols-1 items-baseline gap-2.5 sm:grid-cols-12 sm:gap-6 ${
                    compact ? "py-4" : "py-6 gap-3"
                  }`}
                >
                <div className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-secondary)] sm:col-span-2">
                  {cert.date}
                </div>
                <div className="sm:col-span-7">
                  <h3 className="text-base font-medium text-[var(--ink-primary)]">
                    {cert.title}
                  </h3>
                  <div className="mt-0.5 text-xs font-medium text-[var(--ink-secondary)]">
                    {cert.issuer}
                  </div>
                  {!compact && (
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {cert.summary}
                    </p>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-3 sm:col-span-3 sm:justify-end">
                  {cert.viewerAsset ? (
                    <button
                      type="button"
                      onClick={(e) =>
                        openViewer(
                          {
                            title: cert.title,
                            issuer: cert.issuer,
                            date: cert.date,
                            summary: cert.summary,
                            assetUrl: cert.viewerAsset!,
                            assetType: cert.viewerType || "pdf"
                          },
                          e.currentTarget
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline-strong)] bg-[var(--bg-primary)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-dark)] hover:text-[var(--ink-light)]"
                    >
                      <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Inspect certificate</span>
                    </button>
                  ) : (
                    <span className="font-mono-label text-[10px] uppercase tracking-[0.12em] text-[var(--ink-secondary)]">
                      {cert.verifiedNote}
                    </span>
                  )}
                </div>
              </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Accessible Certificate / Credential Viewer Modal */}
      {viewer && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="credential-viewer-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeViewer();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
        >
          <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden border border-[var(--border-dark)] bg-[var(--bg-primary)] shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] px-6 py-4">
              <div>
                <div className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                  {viewer.issuer} · {viewer.date}
                </div>
                <h3
                  id="credential-viewer-title"
                  className="font-serif-display mt-1 text-2xl text-[var(--ink-primary)]"
                >
                  {viewer.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={viewer.assetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline-strong)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-dark)] hover:text-[var(--ink-light)]"
                >
                  <span>Open file</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeViewer}
                  aria-label="Close certificate viewer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-hairline-strong)] text-[var(--ink-primary)] hover:bg-[var(--bg-dark)] hover:text-[var(--ink-light)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto bg-[var(--bg-subtle)] p-4">
              {viewer.assetType === "image" ? (
                <div className="relative mx-auto aspect-square max-h-[65vh] w-full max-w-lg bg-white p-2">
                  <Image
                    src={viewer.assetUrl}
                    alt={viewer.title}
                    fill
                    sizes="(max-width: 768px) 90vw, 512px"
                    className="object-contain"
                  />
                </div>
              ) : (
                <iframe
                  src={viewer.assetUrl}
                  title={viewer.title}
                  className="h-[68vh] w-full border border-[var(--border-hairline)] bg-white"
                />
              )}
            </div>

            <div className="border-t border-[var(--border-hairline)] px-6 py-3 text-xs text-[var(--ink-secondary)]">
              {viewer.summary}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
