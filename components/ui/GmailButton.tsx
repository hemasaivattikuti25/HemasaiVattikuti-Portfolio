"use client";

import { PROFILE } from "@/content/profile";
import { ArrowUpRight, Check, Copy, Mail, X } from "lucide-react";
import { useState } from "react";

interface GmailButtonProps {
  label?: string;
  className?: string;
  compact?: boolean;
}

export function GmailButton({
  label = "Gmail",
  className = "",
  compact = false
}: GmailButtonProps) {
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleReveal = async () => {
    setRevealed(true);
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleCopyOnly = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  if (!revealed) {
    return (
      <button
        type="button"
        onClick={handleReveal}
        aria-expanded={false}
        className={`inline-flex items-center gap-1.5 transition-colors hover:text-[var(--ink-primary)] ${className}`}
      >
        <span>{label}</span>
        <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      </button>
    );
  }

  return (
    <span
      role="group"
      aria-label="Direct Gmail address and actions"
      className={`inline-flex max-w-full flex-wrap items-center gap-2 rounded-2xl border border-[var(--border-hairline-strong)] bg-[var(--bg-elevated)] px-3 py-1.5 text-[var(--ink-primary)] ${
        compact ? "text-xs" : "text-sm"
      }`}
    >
      <span className="inline-flex min-w-0 max-w-full items-center gap-1.5">
        <Mail className="h-3.5 w-3.5 shrink-0 text-[var(--ink-secondary)]" aria-hidden="true" />
        <a
          href={`mailto:${PROFILE.email}`}
          className={`font-mono-label break-all font-medium underline underline-offset-4 hover:opacity-75 ${
            compact ? "text-[11.5px]" : "text-[11.5px] sm:text-[13px]"
          }`}
        >
          {PROFILE.email}
        </a>
      </span>
      <span className="inline-flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={handleCopyOnly}
          aria-label="Copy email address"
          className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-dark)] hover:text-[var(--ink-light)]"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
        <a
          href={`https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(PROFILE.email)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-0.5 rounded-full bg-[var(--bg-dark)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--ink-light)] hover:opacity-85"
        >
          <span>Open Gmail</span>
          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
        </a>
        <button
          type="button"
          onClick={() => setRevealed(false)}
          aria-label="Hide email address"
          className="inline-flex h-5 w-5 items-center justify-center rounded-full text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </span>
    </span>
  );
}
