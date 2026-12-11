import { useState, type FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PROFILE, SOCIAL_PROFILES } from '../data/portfolioData';
import {
  hasValidationErrors,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
  type ContactSubmissionRecord,
} from '../utils/portfolioLogic';
import { ProfileIcon } from './ProfileIcons';
import { Reveal } from './Reveal';

interface ContactDockProps {
  onNotify: (message: string) => void;
}

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  message: '',
};

export function ContactDock({ onNotify }: ContactDockProps) {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submission, setSubmission] = useState<ContactSubmissionRecord | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      onNotify(`Copied ${PROFILE.email} to clipboard.`);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      onNotify(`Direct email: ${PROFILE.email}`);
    }
  };

  const handleFieldChange = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(values);
    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    const record: ContactSubmissionRecord = {
      id: `msg-${Date.now().toString(36)}`,
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
      submittedAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setErrors({});
    setSubmission(record);
    setValues(INITIAL_VALUES);
    onNotify('Message sent! Thank you for reaching out.');
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 border-t border-[var(--divider)] pt-20 pb-12 sm:pt-24 sm:pb-16"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          <div className="flex items-center gap-3 font-mono text-xs font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
            <span className="text-[var(--accent-warm)]">08</span>
            <span className="h-px w-8 bg-[var(--accent-border)]" aria-hidden="true" />
            <span>Contact</span>
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl">
            Let&apos;s build something real together.
          </h2>
        </Reveal>

        {/* Split 2-Column Layout */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Left Column: Direct Email, Location, Circular Social Buttons with Tooltips */}
          <Reveal className="flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                Open to software engineering internships, AI &amp; full-stack collaborations, cybersecurity tooling projects, and ambitious hackathon teams.
              </p>

              {/* Direct Email Card */}
              <div className="glass-card rounded-2xl p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--text-muted)] uppercase">
                        Direct Email
                      </p>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="mt-1 block font-mono text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors break-all"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    data-testid="copy-email-btn"
                    className="btn-surface inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 font-mono text-[11px] font-semibold cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Location Card */}
              <div className="glass-card rounded-2xl p-5">
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--text-muted)] uppercase">
                      Location
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                      {PROFILE.location}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-[var(--text-muted)]">
                      Symbiosis Institute of Technology, Nagpur
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Circular Social Buttons with Hover Tooltips */}
            <div className="pt-2">
              <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--text-muted)] uppercase">
                Connect Across Platforms
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3.5">
                {SOCIAL_PROFILES.map((social) => (
                  <div key={social.id} className="group relative">
                    <a
                      href={social.href}
                      target={social.external ? '_blank' : undefined}
                      rel={social.external ? 'noopener noreferrer' : undefined}
                      aria-label={social.tooltip}
                      className="social-circle inline-flex h-12 w-12 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                    >
                      <ProfileIcon id={social.id} className="h-5 w-5" />
                    </a>
                    <span
                      role="tooltip"
                      className="pointer-events-none absolute -top-10 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-lg border border-[var(--accent-border)] bg-[var(--bg-surface-solid)] px-2.5 py-1 font-mono text-[10px] font-medium text-[var(--text-primary)] opacity-0 shadow-lg transition-all duration-150 group-hover:-top-11 group-hover:opacity-100 group-focus-within:-top-11 group-focus-within:opacity-100"
                    >
                      {social.tooltip}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right Column: Dark Glassmorphic Contact Form */}
          <Reveal delay={40} className="glass-card overflow-clip rounded-2xl p-6 sm:p-8">
            {submission ? (
              <div
                data-testid="contact-confirmation"
                className="flex h-full flex-col justify-between gap-6 py-4"
              >
                <div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-extrabold text-[var(--text-primary)]">
                    Message received, {submission.name}.
                  </h3>
                  <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                    Your note has been recorded locally for dispatch to{' '}
                    <span className="font-mono text-[var(--accent)]">
                      {PROFILE.email}
                    </span>{' '}
                    at {submission.submittedAt}.
                  </p>
                  <div className="mt-5 rounded-xl border border-[var(--divider)] bg-[var(--bg-secondary)] p-4 text-xs text-[var(--text-secondary)]">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      Reply Email: {submission.email}
                    </p>
                    <p className="mt-2 leading-relaxed">{submission.message}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSubmission(null)}
                    className="btn-submit inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono text-xs font-semibold tracking-wider uppercase cursor-pointer"
                  >
                    Send Another Message
                  </button>
                  <a
                    href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                      `Portfolio Inquiry from ${submission.name}`
                    )}&body=${encodeURIComponent(submission.message)}`}
                    className="btn-surface inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono text-xs font-semibold tracking-wider uppercase"
                  >
                    Open in Mail Client
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--text-secondary)] uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(event) => handleFieldChange('name', event.target.value)}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={`mt-2 w-full rounded-xl border bg-[var(--input-bg)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-all focus:outline-none focus:ring-2 ${
                      errors.name
                        ? 'border-[var(--error-border)] focus:ring-[var(--error-ring)]'
                        : 'border-[var(--input-border)] focus:border-[var(--accent)] focus:ring-[var(--input-ring)]'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-[var(--error-text)]"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--text-secondary)] uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(event) => handleFieldChange('email', event.target.value)}
                    placeholder="you@domain.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={`mt-2 w-full rounded-xl border bg-[var(--input-bg)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-all focus:outline-none focus:ring-2 ${
                      errors.email
                        ? 'border-[var(--error-border)] focus:ring-[var(--error-ring)]'
                        : 'border-[var(--input-border)] focus:border-[var(--accent)] focus:ring-[var(--input-ring)]'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-[var(--error-text)]"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--text-secondary)] uppercase"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={values.message}
                    onChange={(event) =>
                      handleFieldChange('message', event.target.value)
                    }
                    placeholder="Tell me about the project, role, or collaboration you have in mind..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? 'contact-message-error' : undefined
                    }
                    className={`mt-2 w-full resize-y rounded-xl border bg-[var(--input-bg)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-all focus:outline-none focus:ring-2 ${
                      errors.message
                        ? 'border-[var(--error-border)] focus:ring-[var(--error-ring)]'
                        : 'border-[var(--input-border)] focus:border-[var(--accent)] focus:ring-[var(--input-ring)]'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-[var(--error-text)]"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  data-testid="contact-submit-btn"
                  className="btn-submit inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-mono text-xs font-bold tracking-[0.14em] uppercase cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </Reveal>
        </div>

        {/* Minimal Footer */}
        <footer className="mt-20 border-t border-[var(--divider)] pt-8">
          <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-base font-extrabold tracking-tight text-[var(--text-primary)]">
                {PROFILE.displayName}{' '}
                <span className="font-mono text-xs font-medium text-[var(--accent)]">
                  / {PROFILE.brand}
                </span>
              </p>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                {PROFILE.roleSubtitle} · © {new Date().getFullYear()} {PROFILE.displayName}
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              {SOCIAL_PROFILES.map((social) => (
                <a
                  key={`footer-${social.id}`}
                  href={social.href}
                  target={social.external ? '_blank' : undefined}
                  rel={social.external ? 'noopener noreferrer' : undefined}
                  aria-label={`Footer link to ${social.label}`}
                  title={social.tooltip}
                  className="social-circle inline-flex h-9 w-9 items-center justify-center rounded-full"
                >
                  <ProfileIcon id={social.id} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}
