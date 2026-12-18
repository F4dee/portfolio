import { GraduationCap } from 'lucide-react';
import { education, pillars, softSkills } from '../data/portfolioData';

export default function AboutSection() {
  return (
    <section id="about" className="border-t border-hairline py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Left column — Practice & Craft */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              02 / About &amp; Practice
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
              Bridging <span className="italic">visual craft</span> with software quality.
            </h2>

            <p className="mt-6 text-base leading-relaxed text-ink-secondary">
              As a fourth-year BS Information Technology student at Cebu Institute of Technology -
              University, I combine graphic design and Figma prototyping with a growing focus on
              software QA. Designing interfaces and writing tests across web and mobile projects
              lets me spot usability friction and edge cases early so products feel clear and
              dependable.
            </p>

            {/* Three craft pillars */}
            <div className="mt-10 divide-y divide-hairline border-y border-hairline">
              {pillars.map((pillar) => (
                <div key={pillar.index} className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-4">
                  <span className="font-mono text-xs text-accent sm:col-span-2">
                    {pillar.index}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="text-base font-semibold text-ink">{pillar.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column — Education & Soft Skills */}
          <div className="space-y-10 lg:col-span-5">
            {/* Education */}
            <div className="border border-hairline bg-surface p-6 sm:p-7">
              <div className="flex items-center justify-between border-b border-hairline pb-4">
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-ink">
                  <GraduationCap className="h-4 w-4 text-accent" />
                  <span>Education</span>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  CEBU, PH
                </span>
              </div>

              <div className="mt-6 space-y-6">
                {education.map((edu) => (
                  <div key={edu.degree} className="relative pl-4 before:absolute before:top-1.5 before:bottom-1 before:left-0 before:w-px before:bg-hairline">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                        {edu.level}
                      </span>
                      <span className="font-mono text-[11px] text-ink-muted">{edu.period}</span>
                    </div>
                    <h3 className="mt-1.5 text-base font-semibold text-ink">{edu.degree}</h3>
                    <p className="text-sm font-medium text-ink-secondary">{edu.institution}</p>
                    <p className="mt-2 text-xs leading-relaxed text-ink-muted">{edu.note}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Working Style / Soft Skills */}
            <div className="border border-hairline bg-surface p-6 sm:p-7">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink">
                Working Style &amp; Strengths
              </p>
              <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                Core habits I bring to collaborative product and engineering teams.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {softSkills.map((skill) => (
                  <span
                    key={skill}
                    className="border border-hairline bg-surface-subtle px-3.5 py-1.5 text-xs font-medium text-ink-secondary"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
