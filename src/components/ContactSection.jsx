import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Loader2 } from 'lucide-react';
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
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (formState.botcheck) return;

    const name = formState.name.trim();
    const email = formState.email.trim();
    const message = formState.message.trim();

    if (!hasWeb3Forms) {
      const subject = encodeURIComponent(`Message from ${name || 'Portfolio Visitor'}`);
      const body = encodeURIComponent(
        `Hi John Nathaniel,\n\n${message}\n\n- ${name}${email ? ` (${email})` : ''}`
      );
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus({ type: 'success', message: 'Opened in your mail app.' });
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
          subject: `Portfolio message from ${name}`,
          from_name: name,
          replyto: email,
          email,
          message,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setFormState({ name: '', email: '', message: '', botcheck: '' });
        setStatus({ type: 'success', message: 'Sent. Thanks for reaching out!' });
      } else {
        setStatus({
          type: 'error',
          message: data.message || 'Could not send right now. Try emailing me directly.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        message: 'Network error. Please try emailing me directly.',
      });
    }
  };

  return (
    <section id="contact" className="border-t border-line py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-12 sm:gap-8">
          <div className="sm:col-span-5">
            <h2 className="text-xl font-semibold tracking-tight text-fg">Contact</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Open to UI/UX design and QA testing internships or entry-level roles. Email me
              directly or send a quick note here.
            </p>

            <div className="mt-6 space-y-3 text-sm">
              <div className="flex items-center gap-2">
                <a href={`mailto:${profile.email}`} className="font-medium text-fg hover:underline">
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1 rounded-md border border-line px-2 py-0.5 text-xs text-muted hover:bg-subtle hover:text-fg"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-col items-start gap-1.5 pt-1">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-muted hover:text-fg"
                >
                  <span>{profile.githubHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-muted hover:text-fg"
                >
                  <span>LinkedIn · {profile.linkedinLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <p className="pt-2 text-xs text-faint">{profile.location}</p>
            </div>
          </div>

          <div className="sm:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-4">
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

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-muted">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(event) =>
                      setFormState((prev) => ({ ...prev, name: event.target.value }))
                    }
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-lg border border-line bg-card px-3 py-2 text-sm text-fg placeholder:text-faint focus:border-fg focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-muted">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(event) =>
                      setFormState((prev) => ({ ...prev, email: event.target.value }))
                    }
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-lg border border-line bg-card px-3 py-2 text-sm text-fg placeholder:text-faint focus:border-fg focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-muted">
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
                  placeholder="Write a message..."
                  className="mt-1.5 w-full resize-y rounded-lg border border-line bg-card px-3 py-2 text-sm text-fg placeholder:text-faint focus:border-fg focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={status.type === 'loading'}
                  className="inline-flex items-center gap-2 rounded-lg bg-fg px-4 py-2 text-sm font-medium text-bg transition-opacity hover:opacity-85 disabled:opacity-60"
                >
                  {status.type === 'loading' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <span>{hasWeb3Forms ? 'Send message' : 'Open in mail app'}</span>
                  )}
                </button>

                {status.type === 'success' && (
                  <span className="text-xs text-muted" role="status">
                    {status.message}
                  </span>
                )}

                {status.type === 'error' && (
                  <span className="text-xs text-red-600 dark:text-red-400" role="alert">
                    {status.message}
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
