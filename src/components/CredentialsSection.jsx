import { Award } from 'lucide-react';
import { certifications } from '../data/portfolioData';

export default function CredentialsSection() {
  return (
    <section id="credentials" className="border-t border-hairline py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              04 / Credentials
            </p>
            <h2 className="mt-3 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
              Certifications &amp; <span className="italic">training</span>
            </h2>
          </div>
          <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
            <Award className="h-4 w-4 text-accent" />
            <span>Cloud · Systems · Web</span>
          </p>
        </div>

        {/* Editorial ledger rows */}
        <div className="mt-12 divide-y divide-hairline border-y border-hairline">
          {certifications.map((cert, index) => (
            <div
              key={cert.issuer}
              className="grid grid-cols-1 items-start gap-4 py-7 transition-colors hover:bg-surface/60 sm:px-4 md:grid-cols-12 md:items-center"
            >
              <div className="flex items-center gap-3 md:col-span-4">
                <span className="font-mono text-xs text-accent">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-base font-semibold text-ink">{cert.issuer}</h3>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                    {cert.category}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 md:col-span-8 md:justify-end">
                {cert.credentials.map((credential) => (
                  <span
                    key={credential}
                    className="border border-hairline bg-surface px-3.5 py-1.5 text-xs font-medium text-ink-secondary"
                  >
                    {credential}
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
