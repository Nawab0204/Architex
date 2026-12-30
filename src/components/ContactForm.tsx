import React, { useRef, useState } from 'react';
import { AlertCircle, Mail, Phone, Upload, X, FileText } from 'lucide-react';
import { SITE } from '../data/site';

interface FormData {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  location: string;
  message: string;
}

const INITIAL_FORM: FormData = {
  name: '',
  email: '',
  phone: '',
  projectType: 'Extension',
  location: '',
  message: '',
};

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM);
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const errorSummaryRef = useRef<HTMLDivElement | null>(null);

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormData, string>> = {};

    if (!formData.name.trim()) {
      next.name = 'Please enter your name.';
    }
    if (!formData.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      next.message = 'Please add a short outline of your project (at least 10 characters).';
    }

    setErrors(next);
    if (Object.keys(next).length > 0) {
      window.setTimeout(() => errorSummaryRef.current?.focus(), 0);
      return false;
    }
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const subject = `Project enquiry: ${formData.projectType}${formData.location ? ` (${formData.location})` : ''}`;
    const bodyLines = [
      `Name: ${formData.name.trim()}`,
      `Email: ${formData.email.trim()}`,
      formData.phone.trim() ? `Telephone: ${formData.phone.trim()}` : null,
      `Project type: ${formData.projectType}`,
      formData.location.trim() ? `Location / postcode: ${formData.location.trim()}` : null,
      '',
      'Project outline:',
      formData.message.trim(),
      files.length > 0
        ? `\nReference files to attach manually: ${files.map((f) => f.name).join(', ')}`
        : null,
    ].filter((line): line is string => line !== null);

    const mailto = `mailto:${SITE.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      bodyLines.join('\n')
    )}`;
    setPreparedMailto(mailto);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const selected = Array.from(e.target.files);
      setFiles((prev) => [...prev, ...selected]);
      e.target.value = '';
    }
  };

  const removeFile = (idx: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  const errorEntries = Object.entries(errors).filter(([, msg]) => Boolean(msg)) as [
    keyof FormData,
    string,
  ][];

  if (preparedMailto) {
    return (
      <div className="bg-white border border-[#dcd8cc] p-6 sm:p-10 space-y-5">
        <h2 className="font-serif text-3xl font-normal text-[#1a1a1a]">
          Your email draft is ready
        </h2>
        <p className="text-sm text-[#5c5850] font-light leading-relaxed max-w-[58ch]">
          This website prepares an email draft rather than sending messages through a server, so nothing has been submitted automatically. Open your email application below to review and send your enquiry, or telephone the studio directly.
        </p>

        {files.length > 0 && (
          <p className="text-xs text-[#736e65] leading-relaxed border-l-2 border-[#dcd8cc] pl-3">
            Remember to attach {files.map((f) => f.name).join(', ')} in your email application before sending.
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={preparedMailto}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#D01020] hover:bg-[#b00d1b] text-white text-sm font-medium transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>Open in email app</span>
          </a>
          <a
            href={SITE.contact.phoneHref}
            className="inline-flex items-center gap-2 px-5 py-3 border border-[#dcd8cc] hover:border-[#1a1a1a] text-[#1a1a1a] text-sm font-medium transition-colors tabular-nums"
          >
            <Phone className="w-4 h-4" />
            <span>{SITE.contact.phoneDisplay}</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setPreparedMailto(null)}
          className="text-xs text-[#5c5850] hover:text-[#1a1a1a] underline underline-offset-4 cursor-pointer"
        >
          Edit enquiry details
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-[#dcd8cc] p-6 sm:p-10 space-y-6"
      noValidate
    >
      <div className="space-y-1.5 pb-4 border-b border-[#dcd8cc]">
        <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#1a1a1a]">
          Tell us about your home
        </h2>
        <p className="text-xs sm:text-sm text-[#736e65] font-light">
          Fields marked with * are required. Submitting prepares a draft email to {SITE.contact.email}.
        </p>
      </div>

      {errorEntries.length > 0 && (
        <div
          ref={errorSummaryRef}
          tabIndex={-1}
          role="alert"
          aria-labelledby="contact-error-summary-title"
          className="border border-[#D01020]/50 bg-[#D01020]/[0.04] p-4 space-y-2 focus:outline-none"
        >
          <p id="contact-error-summary-title" className="text-xs font-semibold text-[#D01020]">
            Please check the following details:
          </p>
          <ul className="list-disc pl-5 text-xs text-[#1a1a1a] space-y-1">
            {errorEntries.map(([field, message]) => (
              <li key={field}>
                <a
                  href={`#contact-${field}`}
                  className="underline underline-offset-2 hover:text-[#D01020]"
                >
                  {message}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label htmlFor="contact-name" className="text-xs font-medium text-[#1a1a1a] block">
            Full name <span className="text-[#D01020]" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={formData.name}
            onChange={(e) => {
              setFormData({ ...formData, name: e.target.value });
              if (errors.name) setErrors({ ...errors, name: undefined });
            }}
            className={`w-full px-3.5 py-2.5 bg-[#f4f1ea]/55 border text-sm text-[#1a1a1a] focus:bg-white focus:outline-none transition-colors ${
              errors.name ? 'border-[#D01020]' : 'border-[#dcd8cc] focus:border-[#1a1a1a]'
            }`}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            required
          />
          {errors.name && (
            <p id="contact-name-error" className="text-xs text-[#D01020] flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-email" className="text-xs font-medium text-[#1a1a1a] block">
            Email address <span className="text-[#D01020]" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={formData.email}
            onChange={(e) => {
              setFormData({ ...formData, email: e.target.value });
              if (errors.email) setErrors({ ...errors, email: undefined });
            }}
            className={`w-full px-3.5 py-2.5 bg-[#f4f1ea]/55 border text-sm text-[#1a1a1a] focus:bg-white focus:outline-none transition-colors ${
              errors.email ? 'border-[#D01020]' : 'border-[#dcd8cc] focus:border-[#1a1a1a]'
            }`}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            required
          />
          {errors.email && (
            <p id="contact-email-error" className="text-xs text-[#D01020] flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-phone" className="text-xs font-medium text-[#1a1a1a] block">
            Telephone (optional)
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full px-3.5 py-2.5 bg-[#f4f1ea]/55 border border-[#dcd8cc] text-sm text-[#1a1a1a] focus:border-[#1a1a1a] focus:bg-white focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-project-type" className="text-xs font-medium text-[#1a1a1a] block">
            Project type
          </label>
          <select
            id="contact-project-type"
            name="projectType"
            value={formData.projectType}
            onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
            className="w-full px-3.5 py-2.5 bg-[#f4f1ea]/55 border border-[#dcd8cc] text-sm text-[#1a1a1a] focus:border-[#1a1a1a] focus:bg-white focus:outline-none transition-colors"
          >
            <option value="Extension">Home extension</option>
            <option value="Loft conversion">Loft conversion</option>
            <option value="Renovation">Renovation or remodelling</option>
            <option value="Planning enquiry">Planning &amp; permissions enquiry</option>
            <option value="Building Regulations">Technical design &amp; Building Regulations</option>
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-location" className="text-xs font-medium text-[#1a1a1a] block">
          Location or postcode (optional)
        </label>
        <input
          id="contact-location"
          name="location"
          type="text"
          autoComplete="postal-code"
          value={formData.location}
          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
          placeholder="e.g. Birmingham, B17"
          className="w-full px-3.5 py-2.5 bg-[#f4f1ea]/55 border border-[#dcd8cc] text-sm text-[#1a1a1a] focus:border-[#1a1a1a] focus:bg-white focus:outline-none transition-colors"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-message" className="text-xs font-medium text-[#1a1a1a] block">
          Project outline <span className="text-[#D01020]" aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={formData.message}
          onChange={(e) => {
            setFormData({ ...formData, message: e.target.value });
            if (errors.message) setErrors({ ...errors, message: undefined });
          }}
          placeholder="Briefly describe your property and what you would like to change."
          className={`w-full px-3.5 py-2.5 bg-[#f4f1ea]/55 border text-sm text-[#1a1a1a] focus:bg-white focus:outline-none transition-colors ${
            errors.message ? 'border-[#D01020]' : 'border-[#dcd8cc] focus:border-[#1a1a1a]'
          }`}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          required
        />
        {errors.message && (
          <p id="contact-message-error" className="text-xs text-[#D01020] flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label
          htmlFor="contact-file-input"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#1a1a1a] hover:text-[#D01020] cursor-pointer transition-colors"
        >
          <Upload className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Note reference sketches or plans (optional)</span>
        </label>
        <p className="text-xs text-[#736e65] font-light">
          Browser email links cannot attach files automatically; any filenames listed here will be noted so you can attach them manually in your email app.
        </p>
        <input
          id="contact-file-input"
          type="file"
          multiple
          accept=".pdf,.jpg,.jpeg,.png"
          onChange={handleFileChange}
          className="sr-only"
        />
        {files.length > 0 && (
          <ul className="space-y-1.5 pt-1">
            {files.map((file, idx) => (
              <li
                key={`${file.name}-${idx}`}
                className="flex items-center justify-between px-3 py-2 bg-[#f4f1ea] border border-[#dcd8cc] text-xs"
              >
                <span className="flex items-center gap-2 truncate text-[#1a1a1a]">
                  <FileText className="w-3.5 h-3.5 shrink-0 text-[#5c5850]" aria-hidden="true" />
                  <span className="truncate">{file.name}</span>
                </span>
                <button
                  type="button"
                  onClick={() => removeFile(idx)}
                  className="text-[#736e65] hover:text-[#D01020] p-1 cursor-pointer"
                  aria-label={`Remove ${file.name}`}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="pt-4 border-t border-[#dcd8cc] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          id="contact-submit-btn"
          type="submit"
          className="px-6 py-3 bg-[#1a1a1a] hover:bg-[#D01020] text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
        >
          Prepare enquiry email
        </button>
        <p className="text-xs text-[#736e65] font-light">
          Opens an email draft only. Nothing is stored on this website.
        </p>
      </div>
    </form>
  );
}
