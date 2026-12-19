import { Reveal } from "@/components/motion/Reveal";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { PROFILE } from "@/content/profile";

export function EducationSection() {
  const { education } = PROFILE;

  return (
    <section
      id="education"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-primary)] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        <Reveal className="grid grid-cols-1 items-baseline gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionEyebrow label="EDUCATION" />
            <h2 className="font-serif-display mt-2.5 text-2xl tracking-[-0.02em] text-[var(--ink-primary)] sm:text-3xl">
              Academic foundation
            </h2>
          </div>

          <div className="border-t border-[var(--border-hairline)] pt-5 lg:col-span-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
              <div>
                <h3 className="text-base font-medium text-[var(--ink-primary)] sm:text-lg">
                  {education.institution}
                </h3>
                <p className="mt-0.5 text-sm text-[var(--ink-secondary)]">
                  {education.degree}
                </p>
              </div>
              <div className="font-mono-label text-xs text-[var(--ink-primary)] sm:text-right">
                <div>{education.duration}</div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {education.coursework.map((course) => (
                <span
                  key={course}
                  className="font-mono-label border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[10px] text-[var(--ink-secondary)]"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
