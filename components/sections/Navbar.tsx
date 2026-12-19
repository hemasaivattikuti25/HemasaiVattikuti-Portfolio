"use client";

import { GmailButton } from "@/components/ui/GmailButton";
import { PROFILE } from "@/content/profile";
import { PRIMARY_NAV_ROUTES } from "@/lib/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? "border-b border-[var(--border-hairline)] bg-[#F5F3EE]/92 backdrop-blur-md"
          : "bg-[#F5F3EE]/80 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between px-4 sm:h-20 sm:px-8">
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="font-serif-display text-xl font-normal tracking-[-0.03em] text-[var(--ink-primary)] transition-opacity hover:opacity-75 sm:text-2xl"
          >
            {PROFILE.wordmark}
          </Link>

          <div className="hidden items-center gap-2 lg:flex">
            <span
              className="status-dot-pulse h-2 w-2 rounded-full bg-[var(--accent-lime)] ring-1 ring-[var(--ink-primary)]/40"
              aria-hidden="true"
            />
            <span className="font-mono-label text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink-secondary)]">
              {PROFILE.statusLabel}
            </span>
          </div>
        </div>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {PRIMARY_NAV_ROUTES.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href === "/work" && pathname.startsWith("/work/"));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[13px] font-medium tracking-[-0.01em] transition-colors ${
                  isActive
                    ? "text-[var(--ink-primary)] underline underline-offset-4"
                    : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline-strong)] bg-[var(--bg-elevated)] py-1.5 pl-4 pr-2 text-[13px] font-medium text-[var(--ink-primary)] transition-all hover:border-[var(--ink-primary)] hover:bg-[var(--bg-dark)] hover:text-[var(--ink-light)]"
          >
            <span>Résumé</span>
            <span
              className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--bg-dark)] text-[var(--ink-light)] transition-colors group-hover:bg-[var(--accent-lime)] group-hover:text-[var(--accent-lime-ink)]"
              aria-hidden="true"
            >
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </a>
        </nav>

        <div className="flex items-center gap-2.5 md:hidden">
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[38px] items-center rounded-full bg-[var(--bg-dark)] px-4 py-2 text-xs font-medium text-[var(--ink-light)]"
          >
            Résumé
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-hairline-strong)] bg-[var(--bg-elevated)] text-[var(--ink-primary)]"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Responsive mobile drawer */}
      <div
        id="mobile-navigation-drawer"
        className={`overflow-hidden border-t border-[var(--border-hairline)] bg-[var(--bg-primary)] transition-all duration-300 md:hidden ${
          menuOpen ? "max-h-[520px] opacity-100" : "pointer-events-none max-h-0 border-t-0 opacity-0"
        }`}
      >
        <div className="mx-auto max-w-[1360px] space-y-1 px-4 py-5">
          <div className="mb-3 flex items-center gap-2 border-b border-[var(--border-hairline)] pb-3">
            <span
              className="status-dot-pulse h-2 w-2 rounded-full bg-[var(--accent-lime)] ring-1 ring-[var(--ink-primary)]/40"
              aria-hidden="true"
            />
            <span className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
              {PROFILE.statusLabel}
            </span>
          </div>

          {PRIMARY_NAV_ROUTES.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block border-b border-[var(--border-hairline)] py-3 text-base font-medium text-[var(--ink-primary)]"
            >
              {item.label}
            </Link>
          ))}

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-4 text-sm font-medium text-[var(--ink-secondary)]">
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
            <a href={PROFILE.instagram} target="_blank" rel="noopener noreferrer">
              Instagram ↗
            </a>
            <GmailButton label="Gmail" compact />
          </div>
        </div>
      </div>
    </header>
  );
}
