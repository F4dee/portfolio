import { skillGroups } from '../data/portfolioData';

export default function SkillsSection() {
  return (
    <section id="skills" className="border-t border-hairline py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            03 / Capabilities
          </p>
          <h2 className="mt-3 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
            Technical <span className="italic">toolkit</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
            Languages, frameworks, cloud platforms, and design tools I use to move projects from
            wireframe to production.
          </p>
        </div>

        {/* Editorial index grid */}
        <div className="mt-12 grid grid-cols-1 border-t border-l border-hairline sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="group border-r border-b border-hairline bg-surface p-6 transition-colors duration-200 hover:bg-surface-subtle/60 sm:p-7"
            >
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em]">
                <span className="text-accent">{group.index}</span>
                <span className="text-ink-muted">{group.items.length} Tools</span>
              </div>

              <h3 className="mt-4 font-serif text-2xl text-ink">{group.category}</h3>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="border border-hairline bg-paper px-3 py-1.5 text-xs font-medium text-ink-secondary transition-colors group-hover:border-ink/25 group-hover:text-ink"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
