import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Calendar, CheckCircle2, Loader2, MessageSquare } from 'lucide-react';
import { SERVICES, SITE_CONFIG } from '../data/siteData';
import { MagneticButton } from './MagneticButton';

interface ContactSectionProps {
  prefilledService: string;
  prefilledNote: string;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  timeline: string;
  description: string;
}

const BUDGET_OPTIONS = [
  'Under $10,000',
  '$10,000 – $25,000',
  '$25,000 – $50,000',
  '$50,000 – $100,000',
  '$100,000+',
  'Not sure yet',
];

const TIMELINE_OPTIONS = [
  'ASAP (within 1 month)',
  '1 – 3 months',
  '3 – 6 months',
  'Flexible / Exploring',
];

export function ContactSection({ prefilledService, prefilledNote }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    service: SERVICES[0].title,
    budget: '$25,000 – $50,000',
    timeline: '1 – 3 months',
    description: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (prefilledService) {
      setForm((prev) => ({ ...prev, service: prefilledService }));
    }
  }, [prefilledService]);

  useEffect(() => {
    if (prefilledNote) {
      setForm((prev) => ({
        ...prev,
        description: prev.description ? prev.description : prefilledNote,
      }));
    }
  }, [prefilledNote]);

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) next.fullName = 'Please enter your full name.';
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim()) next.email = 'Business email is required.';
    else if (!emailRe.test(form.email.trim())) next.email = 'Please enter a valid email address.';
    if (!form.description.trim() || form.description.trim().length < 15) {
      next.description = 'Tell us briefly about your project (at least 15 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    setSubmitting(true);
    const referenceId = `CB-${Date.now().toString().slice(-5)}`;

    try {
      if (SITE_CONFIG.contactApiUrl) {
        const res = await fetch(SITE_CONFIG.contactApiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...form, referenceId, submittedAt: new Date().toISOString() }),
        });
        if (!res.ok) {
          throw new Error(`Submission returned HTTP ${res.status}`);
        }
      } else {
        await new Promise((resolve) => setTimeout(resolve, 650));
        try {
          const existing = JSON.parse(
            window.localStorage.getItem('codebrilliance_enquiries') || '[]'
          );
          existing.push({ ...form, referenceId, submittedAt: new Date().toISOString() });
          window.localStorage.setItem('codebrilliance_enquiries', JSON.stringify(existing));
        } catch {
          // ignore storage restrictions
        }
      }
      setSubmittedRef(referenceId);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? `Could not send enquiry (${err.message}). Please try again or email ${SITE_CONFIG.email}.`
          : `Unable to submit right now. Please try again or email ${SITE_CONFIG.email}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setForm({
      fullName: '',
      email: '',
      phone: '',
      company: '',
      service: SERVICES[0].title,
      budget: '$25,000 – $50,000',
      timeline: '1 – 3 months',
      description: '',
    });
    setErrors({});
    setSubmitError('');
  };

  return (
    <section
      id="contact"
      className="relative w-full overflow-hidden bg-[#111113] py-16 text-[#F7F5F0]"
    >
      <div
        className="pointer-events-none absolute top-0 right-1/4 h-[420px] w-[420px] rounded-full bg-[#264BFF]/12 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full px-5 sm:px-10 lg:px-14 xl:px-20">
        <div className="grid gap-14 lg:grid-cols-12">
          {/* Left column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="font-mono text-xs text-[#8FA8FF] mb-4">
                01 / Start a Conversation
              </div>
              <h1 className="font-display text-4xl font-semibold tracking-[-0.035em] leading-[1.04] sm:text-5xl lg:text-6xl">
                Have an Idea?
                <br />
                <span className="font-serif-editorial text-[#8FA8FF]">
                  Let&apos;s Build It Together.
                </span>
              </h1>
              <p className="mt-6 max-w-md text-base leading-relaxed text-[#A1A1AA]">
                Tell us what you are building, where you are launching, and what
                matters most. We respond within two business days with clear next
                steps.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <MagneticButton
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white hover:border-[#264BFF] hover:bg-[#264BFF]"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>WhatsApp Us</span>
                </MagneticButton>
                <MagneticButton
                  href={SITE_CONFIG.scheduleMeetingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-[#264BFF] px-5 py-3 text-sm font-medium text-white hover:bg-[#1D3FE0]"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Schedule a Meeting</span>
                </MagneticButton>
              </div>
            </div>

            <div className="mt-14 space-y-4 border-t border-white/10 pt-8 text-sm">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-xs text-[#A1A1AA]">Direct Email</span>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="font-display text-lg font-medium text-white hover:text-[#8FA8FF] transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-xs text-[#A1A1AA]">Studio Desk</span>
                <span className="text-[#D4D4D8]">{SITE_CONFIG.phoneDisplay}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-xs text-[#A1A1AA]">Regions Served</span>
                <span className="text-[#D4D4D8]">{SITE_CONFIG.regions}</span>
              </div>
            </div>
          </div>

          {/* Right column: Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/10 bg-[#1A1B1F] p-6 sm:p-10 shadow-2xl">
              {submittedRef ? (
                <div className="py-10 text-center space-y-5" role="status" aria-live="polite">
                  <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#264BFF]/20 text-[#8FA8FF]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h2 className="font-display text-3xl font-semibold text-white">
                    Enquiry Received
                  </h2>
                  <p className="mx-auto max-w-md text-sm leading-relaxed text-[#A1A1AA]">
                    Thank you, <strong className="text-white">{form.fullName}</strong>.
                    Your project brief for <strong className="text-white">{form.service}</strong>{' '}
                    has been recorded under reference{' '}
                    <span className="font-mono text-[#8FA8FF]">{submittedRef}</span>.
                    {SITE_CONFIG.contactApiUrl
                      ? ' Our engineering lead will follow up at your business email within one business day.'
                      : ' Our team will review your brief and follow up at your business email.'}
                  </p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-2 inline-flex items-center justify-center rounded-lg border border-white/20 px-6 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="cb-name" className="block text-xs font-medium text-[#D4D4D8] mb-2">
                        Full Name *
                      </label>
                      <input
                        id="cb-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="Alex Morgan"
                        className="w-full rounded-xl border border-white/15 bg-[#111113] px-4 py-3 text-sm text-white placeholder-[#71717A] focus:border-[#264BFF] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-[#F97066]">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="cb-email" className="block text-xs font-medium text-[#D4D4D8] mb-2">
                        Business Email *
                      </label>
                      <input
                        id="cb-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="alex@company.com"
                        className="w-full rounded-xl border border-white/15 bg-[#111113] px-4 py-3 text-sm text-white placeholder-[#71717A] focus:border-[#264BFF] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-[#F97066]">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="cb-phone" className="block text-xs font-medium text-[#D4D4D8] mb-2">
                        Phone Number
                      </label>
                      <input
                        id="cb-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+1 (555) 000-0000"
                        className="w-full rounded-xl border border-white/15 bg-[#111113] px-4 py-3 text-sm text-white placeholder-[#71717A] focus:border-[#264BFF] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="cb-company" className="block text-xs font-medium text-[#D4D4D8] mb-2">
                        Company Name
                      </label>
                      <input
                        id="cb-company"
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        placeholder="Acme Digital Ltd"
                        className="w-full rounded-xl border border-white/15 bg-[#111113] px-4 py-3 text-sm text-white placeholder-[#71717A] focus:border-[#264BFF] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-3">
                    <div>
                      <label htmlFor="cb-service" className="block text-xs font-medium text-[#D4D4D8] mb-2">
                        Service Required
                      </label>
                      <select
                        id="cb-service"
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className="w-full rounded-xl border border-white/15 bg-[#111113] px-3.5 py-3 text-sm text-white focus:border-[#264BFF] focus:outline-none"
                      >
                        {SERVICES.map((svc) => (
                          <option key={svc.id} value={svc.title}>
                            {svc.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="cb-budget" className="block text-xs font-medium text-[#D4D4D8] mb-2">
                        Estimated Budget
                      </label>
                      <select
                        id="cb-budget"
                        value={form.budget}
                        onChange={(e) => setForm({ ...form, budget: e.target.value })}
                        className="w-full rounded-xl border border-white/15 bg-[#111113] px-3.5 py-3 text-sm text-white focus:border-[#264BFF] focus:outline-none"
                      >
                        {BUDGET_OPTIONS.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="cb-timeline" className="block text-xs font-medium text-[#D4D4D8] mb-2">
                        Project Timeline
                      </label>
                      <select
                        id="cb-timeline"
                        value={form.timeline}
                        onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                        className="w-full rounded-xl border border-white/15 bg-[#111113] px-3.5 py-3 text-sm text-white focus:border-[#264BFF] focus:outline-none"
                      >
                        {TIMELINE_OPTIONS.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="cb-desc" className="block text-xs font-medium text-[#D4D4D8] mb-2">
                      Project Description *
                    </label>
                    <textarea
                      id="cb-desc"
                      rows={4}
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                      placeholder="Briefly describe your goals, target users, required integrations, or key milestones..."
                      className="w-full rounded-xl border border-white/15 bg-[#111113] px-4 py-3 text-sm text-white placeholder-[#71717A] focus:border-[#264BFF] focus:outline-none resize-y"
                    />
                    {errors.description && (
                      <p className="mt-1.5 text-xs text-[#F97066]">{errors.description}</p>
                    )}
                  </div>

                  {submitError && (
                    <p className="text-sm text-[#F97066]" role="alert">
                      {submitError}
                    </p>
                  )}

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-xs text-[#A1A1AA]">
                      Protected under NDA on request.
                    </span>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#264BFF] px-7 py-3.5 text-sm font-medium text-white transition-all hover:bg-[#1D3FE0] disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Enquiry</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
