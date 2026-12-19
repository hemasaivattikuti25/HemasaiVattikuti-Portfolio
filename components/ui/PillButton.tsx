import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface PillButtonProps {
  href: string;
  label: string;
  variant?: "dark" | "outline" | "light";
  external?: boolean;
  download?: boolean;
  className?: string;
}

export function PillButton({
  href,
  label,
  variant = "dark",
  external = false,
  download = false,
  className = ""
}: PillButtonProps) {
  const base =
    "group inline-flex items-center gap-3 rounded-full py-1.5 pl-2 pr-5 text-[13px] font-medium tracking-[-0.01em] transition-all duration-300 active:scale-[0.97]";

  const styles = {
    dark: "bg-[var(--bg-dark)] text-[var(--ink-light)] hover:bg-[#232321]",
    outline:
      "border border-[var(--border-hairline-strong)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] hover:border-[var(--ink-primary)] hover:bg-white",
    light: "bg-[var(--ink-light)] text-[var(--ink-primary)] hover:bg-[var(--accent-lime)]"
  }[variant];

  const badgeStyles = {
    dark: "bg-[var(--ink-light)] text-[var(--ink-primary)] group-hover:bg-[var(--accent-lime)]",
    outline: "bg-[var(--bg-dark)] text-[var(--ink-light)] group-hover:translate-x-0.5",
    light: "bg-[var(--bg-dark)] text-[var(--ink-light)]"
  }[variant];

  const content = (
    <>
      <span
        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${badgeStyles}`}
        aria-hidden="true"
      >
        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
      </span>
      <span>{label}</span>
    </>
  );

  if (external || download || href.startsWith("http") || href.startsWith("mailto:") || href.endsWith(".pdf")) {
    return (
      <a
        href={href}
        target={external || href.startsWith("http") || href.endsWith(".pdf") ? "_blank" : undefined}
        rel={external || href.startsWith("http") || href.endsWith(".pdf") ? "noopener noreferrer" : undefined}
        download={download || undefined}
        className={`${base} ${styles} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {content}
    </Link>
  );
}
