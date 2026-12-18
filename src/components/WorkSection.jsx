import { useState, useEffect } from 'react';
import { ArrowUpRight, X, CheckCircle2, Layers, Github } from 'lucide-react';
import { projects } from '../data/portfolioData';
import ProjectVisual from './ProjectVisual';

const categories = ['All', 'Web & Mobile', 'Full-Stack'];

export default function WorkSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedProject(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="work" className="border-t border-hairline py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              01 / Selected Work
            </p>
            <h2 className="mt-3 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
              Featured <span className="italic">projects</span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter projects">
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-1.5 font-mono text-xs uppercase tracking-[0.12em] transition-colors ${
                    isActive
                      ? 'bg-ink text-paper'
                      : 'border border-hairline bg-surface text-ink-secondary hover:border-ink/40 hover:text-ink'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial 2-column project grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col border border-hairline bg-surface transition-all duration-300 hover:border-ink/35"
            >
              <ProjectVisual projectId={project.id} />

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                  <span>
                    {project.number} · {project.badge}
                  </span>
                  <span>{project.year}</span>
                </div>

                <h3 className="mt-3 font-serif text-3xl tracking-tight text-ink transition-colors group-hover:text-accent">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-ink-secondary">{project.subtitle}</p>

                <p className="mt-4 text-sm leading-relaxed text-ink-secondary">{project.summary}</p>

                <ul className="mt-5 space-y-2 border-t border-hairline/80 pt-4 text-xs leading-relaxed text-ink-secondary">
                  {project.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech tags */}
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 5).map((tag) => (
                    <span
                      key={tag}
                      className="border border-hairline bg-surface-subtle px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-ink-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Footer action */}
                <div className="mt-7 flex items-center justify-between border-t border-hairline pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:text-accent"
                  >
                    <span>Case Study Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-muted transition-colors hover:text-ink"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs sm:p-6"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-hairline bg-paper shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-hairline bg-paper/95 px-6 py-4 backdrop-blur-sm">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                PROJECT {selectedProject.number} · {selectedProject.year}
              </span>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-surface text-ink-secondary transition-colors hover:text-ink"
                aria-label="Close project details"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <ProjectVisual projectId={selectedProject.id} />

            <div className="p-6 sm:p-8">
              <h3 id="modal-project-title" className="font-serif text-4xl text-ink">
                {selectedProject.title}
              </h3>
              <p className="mt-1 text-base font-medium text-ink-secondary">
                {selectedProject.subtitle}
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 border-y border-hairline py-4 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                    Role
                  </p>
                  <p className="mt-1 text-sm text-ink">{selectedProject.role}</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                    Context
                  </p>
                  <p className="mt-1 text-sm text-ink">{selectedProject.organization}</p>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                  Key Contributions &amp; Engineering Highlights
                </h4>
                <ul className="mt-3 space-y-3">
                  {selectedProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border border-hairline bg-surface p-4">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                  <Layers className="h-3.5 w-3.5" />
                  <span>Architectural Approach</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {selectedProject.architectureNote}
                </p>
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                  Technologies Used
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selectedProject.tech.map((tag) => (
                    <span
                      key={tag}
                      className="border border-hairline bg-surface px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-ink-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-5">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-paper transition-opacity hover:opacity-90"
                >
                  <Github className="h-4 w-4" />
                  <span>Explore on GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted transition-colors hover:text-ink"
                >
                  Close [ESC]
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
