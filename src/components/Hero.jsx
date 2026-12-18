import { ArrowDownRight, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function Hero() {
  return (
    <section id="top" className="relative pt-12 pb-20 sm:pt-20 sm:pb-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        {/* Top editorial metadata strip */}
        <div className="animate-fade-up flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-5">
          <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
            <span className="inline-block h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            <span>{profile.availability}</span>
          </div>
          <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
            <MapPin className="h-3.5 w-3.5 text-accent" />
            <span>{profile.location}</span>
          </div>
        </div>

        {/* Asymmetric editorial hero grid */}
        <div className="mt-12 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Editorial copy column */}
          <div className="lg:col-span-8">
            <p className="animate-fade-up delay-100 font-mono text-xs uppercase tracking-[0.2em] text-accent">
              {profile.fullName}
            </p>

            <h1 className="animate-fade-up delay-100 mt-5 font-serif text-5xl leading-[1.04] tracking-tight text-ink sm:text-6xl lg:text-[4.55rem]">
              Designing <span className="italic text-accent">clear interfaces</span> &amp;
              verifying software quality through thoughtful testing.
            </h1>

            <p className="animate-fade-up delay-200 mt-7 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              {profile.summary}
            </p>

            {/* Primary actions */}
            <div className="animate-fade-up delay-300 mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition-all hover:opacity-90"
              >
                <span>Explore Selected Work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-ink/40"
              >
                <Mail className="h-4 w-4 text-ink-muted" />
                <span>{profile.email}</span>
              </a>
            </div>

            {/* Social + Quick Focus Row */}
            <div className="animate-fade-up delay-400 mt-10 flex flex-wrap items-center gap-6 border-t border-hairline pt-6 text-xs text-ink-muted">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-mono uppercase tracking-[0.14em] text-ink-secondary transition-colors hover:text-accent"
              >
                <Github className="h-4 w-4" />
                <span>GitHub / F4dee</span>
              </a>
              <span className="h-3 w-px bg-hairline" aria-hidden="true" />
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-mono uppercase tracking-[0.14em] text-ink-secondary transition-colors hover:text-accent"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <span className="hidden h-3 w-px bg-hairline sm:inline-block" aria-hidden="true" />
              <span className="font-mono uppercase tracking-[0.14em]">
                Figma · Software QA · Unit Testing · React
              </span>
            </div>
          </div>

          {/* Editorial portrait mat frame */}
          <div className="animate-fade-up delay-200 flex justify-start lg:col-span-4 lg:justify-end">
            <figure className="w-full max-w-[310px] border border-hairline bg-surface p-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              <div className="overflow-hidden border border-hairline/80 bg-white">
                <img
                  src={profile.portraitPath}
                  alt="Portrait of John Nathaniel B. Munalem"
                  className="aspect-[10/11] w-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
              <figcaption className="mt-3.5 space-y-1.5 border-t border-hairline/80 pt-3">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                  <span>FIG. 01 — PORTRAIT</span>
                  <span>CIT-U</span>
                </div>
                <p className="text-xs font-medium text-ink">{profile.role}</p>
                <p className="text-[11px] text-ink-muted">
                  BS Information Technology · {profile.expectedGrad}
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
