"use client";

import { Reveal } from "@/components/motion/Reveal";
import { GmailButton } from "@/components/ui/GmailButton";
import { PillButton } from "@/components/ui/PillButton";
import { PROFILE } from "@/content/profile";
import { PRIMARY_NAV_ROUTES } from "@/lib/navigation";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export function ContactFooter({ compact = false }: { compact?: boolean }) {
  const [copied, setCopied] = useState(false);
  const currentYear = new Date().getFullYear();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="contact"
      className={`bg-[var(--bg-primary)] ${
        compact ? "pt-12 pb-8 sm:pt-16" : "pt-20 pb-10 sm:pt-28 lg:pt-32"
      }`}
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        {/* Oversized editorial closing section */}
        <Reveal>
          <div>
          <div className="font-mono-label text-sm font-medium uppercase tracking-[0.14em] text-[var(--ink-secondary)] sm:text-[15px]">
            {PROFILE.contact.eyebrow}
          </div>

          <h2
            className={`font-serif-display mt-4 font-normal leading-[0.92] tracking-[-0.04em] text-[var(--ink-primary)] ${
              compact
                ? "text-[clamp(2.5rem,7.2vw,5.4rem)]"
                : "mt-5 text-[clamp(3rem,9vw,7.4rem)]"
            }`}
          >
            {PROFILE.contact.headlineLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--ink-secondary)] sm:mt-5 sm:text-lg">
            {PROFILE.contact.supportingText}
          </p>

          <div
            className={`flex flex-col justify-between gap-6 border-b border-[var(--border-hairline)] lg:flex-row lg:items-center ${
              compact ? "mt-7 pb-8" : "mt-10 pb-12"
            }`}
          >
            <div className="flex flex-wrap items-center gap-3.5">
              <PillButton
                href={`mailto:${PROFILE.email}`}
                label="Email me"
                variant="dark"
              />
              <PillButton
                href={PROFILE.resumeUrl}
                label="Download résumé"
                variant="outline"
                external
              />
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)]"
              >
              {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copied to clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy email address</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-base font-medium text-[var(--ink-primary)] sm:text-[17px]">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:underline"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:underline"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:underline"
              >
                <span>Instagram</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <GmailButton label="Gmail" />
            </div>
          </div>
        </div>
        </Reveal>

        {/* Fluxio-inspired lower editorial footer */}
        <div
          className={`grid grid-cols-1 items-end gap-8 lg:grid-cols-12 ${
            compact ? "pt-10" : "gap-10 pt-14"
          }`}
        >
          <Reveal className="space-y-2 lg:col-span-4">
            <div className="font-serif-display text-3xl tracking-[-0.03em] text-[var(--ink-primary)]">
              {PROFILE.name}
            </div>
            <p className="text-sm text-[var(--ink-secondary)]">
              {PROFILE.positioning}
            </p>
            <p className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
              {PROFILE.statusLabel}
            </p>
          </Reveal>

          <Reveal delay={0.08} className="flex justify-center py-2 lg:col-span-4 lg:py-0">
            <div className="relative h-48 w-40 overflow-hidden opacity-90 sm:h-56 sm:w-48">
              <Image
                src={PROFILE.portraitCutout}
                alt={`${PROFILE.name} portrait`}
                fill
                sizes="(max-width: 640px) 160px, 192px"
                className="portrait-fade-mask object-contain object-bottom grayscale"
              />
            </div>
          </Reveal>

          <div className="lg:col-span-4">
            <div className="font-mono-label mb-3 text-[10px] uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
              ■ NAVIGATION
            </div>
            <nav
              aria-label="Footer Navigation"
              className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]"
            >
              {PRIMARY_NAV_ROUTES.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="font-serif-display flex items-center justify-between py-2.5 text-xl text-[var(--ink-primary)] transition-opacity hover:opacity-70"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 opacity-50" aria-hidden="true" />
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom legal & back to top bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-hairline)] pt-6 text-sm text-[var(--ink-secondary)] sm:flex-row sm:items-center">
          <div className="font-mono-label text-xs uppercase tracking-[0.12em]">
            © {currentYear} {PROFILE.name} · {PROFILE.positioning}
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--ink-primary)]"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--ink-primary)]"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--ink-primary)]"
            >
              Instagram
            </a>
            <GmailButton label="Gmail" compact />
            <a
              href="#top"
              className="inline-flex items-center gap-1 font-medium text-[var(--ink-primary)] hover:underline"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
