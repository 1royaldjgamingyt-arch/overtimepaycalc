import { FormEvent, memo, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Info,
  Mail,
  RotateCcw,
} from 'lucide-react';
import { PageShell } from '../components/PageShell';
import { AppRoute } from '../types/routes';
import {
  ContactFormErrors,
  ContactFormValues,
  INITIAL_CONTACT_VALUES,
  formatContactMessageText,
  validateContactForm,
} from '../utils/contactValidation';

interface PageProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

const CONFIGURED_CONTACT_EMAIL = (import.meta.env.VITE_CONTACT_EMAIL ?? '').trim();
const SUBJECT_TOPICS = [
  'Calculator Question',
  'Report a Formula Issue',
  'Privacy or Policy Inquiry',
  'General Feedback',
];

function ContactPageComponent({ onNavigate }: PageProps) {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_CONTACT_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [touched, setTouched] = useState<Record<keyof ContactFormValues, boolean>>({
    name: false,
    email: false,
    subject: false,
    message: false,
  });
  const [submitState, setSubmitState] = useState<'idle' | 'error' | 'prepared'>('idle');
  const [copiedMessage, setCopiedMessage] = useState(false);

  const handleFieldChange = (field: keyof ContactFormValues, nextVal: string) => {
    const nextValues = { ...values, [field]: nextVal };
    setValues(nextValues);
    if (touched[field] || submitState === 'error') {
      setErrors(validateContactForm(nextValues));
    }
    if (submitState === 'prepared') {
      setSubmitState('idle');
    }
  };

  const handleBlur = (field: keyof ContactFormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validateContactForm(values));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateContactForm(values);
    setTouched({ name: true, email: true, subject: true, message: true });
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmitState('error');
      return;
    }

    setSubmitState('prepared');
  };

  const handleReset = () => {
    setValues(INITIAL_CONTACT_VALUES);
    setErrors({});
    setTouched({ name: false, email: false, subject: false, message: false });
    setSubmitState('idle');
    setCopiedMessage(false);
  };

  const handleCopyMessage = async () => {
    const formatted = formatContactMessageText(values);
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(formatted);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = formatted;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2400);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = formatted;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2400);
    }
  };

  const mailtoHref = CONFIGURED_CONTACT_EMAIL
    ? `mailto:${encodeURIComponent(CONFIGURED_CONTACT_EMAIL)}?subject=${encodeURIComponent(
        `[OvertimePayCalc] ${values.subject.trim()}`,
      )}&body=${encodeURIComponent(
        `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`,
      )}`
    : null;

  const errorCount = Object.keys(errors).length;

  return (
    <PageShell
      kicker="Get in Touch"
      title="Contact Us"
      lead="Have feedback on OvertimePayCalc, spotted a calculation detail to review, or have a policy question? Validate and prepare your message below."
      breadcrumbLabel="Contact Us"
      onNavigate={onNavigate}
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left: Validated Contact Form */}
        <section
          aria-labelledby="contact-form-heading"
          className="lg:col-span-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7"
        >
          <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <h2
                id="contact-form-heading"
                className="font-display text-lg font-semibold text-navy-900"
              >
                Send an Inquiry
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                All fields are required. Please do not include sensitive payroll or SSN details.
              </p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-navy-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear Form</span>
            </button>
          </div>

          {/* Validation Error Summary */}
          {submitState === 'error' && errorCount > 0 && (
            <div
              role="alert"
              className="mt-5 rounded-lg border border-red-200 bg-red-50/80 p-4 text-sm text-red-800"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-red-900">
                    Please fix {errorCount} {errorCount === 1 ? 'field' : 'fields'} before
                    continuing.
                  </p>
                  <p className="mt-0.5 text-xs text-red-700">
                    Review the highlighted fields below and submit again.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Honest Non-Backend Submission Feedback */}
          {submitState === 'prepared' && (
            <div
              role="status"
              aria-live="polite"
              className={`mt-5 rounded-lg border p-4 text-sm ${
                CONFIGURED_CONTACT_EMAIL
                  ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
                  : 'border-amber-200 bg-amber-50/80 text-amber-950'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {CONFIGURED_CONTACT_EMAIL ? (
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                ) : (
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                )}
                <div className="space-y-2.5 flex-1">
                  {CONFIGURED_CONTACT_EMAIL ? (
                    <>
                      <p className="font-semibold text-emerald-950">
                        Inquiry validated and ready to send via your email app
                      </p>
                      <p className="text-xs leading-relaxed text-emerald-900">
                        OvertimePayCalc does not transmit form submissions through a server-side
                        mail backend. Use the button below to open your email client pre-addressed
                        to <span className="font-mono font-semibold">{CONFIGURED_CONTACT_EMAIL}</span>,
                        or copy your formatted message.
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="font-semibold text-amber-950">
                        Form validated — message was not sent (contact email not configured)
                      </p>
                      <p className="text-xs leading-relaxed text-amber-900">
                        OvertimePayCalc currently runs without a mail delivery backend and no live
                        destination email address has been configured yet (
                        <code className="font-mono font-semibold">VITE_CONTACT_EMAIL</code> is
                        empty). Your inquiry has <strong>not</strong> been delivered. You can copy
                        your validated message below for your records.
                      </p>
                    </>
                  )}

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    {mailtoHref && (
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-navy-800 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open in Email App</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-navy-900 transition-colors hover:bg-slate-50 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      {copiedMessage ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                          <span className="text-emerald-700">Message Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
                          <span>Copy Formatted Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            {/* Name & Email */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-slate-800"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={(e) => handleFieldChange('name', e.target.value)}
                  onBlur={() => handleBlur('name')}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className={`mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-navy-900 transition-colors focus:outline-none focus:ring-2 ${
                    errors.name
                      ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                      : 'border-slate-300 focus:border-blue-600 focus:ring-blue-100'
                  }`}
                />
                {errors.name && (
                  <p
                    id="contact-name-error"
                    className="mt-1.5 flex items-start gap-1.5 text-xs text-red-600"
                  >
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-slate-800"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={(e) => handleFieldChange('email', e.target.value)}
                  onBlur={() => handleBlur('email')}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className={`mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-navy-900 transition-colors focus:outline-none focus:ring-2 ${
                    errors.email
                      ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                      : 'border-slate-300 focus:border-blue-600 focus:ring-blue-100'
                  }`}
                />
                {errors.email && (
                  <p
                    id="contact-email-error"
                    className="mt-1.5 flex items-start gap-1.5 text-xs text-red-600"
                  >
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Subject */}
            <div>
              <label
                htmlFor="contact-subject"
                className="block text-sm font-medium text-slate-800"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={values.subject}
                onChange={(e) => handleFieldChange('subject', e.target.value)}
                onBlur={() => handleBlur('subject')}
                placeholder="How can we help?"
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                className={`mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-navy-900 transition-colors focus:outline-none focus:ring-2 ${
                  errors.subject
                    ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                    : 'border-slate-300 focus:border-blue-600 focus:ring-blue-100'
                }`}
              />
              <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                <span className="text-slate-500">Quick topics:</span>
                {SUBJECT_TOPICS.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => handleFieldChange('subject', topic)}
                    className="text-blue-700 hover:text-blue-800 hover:underline underline-offset-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                  >
                    {topic}
                  </button>
                ))}
              </div>
              {errors.subject && (
                <p
                  id="contact-subject-error"
                  className="mt-1.5 flex items-start gap-1.5 text-xs text-red-600"
                >
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.subject}</span>
                </p>
              )}
            </div>

            {/* Message */}
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-slate-800"
                >
                  Message
                </label>
                <span className="font-mono text-xs tabular-nums text-slate-400">
                  {values.message.length} / 2000
                </span>
              </div>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={values.message}
                onChange={(e) => handleFieldChange('message', e.target.value)}
                onBlur={() => handleBlur('message')}
                placeholder="Describe your question, calculation scenario, or feedback..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className={`mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm leading-relaxed text-navy-900 transition-colors focus:outline-none focus:ring-2 ${
                  errors.message
                    ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                    : 'border-slate-300 focus:border-blue-600 focus:ring-blue-100'
                }`}
              />
              {errors.message && (
                <p
                  id="contact-message-error"
                  className="mt-1.5 flex items-start gap-1.5 text-xs text-red-600"
                >
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.message}</span>
                </p>
              )}
            </div>

            <div className="pt-1">
              <button
                type="submit"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-800 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>
                  {CONFIGURED_CONTACT_EMAIL
                    ? 'Validate & Prepare Email'
                    : 'Validate Inquiry'}
                </span>
              </button>
            </div>
          </form>
        </section>

        {/* Right: Transparent Contact Channel & Scope Info */}
        <aside
          aria-labelledby="contact-details-heading"
          className="lg:col-span-4 space-y-5"
        >
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-6">
            <h2
              id="contact-details-heading"
              className="font-display text-base font-semibold text-navy-900"
            >
              Contact Channel Status
            </h2>
            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className="text-xs font-medium text-slate-500">Support Email</dt>
                <dd className="mt-1 font-mono text-xs text-navy-900 break-all">
                  {CONFIGURED_CONTACT_EMAIL ? (
                    <a
                      href={`mailto:${CONFIGURED_CONTACT_EMAIL}`}
                      className="text-blue-700 underline underline-offset-4 hover:text-blue-800"
                    >
                      {CONFIGURED_CONTACT_EMAIL}
                    </a>
                  ) : (
                    <span className="text-slate-600">
                      [Configurable placeholder — set VITE_CONTACT_EMAIL when a real support
                      address is ready]
                    </span>
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">Delivery Mode</dt>
                <dd className="mt-1 text-xs leading-relaxed text-slate-600">
                  Client-side validation only. No automated server inbox is connected; messages are
                  never silently discarded or falsely marked as delivered.
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="font-display text-base font-semibold text-navy-900">
              Before You Write
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              OvertimePayCalc cannot provide individual legal, tax, or HR payroll rulings. For
              official overtime eligibility or wage disputes, contact your employer&apos;s payroll
              department, the U.S. Department of Labor Wage and Hour Division, or your state labor
              agency.
            </p>
            <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-3 text-xs">
              <a
                href="/disclaimer"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/disclaimer');
                }}
                className="font-medium text-blue-700 hover:underline underline-offset-4"
              >
                Read the full Disclaimer
              </a>
              <a
                href="/privacy-policy"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/privacy-policy');
                }}
                className="font-medium text-blue-700 hover:underline underline-offset-4"
              >
                Review our Privacy Policy
              </a>
            </div>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}

export const ContactPage = memo(ContactPageComponent);
export default ContactPage;
