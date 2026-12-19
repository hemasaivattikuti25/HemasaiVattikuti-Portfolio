import { ContactFooter } from "@/components/sections/ContactFooter";
import { Navbar } from "@/components/sections/Navbar";
import { PillButton } from "@/components/ui/PillButton";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { PROFILE } from "@/content/profile";
import { ADDITIONAL_PROJECTS, ALL_CASE_STUDIES } from "@/content/projects";
import { buildWorkHubJsonLd } from "@/lib/seo";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const url = `${PROFILE.portfolioUrls.primary}/work`;

export const metadata: Metadata = {
  title: "Work & Case Studies",
  description:
    "Engineering case studies for getArole.in, Mithra Life OS, Orion Movers, DRDO DAMS, VitAp-UniOs and Projectile Simulator by Hemasai Vattikuti.",
  alternates: { canonical: url },
  openGraph: {
    title: `Work & Engineering Case Studies | ${PROFILE.name}`,
    description:
      "Detailed backend, distributed systems and applied AI product case studies by Hemasai Vattikuti.",
    url,
    siteName: PROFILE.name,
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${PROFILE.name} — ${PROFILE.positioning}`
      }
    ]
  }
};

export default function WorkPage() {
  const jsonLd = buildWorkHubJsonLd(ALL_CASE_STUDIES);

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--ink-primary)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      <main className="mx-auto max-w-[1360px] px-4 pb-24 pt-10 sm:px-8 sm:pt-14" id="main-content">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex items-center gap-2.5 text-sm font-medium text-[var(--ink-secondary)] sm:text-base"
        >
          <Link href="/" className="hover:text-[var(--ink-primary)]">
            Home
          </Link>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
          <span className="font-medium text-[var(--ink-primary)]">Work</span>
        </nav>

        <header className="border-b border-[var(--border-hairline)] pb-12">
          <SectionEyebrow
            label="ENGINEERING WORK ARCHIVE"
            className="text-sm sm:text-base tracking-[0.16em]"
          />
          <h1 className="font-serif-display mt-5 text-[clamp(2.85rem,6.4vw,5.15rem)] font-normal leading-[0.96] tracking-[-0.03em]">
            Case studies &amp; shipped systems.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--ink-secondary)] sm:text-xl">
            Four detailed architectural case studies spanning AI career discovery, local-first personal productivity, commercial service delivery and replicated MongoDB storage — plus verified open-source builds.
          </p>
        </header>

        <section className="divide-y divide-[var(--border-hairline)]">
          {ALL_CASE_STUDIES.map((project) => {
            const isSvg = project.screenshot.endsWith(".svg");
            return (
              <article
                key={project.slug}
                className="grid grid-cols-1 items-start gap-8 py-14 lg:grid-cols-12 lg:gap-12"
              >
                <Link
                  href={`/work/${project.slug}`}
                  className="group block overflow-hidden border border-[var(--border-hairline)] bg-[#111111] lg:col-span-6"
                >
                  <div
                    className={`relative w-full overflow-hidden ${
                      project.slug === "drdo-dams"
                        ? "aspect-[2/1]"
                        : project.slug === "orion-movers"
                          ? "aspect-[16/9]"
                          : "aspect-[16/10]"
                    }`}
                  >
                    <Image
                      src={project.screenshot}
                      alt={project.screenshotAlt}
                      fill
                      unoptimized={isSvg}
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.015] ${
                        project.slug === "drdo-dams" ? "object-center" : "object-top"
                      }`}
                    />
                  </div>
                </Link>

                <div className="space-y-4 lg:col-span-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                      {project.number} · {project.category} · {project.duration}
                    </span>
                    <span className="font-mono-label rounded-full border border-[var(--border-hairline-strong)] bg-[var(--bg-elevated)] px-3 py-1 text-[10px] uppercase tracking-[0.14em]">
                      {project.status}
                    </span>
                  </div>

                  <h2 className="font-serif-display text-3xl tracking-[-0.025em] sm:text-4xl">
                    {project.name}
                  </h2>

                  <p className="text-base leading-relaxed text-[var(--ink-secondary)]">
                    {project.shortDescription}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-label border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[10px] text-[var(--ink-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-3">
                    <PillButton
                      href={`/work/${project.slug}`}
                      label={`Open ${project.name} case study`}
                      variant="dark"
                    />
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline-strong)] px-4 py-2 text-xs font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-dark)] hover:text-[var(--ink-light)]"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        <section className="mt-8 border-t border-[var(--border-hairline-strong)] pt-14">
          <SectionEyebrow label="ADDITIONAL VERIFIED WORK" />
          <h2 className="font-serif-display mt-3 text-3xl tracking-[-0.02em]">
            Earlier builds &amp; hackathon systems
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {ADDITIONAL_PROJECTS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6"
              >
                <div className="space-y-3">
                  <div className="font-mono-label text-xs uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                    {item.category} · {item.duration}
                  </div>
                  <h3 className="font-serif-display text-2xl">{item.name}</h3>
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
                  <div className="font-mono-label text-xs text-[var(--ink-primary)]">
                    {item.verifiedMetric}
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-4 border-t border-[var(--border-hairline)] pt-4 text-xs font-medium">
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
            ))}
          </div>
        </section>
      </main>

      <ContactFooter />
    </div>
  );
}
