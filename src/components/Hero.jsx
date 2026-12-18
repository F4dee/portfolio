import { ArrowUpRight, Mail } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function Hero() {
  return (
    <section id="top" className="pt-14 pb-16 sm:pt-20 sm:pb-20">
      <div className="mx-auto max-w-4xl px-6">
        <div className="flex flex-col-reverse items-start justify-between gap-8 sm:flex-row sm:items-center sm:gap-12">
          <div className="max-w-xl">
            <h1 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
              {profile.headline}
            </h1>

            <p className="mt-2 text-sm font-medium text-muted">{profile.role}</p>

            <p className="mt-5 text-[15px] leading-relaxed text-muted sm:text-base">
              {profile.intro}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-fg px-4 py-2 text-sm font-medium text-bg transition-opacity hover:opacity-85"
              >
                <Mail className="h-4 w-4" />
                <span>Email me</span>
              </a>

              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-line bg-bg px-3.5 py-2 text-sm font-medium text-fg transition-colors hover:bg-subtle"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-faint" />
              </a>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-line bg-bg px-3.5 py-2 text-sm font-medium text-fg transition-colors hover:bg-subtle"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-faint" />
              </a>
            </div>
          </div>

          <div className="shrink-0">
            <img
              src={profile.portraitPath}
              alt={profile.fullName}
              className="h-36 w-36 rounded-2xl border border-line bg-white object-cover object-top sm:h-44 sm:w-44"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
