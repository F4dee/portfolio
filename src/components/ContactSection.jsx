import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '', botcheck: '' });
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const hasWeb3Forms = Boolean(profile.web3formsAccessKey?.trim());

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Honeypot spam guard
    if (formState.botcheck) return;

    const name = formState.name.trim();
    const email = formState.email.trim();
    const message = formState.message.trim();

    if (!hasWeb3Forms) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name || 'Visitor'}`);
      const body = encodeURIComponent(
        `Hi John Nathaniel,\n\n${message}\n\nBest regards,\n${name}${email ? `\n(${email})` : ''}`
      );
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus({ type: 'success', message: 'Draft ready in your email client.' });
      return;
    }

    setStatus({ type: 'loading', message: '' });

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: profile.web3formsAccessKey.trim(),
          subject: `Portfolio Inquiry from ${name}`,
          from_name: name,
          replyto: email,
          email,
          message,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setFormState({ name: '', email: '', message: '', botcheck: '' });
        setStatus({
          type: 'success',
          message: 'Message sent! I will get back to you soon.',
        });
      } else {
        setStatus({
          type: 'error',
          message: data.message || 'Could not send message. Please email me directly.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        message: 'Network error. Please try again or email me directly.',
      });
    }
  };

  return (
    <section id="contact" className="border-t border-hairline py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Left editorial call-to-action */}
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              05 / Contact
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
              Let&rsquo;s build something <span className="italic text-accent">thoughtful</span>{' '}
              together.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-ink-secondary sm:text-base">
              I&rsquo;m currently open to UI/UX design and software QA tester internships,
              entry-level roles, and collaborative product projects.
            </p>

            {/* Direct contact card */}
            <div className="mt-8 space-y-4 border-t border-hairline pt-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border border-hairline bg-surface p-4">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-accent" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                      Email
                    </p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-sm font-medium text-ink hover:text-accent"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-paper px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-ink-secondary transition-colors hover:border-ink/40 hover:text-ink"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-accent" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between border border-hairline bg-surface p-4 transition-colors hover:border-ink/40"
                >
                  <div className="flex items-center gap-3">
                    <Github className="h-4 w-4 text-ink-muted transition-colors group-hover:text-accent" />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                        GitHub
                      </p>
                      <p className="text-sm font-medium text-ink">{profile.githubHandle}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                </a>

                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between border border-hairline bg-surface p-4 transition-colors hover:border-ink/40"
                >
                  <div className="flex items-center gap-3">
                    <Linkedin className="h-4 w-4 text-ink-muted transition-colors group-hover:text-accent" />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                        LinkedIn
                      </p>
                      <p className="text-sm font-medium text-ink">John Nathaniel</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                </a>
              </div>

              <div className="flex items-center gap-2 pt-2 font-mono text-xs text-ink-muted">
                <MapPin className="h-3.5 w-3.5 text-accent" />
                <span>Based in {profile.location}</span>
              </div>
            </div>
          </div>

          {/* Right minimalist message composer */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="border border-hairline bg-surface p-6 sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-hairline pb-4">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink">
                  Send a Message
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  {hasWeb3Forms ? 'DIRECT INBOX' : 'DIRECT MAIL'}
                </span>
              </div>

              {/* Hidden anti-spam honeypot */}
              <input
                type="text"
                name="botcheck"
                tabIndex={-1}
                autoComplete="off"
                value={formState.botcheck}
                onChange={(event) =>
                  setFormState((prev) => ({ ...prev, botcheck: event.target.value }))
                }
                className="hidden"
                aria-hidden="true"
              />

              <div className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(event) =>
                      setFormState((prev) => ({ ...prev, name: event.target.value }))
                    }
                    placeholder="Alex Rivera"
                    className="mt-2 w-full border border-hairline bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(event) =>
                      setFormState((prev) => ({ ...prev, email: event.target.value }))
                    }
                    placeholder="alex@company.com"
                    className="mt-2 w-full border border-hairline bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(event) =>
                      setFormState((prev) => ({ ...prev, message: event.target.value }))
                    }
                    placeholder="Tell me about the role, project, or collaboration you have in mind..."
                    className="mt-2 w-full resize-y border border-hairline bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-accent focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    disabled={status.type === 'loading'}
                    className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-paper transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status.type === 'loading' ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-3.5 w-3.5" />
                        <span>{hasWeb3Forms ? 'Send Message' : 'Open in Mail App'}</span>
                      </>
                    )}
                  </button>

                  {status.type === 'success' && (
                    <span className="font-mono text-[11px] text-accent" role="status">
                      {status.message}
                    </span>
                  )}

                  {status.type === 'error' && (
                    <span className="font-mono text-[11px] text-red-600 dark:text-red-400" role="alert">
                      {status.message}
                    </span>
                  )}
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
