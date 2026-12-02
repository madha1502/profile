import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import {
  getConfiguredContactProvider,
  submitContactMessage,
  type ContactPayload,
} from '../lib/contactService';
import { GlassCard } from './GlassCard';
import { SectionHeading } from './SectionHeading';

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const Contact: React.FC = () => {
  const [form, setForm] = useState<ContactPayload>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState<string>('');
  const [mailtoFallbackUrl, setMailtoFallbackUrl] = useState<string | null>(null);

  const provider = getConfiguredContactProvider();

  const validate = (values: ContactPayload): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!values.email.trim() || !EMAIL_PATTERN.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim() || values.subject.trim().length < 3) {
      next.subject = 'Please add a short subject line.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = 'Please share a brief message (at least 10 characters).';
    }
    return next;
  };

  const handleChange = (
    field: keyof ContactPayload,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (status === 'error' || status === 'success') {
      setStatus('idle');
      setFeedback('');
      setMailtoFallbackUrl(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('submitting');
    setFeedback('');
    setMailtoFallbackUrl(null);

    try {
      const result = await submitContactMessage({
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
      });

      setStatus('success');
      setFeedback(result.message);

      if (result.mode === 'mailto' && result.mailtoHref) {
        setMailtoFallbackUrl(result.mailtoHref);
      } else {
        setForm({ name: '', email: '', subject: '', message: '' });
      }
    } catch (err) {
      setStatus('error');
      setFeedback(
        err instanceof Error
          ? err.message
          : 'Unable to send your message right now. Please email directly.'
      );
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something meaningful."
          subtitle="Have an opportunity, collaboration, or interesting idea? I'd love to connect."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Direct Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-5"
          >
            <GlassCard padding="lg">
              <h3 className="font-display text-lg font-semibold text-[#F5F5F7] tracking-tight">
                Direct Details
              </h3>
              <p className="mt-2 text-sm text-[#A1A1AA] leading-relaxed">
                Open to software engineering internships, full-stack projects, and applied AI
                collaborations.
              </p>

              <div className="mt-6 pt-6 border-t border-white/[0.08] space-y-5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-start gap-3.5 group"
                >
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/[0.05] border border-white/[0.09] text-[#B7C4D8] group-hover:text-white group-hover:border-white/20 transition-colors shrink-0">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-[#A1A1AA]">Email</p>
                    <p className="mt-0.5 text-sm font-medium text-[#F5F5F7] group-hover:text-white break-all">
                      {PROFILE.email}
                    </p>
                  </div>
                </a>

                <a
                  href={PROFILE.phoneHref}
                  className="flex items-start gap-3.5 group"
                >
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/[0.05] border border-white/[0.09] text-[#B7C4D8] group-hover:text-white group-hover:border-white/20 transition-colors shrink-0">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs text-[#A1A1AA]">Phone</p>
                    <p className="mt-0.5 text-sm font-medium text-[#F5F5F7] group-hover:text-white tabular-nums">
                      {PROFILE.phone}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/[0.05] border border-white/[0.09] text-[#B7C4D8] shrink-0">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs text-[#A1A1AA]">Location</p>
                    <p className="mt-0.5 text-sm font-medium text-[#F5F5F7]">
                      {PROFILE.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 pt-6 border-t border-white/[0.08] flex flex-wrap items-center gap-3">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium text-[#F5F5F7] bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] transition-colors whitespace-nowrap"
                >
                  <Github className="w-4 h-4 text-[#B7C4D8]" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium text-[#F5F5F7] bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] transition-colors whitespace-nowrap"
                >
                  <Linkedin className="w-4 h-4 text-[#B7C4D8]" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </GlassCard>
          </motion.div>

          {/* Right: Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <GlassCard padding="lg">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#D4D4D8] mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={`w-full rounded-xl bg-white/[0.04] border px-4 py-3 text-sm text-[#F5F5F7] placeholder:text-[#71717A] focus:outline-none focus:border-[#B7C4D8] transition-colors ${
                        errors.name ? 'border-rose-400/70' : 'border-white/[0.11]'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 text-xs text-rose-300"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#D4D4D8] mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className={`w-full rounded-xl bg-white/[0.04] border px-4 py-3 text-sm text-[#F5F5F7] placeholder:text-[#71717A] focus:outline-none focus:border-[#B7C4D8] transition-colors ${
                        errors.email ? 'border-rose-400/70' : 'border-white/[0.11]'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        className="mt-1.5 text-xs text-rose-300"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-[#D4D4D8] mb-2"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    placeholder="Internship opportunity, collaboration, or question"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    className={`w-full rounded-xl bg-white/[0.04] border px-4 py-3 text-sm text-[#F5F5F7] placeholder:text-[#71717A] focus:outline-none focus:border-[#B7C4D8] transition-colors ${
                      errors.subject ? 'border-rose-400/70' : 'border-white/[0.11]'
                    }`}
                  />
                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      className="mt-1.5 text-xs text-rose-300"
                    >
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#D4D4D8] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Share details about the role, project scope, or how we can work together..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className={`w-full rounded-xl bg-white/[0.04] border px-4 py-3 text-sm text-[#F5F5F7] placeholder:text-[#71717A] focus:outline-none focus:border-[#B7C4D8] transition-colors resize-y min-h-[128px] ${
                      errors.message ? 'border-rose-400/70' : 'border-white/[0.11]'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 text-xs text-rose-300"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Status Feedback Banner */}
                {status === 'success' && (
                  <div
                    role="status"
                    className="rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-4 py-3.5 text-sm text-emerald-100 flex flex-col gap-3"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-300 mt-0.5 shrink-0" />
                      <p className="leading-relaxed">{feedback}</p>
                    </div>
                    {mailtoFallbackUrl && (
                      <div className="pl-6">
                        <a
                          href={mailtoFallbackUrl}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-[#08090C] bg-[#F5F5F7] hover:bg-white transition-colors"
                        >
                          <span>Open in Email App</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    )}
                  </div>
                )}

                {status === 'error' && (
                  <div
                    role="alert"
                    className="rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-3.5 text-sm text-rose-100 flex items-start gap-2.5"
                  >
                    <AlertCircle className="w-4 h-4 text-rose-300 mt-0.5 shrink-0" />
                    <p className="leading-relaxed">{feedback}</p>
                  </div>
                )}

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-[#08090C] bg-[#F5F5F7] hover:bg-white disabled:opacity-60 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>

                  <span className="text-xs text-[#71717A]">
                    {provider === 'formspree'
                      ? 'Delivered directly via Formspree'
                      : provider === 'emailjs'
                        ? 'Delivered directly via EmailJS'
                        : 'Opens pre-filled email or connects via env config'}
                  </span>
                </div>
              </form>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
