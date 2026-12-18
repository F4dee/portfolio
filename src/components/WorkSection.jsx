import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data/portfolioData';

const filters = ['All', 'Web & Mobile', 'Web'];

export default function WorkSection() {
  const [activeFilter, setActiveFilter] = useState('All');

  const visibleProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="border-t border-line py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-fg">Projects</h2>
            <p className="mt-1 text-sm text-muted">
              Academic, capstone, and team projects I&rsquo;ve designed, built, and tested.
            </p>
          </div>

          <div className="flex items-center gap-1.5" role="tablist" aria-label="Filter projects">
            {filters.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-fg text-bg'
                      : 'text-muted hover:bg-subtle hover:text-fg'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 space-y-5">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="rounded-xl border border-line bg-card/85 p-6 backdrop-blur-[2px] transition-colors hover:border-faint/50"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="text-base font-semibold text-fg">
                    {project.title}
                    <span className="font-normal text-muted"> — {project.subtitle}</span>
                  </h3>
                </div>

                <div className="flex items-center gap-3 text-xs text-faint">
                  <span>{project.tag}</span>
                  <span>·</span>
                  <span>{project.year}</span>
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-muted">{project.summary}</p>

              <ul className="mt-4 space-y-1.5 text-sm text-muted">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-faint" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-line/80 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-subtle px-2.5 py-1 text-xs text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-fg hover:underline"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-faint" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
