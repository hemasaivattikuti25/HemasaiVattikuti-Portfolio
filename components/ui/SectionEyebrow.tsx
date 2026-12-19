interface SectionEyebrowProps {
  label: string;
  tone?: "light" | "dark";
  size?: "default" | "lg";
  className?: string;
}

export function SectionEyebrow({
  label,
  tone = "light",
  size = "default",
  className = ""
}: SectionEyebrowProps) {
  const textColor =
    tone === "dark" ? "text-[var(--ink-light-muted)]" : "text-[var(--ink-secondary)]";
  const squareColor =
    tone === "dark" ? "bg-[var(--accent-lime)]" : "bg-[var(--ink-primary)]";
  const sizeClass =
    size === "lg" ? "text-sm sm:text-base" : "text-[13px] sm:text-sm";

  return (
    <div
      className={`font-mono-label inline-flex items-center gap-2.5 font-medium uppercase tracking-[0.15em] ${sizeClass} ${textColor} ${className}`}
    >
      <span className={`inline-block h-2 w-2 shrink-0 ${squareColor}`} aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
