import { ArrowUp } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="border-t border-hairline py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center lg:px-10">
        <div>
          <p className="font-serif text-xl text-ink">
            {profile.fullName}
            <span className="text-accent">.</span>
          </p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
            © {new Date().getFullYear()} · {profile.location}
          </p>
        </div>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-ink-secondary transition-colors hover:text-accent"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  );
}
