import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_INFO, SERVICES } from '../data/ledgerline';
import {
  buildWhatsAppUrl,
  createInquiryReference,
  validateConsultationForm,
  type ConsultationFormErrors,
  type ConsultationFormInput,
} from '../utils/compliance';

interface SubmittedInquiry {
  reference: string;
  fullName: string;
  phone: string;
  service: string;
  message: string;
  submittedAt: string;
}

interface ContactSectionProps {
  prefillService: string;
  prefillMessage: string;
  prefillEntity: string;
  prefillNonce: number;
}

const STORAGE_KEY = 'ledgerline_last_inquiry_v1';

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  'Payroll & Financial Advisory',
  'General Consultation',
];

const ENTITY_FORM_OPTIONS = [
  'Sole Proprietorship',
  'Partnership Firm',
  'LLP',
  'OPC',
  'Private Limited',
  'Not Yet Incorporated',
];

export function ContactSection({
  prefillService,
  prefillMessage,
  prefillEntity,
  prefillNonce,
}: ContactSectionProps) {
  const [form, setForm] = useState<ConsultationFormInput>({
    fullName: '',
    email: '',
    phone: '',
    service: 'GST Services',
    entityType: 'Private Limited',
    message: '',
  });
  const [errors, setErrors] = useState<ConsultationFormErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedInquiry | null>(null);
  const [recentSaved, setRecentSaved] = useState<SubmittedInquiry | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SubmittedInquiry;
        if (parsed?.reference && parsed?.fullName) {
          setRecentSaved(parsed);
        }
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    if (prefillNonce === 0) return;
    setSubmitted(null);
    setErrors({});
    setForm((prev) => ({
      ...prev,
      service: prefillService || prev.service,
      entityType: prefillEntity || prev.entityType,
      message: prefillMessage || prev.message,
    }));
  }, [prefillService, prefillMessage, prefillEntity, prefillNonce]);

  const updateField = <K extends keyof ConsultationFormInput>(
    field: K,
    value: ConsultationFormInput[K]
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateConsultationForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const record: SubmittedInquiry = {
      reference: createInquiryReference(Date.now()),
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      service: form.service,
      message: form.message.trim(),
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage quota issues
    }

    setSubmitted(record);
    setRecentSaved(record);
  };

  const handleReset = () => {
    setSubmitted(null);
    setErrors({});
    setForm({
      fullName: '',
      email: '',
      phone: '',
      service: 'GST Services',
      entityType: 'Private Limited',
      message: '',
    });
  };

  const whatsappDirectUrl = buildWhatsAppUrl(
    COMPANY_INFO.phoneIntl,
    'Hello Ledgerline, I would like to book a consultation.'
  );

  return (
    <section id="contact" className="bg-[#FFFFFF] text-[#0E1318] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Contact Details Column */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium tracking-wide text-[#A81E35] tabular-nums">
              05 · Get in Touch
            </p>
            <h2 className="mt-4 font-display text-[clamp(1.9rem,3.4vw,2.85rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#0E1318]">
              Let’s bring clarity to your compliance calendar.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#4B5563]">
              Reach out for pricing, onboarding timelines, or urgent filing assistance. Our Jaipur
              advisory desk serves startups, SMEs, and established companies across India.
            </p>

            <dl className="mt-10 space-y-6 border-t border-black/10 pt-8 text-sm">
              <div className="flex items-start gap-3.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#A81E35] mt-1" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-[#0E1318]">{COMPANY_INFO.legalName}</dt>
                  <dd className="mt-1 text-[#4B5563] leading-relaxed">
                    {COMPANY_INFO.addressLine1}
                    <br />
                    {COMPANY_INFO.addressLine2}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="h-4 w-4 shrink-0 text-[#A81E35] mt-1" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-[#0E1318]">Phone</dt>
                  <dd className="mt-1 tabular-nums">
                    <a
                      href={`tel:+${COMPANY_INFO.phoneIntl}`}
                      className="text-[#4B5563] hover:text-[#0E1318] transition-colors"
                    >
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MessageCircle
                  className="h-4 w-4 shrink-0 text-[#15803D] mt-1"
                  aria-hidden="true"
                />
                <div>
                  <dt className="font-semibold text-[#0E1318]">WhatsApp</dt>
                  <dd className="mt-1">
                    <a
                      href={whatsappDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#15803D] font-medium hover:underline underline-offset-4 transition-colors"
                    >
                      Chat on WhatsApp ({COMPANY_INFO.phoneRaw})
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            <p className="mt-8 border-t border-black/10 pt-5 text-xs text-[#4B5563]">
              {COMPANY_INFO.hours}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium">
              {COMPANY_INFO.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0E1318] underline underline-offset-4 decoration-black/25 hover:decoration-[#A81E35] transition-colors"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          {/* Interactive Consultation Form */}
          <div className="lg:col-span-7">
            <div className="rounded-sm border border-black/10 bg-[#F6F7F8] p-6 sm:p-10">
              {submitted ? (
                <div className="py-6" role="status" aria-live="polite">
                  <CheckCircle2 className="h-9 w-9 text-[#166534]" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-2xl font-semibold text-[#0E1318]">
                    Consultation request recorded
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    Thank you,{' '}
                    <span className="font-semibold text-[#0E1318]">{submitted.fullName}</span>. Your
                    inquiry for{' '}
                    <span className="font-semibold text-[#0E1318]">{submitted.service}</span> has
                    been saved locally with reference{' '}
                    <span className="font-mono font-medium text-[#A81E35]">
                      {submitted.reference}
                    </span>
                    . For an immediate response, send it directly to our WhatsApp desk at{' '}
                    <span className="font-medium text-[#0E1318] tabular-nums">
                      {COMPANY_INFO.phoneDisplay}
                    </span>
                    .
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-black/10 pt-6">
                    <a
                      href={buildWhatsAppUrl(
                        COMPANY_INFO.phoneIntl,
                        `[${submitted.reference}] Hi Ledgerline, I am ${submitted.fullName} (${submitted.phone}). Service: ${submitted.service}. ${submitted.message}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-sm bg-[#15803D] px-5 py-2 text-sm font-semibold text-white hover:bg-[#166534] transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Send on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="min-h-[42px] rounded-sm border border-black/15 bg-white px-5 py-2 text-sm font-semibold text-[#0E1318] hover:bg-black/5 transition-colors cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-black/10 pb-4">
                    <h3 className="font-display text-xl font-semibold text-[#0E1318]">
                      Request a Consultation
                    </h3>
                    {recentSaved && (
                      <p className="text-xs text-[#4B5563]">
                        Last request: <span className="font-mono">{recentSaved.reference}</span> ·{' '}
                        {recentSaved.submittedAt}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#0E1318]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        value={form.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        placeholder="e.g. Rohan Mehta"
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'error-name' : undefined}
                        className="mt-1.5 w-full min-h-[44px] rounded-sm border border-black/15 bg-white px-3.5 py-2.5 text-sm text-[#0E1318] placeholder:text-[#6B7280] focus:border-[#A81E35] focus:outline-none focus:ring-1 focus:ring-[#A81E35]"
                      />
                      {errors.fullName && (
                        <p id="error-name" className="mt-1.5 text-xs font-medium text-[#A81E35]">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold text-[#0E1318]"
                      >
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        placeholder="+91 76910 30839"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'error-phone' : undefined}
                        className="mt-1.5 w-full min-h-[44px] rounded-sm border border-black/15 bg-white px-3.5 py-2.5 text-sm text-[#0E1318] placeholder:text-[#6B7280] tabular-nums focus:border-[#A81E35] focus:outline-none focus:ring-1 focus:ring-[#A81E35]"
                      />
                      {errors.phone && (
                        <p id="error-phone" className="mt-1.5 text-xs font-medium text-[#A81E35]">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-xs font-semibold text-[#0E1318]"
                      >
                        Service Needed *
                      </label>
                      <select
                        id="contact-service"
                        value={form.service}
                        onChange={(e) => updateField('service', e.target.value)}
                        aria-invalid={Boolean(errors.service)}
                        className="mt-1.5 w-full min-h-[44px] rounded-sm border border-black/15 bg-white px-3.5 py-2.5 text-sm text-[#0E1318] focus:border-[#A81E35] focus:outline-none focus:ring-1 focus:ring-[#A81E35]"
                      >
                        {SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p className="mt-1.5 text-xs font-medium text-[#A81E35]">
                          {errors.service}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-entity"
                        className="block text-xs font-semibold text-[#0E1318]"
                      >
                        Business Structure
                      </label>
                      <select
                        id="contact-entity"
                        value={form.entityType}
                        onChange={(e) => updateField('entityType', e.target.value)}
                        className="mt-1.5 w-full min-h-[44px] rounded-sm border border-black/15 bg-white px-3.5 py-2.5 text-sm text-[#0E1318] focus:border-[#A81E35] focus:outline-none focus:ring-1 focus:ring-[#A81E35]"
                      >
                        {ENTITY_FORM_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#0E1318]"
                    >
                      How Can We Help? *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => updateField('message', e.target.value)}
                      placeholder="Briefly describe your filing needs, registration stage, or timeline."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'error-message' : undefined}
                      className="mt-1.5 w-full rounded-sm border border-black/15 bg-white px-3.5 py-2.5 text-sm text-[#0E1318] placeholder:text-[#6B7280] focus:border-[#A81E35] focus:outline-none focus:ring-1 focus:ring-[#A81E35]"
                    />
                    {errors.message && (
                      <p id="error-message" className="mt-1.5 text-xs font-medium text-[#A81E35]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#A81E35] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#84172A] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A81E35]"
                    >
                      Request Consultation
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <p className="text-xs text-[#4B5563]">
                      Saved locally with instant WhatsApp handoff.
                    </p>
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
