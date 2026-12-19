import { ArchitectureFlow } from "@/components/architecture/ArchitectureFlow";
import { EvidenceHierarchyPanel } from "@/components/architecture/EvidenceHierarchyPanel";
import { ContactFooter } from "@/components/sections/ContactFooter";
import { Navbar } from "@/components/sections/Navbar";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { getEvidenceBySlug } from "@/content/evidence";
import { PROFILE } from "@/content/profile";
import { ALL_CASE_STUDIES, getCaseStudyBySlug } from "@/content/projects";
import { buildCaseStudyJsonLd } from "@/lib/seo";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return ALL_CASE_STUDIES.map((project) => ({
    slug: project.slug
  }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getCaseStudyBySlug(slug);
  if (!project) return {};

  const url = `${PROFILE.portfolioUrls.primary}/work/${project.slug}`;
  const imageUrl = `${PROFILE.portfolioUrls.primary}${project.screenshot.endsWith(".svg") ? PROFILE.secondaryPhoto : project.screenshot}`;
  return {
    title: `${project.name} — Engineering Case Study`,
    description: project.shortDescription,
    alternates: { canonical: url },
    openGraph: {
      title: `${project.name} — Engineering Case Study | ${PROFILE.name}`,
      description: project.shortDescription,
      url,
      type: "article",
      images: [
        {
          url: imageUrl,
          alt: project.screenshotAlt
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} — Engineering Case Study`,
      description: project.shortDescription,
      images: [imageUrl]
    }
  };
}

export default async function CaseStudyPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getCaseStudyBySlug(slug);
  if (!project) notFound();

  const evidence = getEvidenceBySlug(project.slug);
  const currentIdx = ALL_CASE_STUDIES.findIndex((p) => p.slug === project.slug);
  const nextProject =
    ALL_CASE_STUDIES[(currentIdx + 1) % ALL_CASE_STUDIES.length];

  const caseStudyJsonLd = buildCaseStudyJsonLd(project);
  const isSvg = project.screenshot.endsWith(".svg");

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--ink-primary)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudyJsonLd) }}
      />
      <Navbar />

      <main id="main-content" className="pb-20 pt-10 sm:pt-14">
        <article className="mx-auto max-w-[1180px] px-4 sm:px-8">
          {/* Breadcrumbs + back link */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2.5 text-sm font-medium text-[var(--ink-secondary)] sm:text-base"
          >
            <Link href="/" className="hover:text-[var(--ink-primary)]">
              Home
            </Link>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
            <Link href="/work" className="hover:text-[var(--ink-primary)]">
              Work
            </Link>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
            <span className="font-medium text-[var(--ink-primary)]">
              {project.name}
            </span>
          </nav>

          {/* Header */}
          <header className="border-b border-[var(--border-hairline)] pb-12">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Link
                  href="/work"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>All case studies</span>
                </Link>
                <span aria-hidden="true" className="text-[var(--ink-secondary)]">
                  ·
                </span>
                <SectionEyebrow
                  label={`${project.number} · ${project.category} · ${project.status}`}
                />
              </div>
              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl !== project.githubUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-dark)] px-4 py-2 text-xs font-medium text-[var(--ink-light)] hover:bg-[#232321]"
                  >
                    <span>Visit live product</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline-strong)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--ink-primary)]"
                  >
                    <span>View GitHub repository</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            <h1 className="font-serif-display mt-6 text-[clamp(2.8rem,7vw,5.4rem)] font-normal leading-[0.95] tracking-[-0.035em]">
              {project.name}
            </h1>

            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[var(--ink-secondary)] sm:text-xl">
              {project.caseStudy.overview}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-[var(--border-hairline)] pt-6 sm:grid-cols-4">
              <div>
                <div className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                  Role
                </div>
                <div className="mt-1 text-sm font-medium">{project.role}</div>
              </div>
              <div>
                <div className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                  Timeline
                </div>
                <div className="mt-1 text-sm font-medium">{project.duration}</div>
              </div>
              <div>
                <div className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                  Status
                </div>
                <div className="mt-1 text-sm font-medium">{project.status}</div>
              </div>
              <div>
                <div className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                  Primary Link
                </div>
                <div className="mt-1 text-sm font-medium break-all">
                  {project.liveUrl.replace("https://", "")}
                </div>
              </div>
            </div>
          </header>

          {/* Sanitized visual preview */}
          <div className="mt-12 overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-elevated)]">
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-4 py-2.5">
              <span className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                {project.slug === "drdo-dams"
                  ? "DRDL, DRDO HYDERABAD · PUBLIC CAMPUS ENTRANCE (NON-CLASSIFIED)"
                  : "PUBLIC INTERFACE CAPTURE"}
              </span>
              <span className="font-mono-label text-[10px] text-[var(--ink-secondary)]">
                {project.liveUrl}
              </span>
            </div>
            <div
              className={`relative w-full bg-[#111111] ${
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
                priority
                sizes="(max-width: 1180px) 100vw, 1180px"
                className={
                  project.slug === "drdo-dams"
                    ? "object-cover object-center"
                    : "object-cover object-top"
                }
              />
            </div>
          </div>

          {/* Interactive 5-tier evidence matrix (Recruiter vs Engineering Deep-Dive) */}
          {evidence && <EvidenceHierarchyPanel profile={evidence} />}

          {/* Case study structured body */}
          <div className="mt-14 space-y-16">
            {/* Problem & motivation */}
            <section className="grid grid-cols-1 gap-6 border-b border-[var(--border-hairline)] pb-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <SectionEyebrow label="PROBLEM & MOTIVATION" />
                <h2 className="font-serif-display mt-3 text-3xl tracking-[-0.02em]">
                  Why this system needed to exist.
                </h2>
              </div>
              <p className="text-base leading-relaxed text-[var(--ink-secondary)] lg:col-span-8">
                {project.caseStudy.problemMotivation}
              </p>
            </section>

            {/* Role & contributions */}
            <section className="grid grid-cols-1 gap-6 border-b border-[var(--border-hairline)] pb-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <SectionEyebrow label="MY ROLE & CONTRIBUTIONS" />
                <h2 className="sr-only">My role and engineering contributions</h2>
              </div>
              <ul className="space-y-3 text-base leading-relaxed text-[var(--ink-primary)] lg:col-span-8">
                {project.caseStudy.roleContributions.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[var(--ink-primary)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Product walkthrough */}
            <section className="border-b border-[var(--border-hairline)] pb-12">
              <SectionEyebrow label="PRODUCT WALKTHROUGH" />
              <h2 className="font-serif-display mt-3 text-3xl tracking-[-0.02em]">
                How the workflow behaves end to end.
              </h2>
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                {project.caseStudy.productWalkthrough.map((step) => (
                  <div
                    key={step.step}
                    className="border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6"
                  >
                    <span className="font-mono-label text-[10px] tracking-[0.14em] text-[var(--ink-secondary)]">
                      {step.step}
                    </span>
                    <h3 className="font-serif-display mt-2 text-2xl">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* System architecture + interactive diagram */}
            <section className="space-y-8 border-b border-[var(--border-hairline)] pb-12">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <SectionEyebrow label="SYSTEM ARCHITECTURE" />
                  <h2 className="font-serif-display mt-3 text-3xl tracking-[-0.02em]">
                    Architecture &amp; data flow.
                  </h2>
                </div>
                <p className="text-base leading-relaxed text-[var(--ink-secondary)] lg:col-span-8">
                  {project.caseStudy.systemArchitecture}
                </p>
              </div>

              <ArchitectureFlow
                title={project.diagramTitle}
                caption={project.diagramCaption}
                stages={project.architectureStages}
                headingAs="h3"
              />

              {project.slug === "drdo-dams" && (
                <div className="overflow-hidden border border-[var(--border-hairline)] bg-[#111111]">
                  <div className="border-b border-[var(--border-dark)] px-4 py-2.5">
                    <span className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--ink-light-muted)]">
                      SANITIZED REPLICA TOPOLOGY SCHEMATIC (SIMULATED DATA)
                    </span>
                  </div>
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src="/projects/drdo-topology.svg"
                      alt="Sanitized system topology diagram of DRDO DAMS showing Nginx, FastAPI, Docker Compose and a 3-node MongoDB replica set (rs0) using simulated equipment data"
                      fill
                      unoptimized
                      sizes="(max-width: 1180px) 100vw, 1180px"
                      className="object-contain"
                    />
                  </div>
                </div>
              )}
            </section>

            {/* Technical decisions */}
            <section className="border-b border-[var(--border-hairline)] pb-12">
              <SectionEyebrow label="TECHNICAL DECISIONS" />
              <h2 className="sr-only">Key technical decisions</h2>
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                {project.caseStudy.technicalDecisions.map((td) => (
                  <div
                    key={td.decision}
                    className="border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6"
                  >
                    <h3 className="text-base font-medium text-[var(--ink-primary)]">
                      {td.decision}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {td.rationale}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Challenges & trade-offs + reliability */}
            <section className="grid grid-cols-1 gap-10 border-b border-[var(--border-hairline)] pb-12 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-6">
                <SectionEyebrow label="CHALLENGES & TRADE-OFFS" />
                <h2 className="sr-only">Engineering challenges and trade-offs</h2>
                {project.caseStudy.challengesTradeoffs.map((ct) => (
                  <div
                    key={ct.challenge}
                    className="border-l-2 border-[var(--ink-primary)] pl-4"
                  >
                    <h3 className="text-sm font-medium text-[var(--ink-primary)]">
                      {ct.challenge}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {ct.tradeoff}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-5 lg:col-span-6">
                <SectionEyebrow label="RELIABILITY CONSIDERATIONS" />
                <h2 className="sr-only">Reliability considerations</h2>
                <ul className="space-y-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {project.caseStudy.reliabilityConsiderations.map((rel) => (
                    <li key={rel} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-lime)] ring-1 ring-black/40" />
                      <span>{rel}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Verified outcomes & Stack */}
            <section className="border-b border-[var(--border-hairline)] pb-12">
              <SectionEyebrow label="VERIFIED OUTCOMES & SCOPE" />
              <h2 className="sr-only">Verified outcomes and architectural scope</h2>
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
                {project.caseStudy.performanceOutcomes.map((po) => (
                  <div
                    key={po.metric}
                    className="bg-[var(--bg-dark)] p-6 text-[var(--ink-light)]"
                  >
                    <div className="font-serif-display text-2xl text-[var(--accent-lime)]">
                      {po.metric}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-light)]/85">
                      {po.note}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-label border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs text-[var(--ink-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            {/* Lessons learned & Future improvements */}
            <section className="grid grid-cols-1 gap-10 border-b border-[var(--border-hairline)] pb-12 lg:grid-cols-2">
              <div>
                <SectionEyebrow label="LESSONS LEARNED" />
                <h2 className="sr-only">Lessons learned and planned improvements</h2>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {project.caseStudy.lessonsLearned.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 bg-[var(--ink-primary)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <SectionEyebrow label="PLANNED IMPROVEMENTS" />
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {project.caseStudy.futureImprovements.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 bg-[var(--ink-primary)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Next case study cross-link */}
            {nextProject && (
              <section className="flex flex-col items-start justify-between gap-4 border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 sm:flex-row sm:items-center sm:p-8">
                <div>
                  <div className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                    NEXT CASE STUDY · {nextProject.number}
                  </div>
                  <h2 className="font-serif-display mt-1 text-2xl sm:text-3xl">
                    {nextProject.name}
                  </h2>
                  <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                    {nextProject.category}
                  </p>
                </div>
                <Link
                  href={`/work/${nextProject.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-dark)] px-5 py-2.5 text-xs font-medium text-[var(--ink-light)] hover:bg-[#232321]"
                >
                  <span>Read {nextProject.name}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </section>
            )}
          </div>
        </article>
      </main>

      <ContactFooter />
    </div>
  );
}
