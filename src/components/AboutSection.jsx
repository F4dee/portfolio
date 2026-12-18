import { certifications, education, skillGroups, softSkills } from '../data/portfolioData';

export default function AboutSection() {
  return (
    <section id="about" className="border-t border-line py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-6 space-y-14">
        {/* About */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:gap-8">
          <h2 className="text-base font-semibold text-fg sm:col-span-3">About</h2>
          <div className="space-y-3 text-sm leading-relaxed text-muted sm:col-span-9">
            <p>
              I&rsquo;m a fourth-year BS Information Technology student at Cebu Institute of
              Technology - University, expected to graduate in 2026. I started out with graphic
              design and UI/UX work in Figma, and over the past couple of years I&rsquo;ve also
              been building full-stack web and mobile projects.
            </p>
            <p>
              Right now I&rsquo;m focused on software QA alongside UI/UX design. On our capstone
              project, Hudyat, I handle the Campus Map, Routing &amp; Reports module, building the
              campus setup, Dijkstra evacuation routing, QR check-in sheets, and drill report views
              and Firestore data, plus writing unit tests for the routing, report, and campus
              services with CI on GitHub Actions.
            </p>
            <p className="pt-1 text-xs text-faint">
              Strengths: {softSkills.join(' · ')}
            </p>
          </div>
        </div>

        {/* Skills */}
        <div className="grid grid-cols-1 gap-4 border-t border-line pt-12 sm:grid-cols-12 sm:gap-8">
          <h2 className="text-base font-semibold text-fg sm:col-span-3">Skills</h2>
          <div className="grid grid-cols-1 gap-6 sm:col-span-9 sm:grid-cols-2">
            {skillGroups.map((group) => (
              <div key={group.label}>
                <h3 className="text-xs font-medium uppercase tracking-wider text-faint">
                  {group.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-fg">
                  {group.items.join(', ')}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="grid grid-cols-1 gap-4 border-t border-line pt-12 sm:grid-cols-12 sm:gap-8">
          <h2 className="text-base font-semibold text-fg sm:col-span-3">Education</h2>
          <div className="space-y-5 sm:col-span-9">
            {education.map((edu) => (
              <div
                key={edu.school}
                className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
              >
                <div>
                  <p className="text-sm font-medium text-fg">{edu.degree}</p>
                  <p className="text-sm text-muted">{edu.school}</p>
                </div>
                <span className="text-xs text-faint">{edu.period}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="grid grid-cols-1 gap-4 border-t border-line pt-12 sm:grid-cols-12 sm:gap-8">
          <h2 className="text-base font-semibold text-fg sm:col-span-3">Certifications</h2>
          <div className="space-y-4 sm:col-span-9">
            {certifications.map((cert) => (
              <div key={cert.issuer}>
                <p className="text-sm font-medium text-fg">{cert.issuer}</p>
                <p className="mt-0.5 text-sm text-muted">{cert.items}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
