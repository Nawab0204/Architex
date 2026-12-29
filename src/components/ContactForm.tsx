import React, { useState } from 'react';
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
    return Object.keys(next).length === 0;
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
        ? `\nSelected files to attach manually: ${files.map((f) => f.name).join(', ')}`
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
    }
  };

  const removeFile = (idx: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  if (preparedMailto) {
    return (
      <div className="bg-white border border-[#dcd8cc] p-6 sm:p-10 space-y-5">
        <h2 className="font-serif text-3xl font-normal text-[#1a1a1a]">
          Your enquiry is ready to send
        </h2>
        <p className="text-sm text-[#5c5850] font-light leading-relaxed max-w-[58ch]">
          This website does not yet have a live server email connection, so your details have not been sent automatically. Use the button below to open your email app with your enquiry pre-filled, or contact us directly.
        </p>

        {files.length > 0 && (
          <p className="text-xs text-[#736e65] leading-relaxed">
            Note: browser email links cannot attach files automatically. Please attach{' '}
            {files.map((f) => f.name).join(', ')} in your email message before sending.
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
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label htmlFor="contact-name" className="text-xs font-medium text-[#1a1a1a] block">
            Full name <span className="text-[#D01020]">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            value={formData.name}
            onChange={(e) => {
              setFormData({ ...formData, name: e.target.value });
              if (errors.name) setErrors({ ...errors, name: undefined });
            }}
            className={`w-full px-3.5 py-2.5 bg-[#f4f1ea]/60 border text-sm text-[#1a1a1a] focus:bg-white focus:outline-none transition-colors ${
              errors.name ? 'border-[#D01020]' : 'border-[#dcd8cc] focus:border-[#1a1a1a]'
            }`}
            aria-invalid={!!errors.name}
            required
          />
          {errors.name && (
            <p className="text-xs text-[#D01020] flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-email" className="text-xs font-medium text-[#1a1a1a] block">
            Email address <span className="text-[#D01020]">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            value={formData.email}
            onChange={(e) => {
              setFormData({ ...formData, email: e.target.value });
              if (errors.email) setErrors({ ...errors, email: undefined });
            }}
            className={`w-full px-3.5 py-2.5 bg-[#f4f1ea]/60 border text-sm text-[#1a1a1a] focus:bg-white focus:outline-none transition-colors ${
              errors.email ? 'border-[#D01020]' : 'border-[#dcd8cc] focus:border-[#1a1a1a]'
            }`}
            aria-invalid={!!errors.email}
            required
          />
          {errors.email && (
            <p className="text-xs text-[#D01020] flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-phone" className="text-xs font-medium text-[#1a1a1a] block">
            Telephone
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full px-3.5 py-2.5 bg-[#f4f1ea]/60 border border-[#dcd8cc] text-sm text-[#1a1a1a] focus:border-[#1a1a1a] focus:bg-white focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-project-type" className="text-xs font-medium text-[#1a1a1a] block">
            Project type
          </label>
          <select
            id="contact-project-type"
            value={formData.projectType}
            onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
            className="w-full px-3.5 py-2.5 bg-[#f4f1ea]/60 border border-[#dcd8cc] text-sm text-[#1a1a1a] focus:border-[#1a1a1a] focus:bg-white focus:outline-none transition-colors"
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
          Location or postcode
        </label>
        <input
          id="contact-location"
          type="text"
          value={formData.location}
          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
          placeholder="e.g. Birmingham, B17"
          className="w-full px-3.5 py-2.5 bg-[#f4f1ea]/60 border border-[#dcd8cc] text-sm text-[#1a1a1a] focus:border-[#1a1a1a] focus:bg-white focus:outline-none transition-colors"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-message" className="text-xs font-medium text-[#1a1a1a] block">
          Project outline <span className="text-[#D01020]">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={formData.message}
          onChange={(e) => {
            setFormData({ ...formData, message: e.target.value });
            if (errors.message) setErrors({ ...errors, message: undefined });
          }}
          placeholder="Briefly describe your property and what you would like to change."
          className={`w-full px-3.5 py-2.5 bg-[#f4f1ea]/60 border text-sm text-[#1a1a1a] focus:bg-white focus:outline-none transition-colors ${
            errors.message ? 'border-[#D01020]' : 'border-[#dcd8cc] focus:border-[#1a1a1a]'
          }`}
          aria-invalid={!!errors.message}
          required
        />
        {errors.message && (
          <p className="text-xs text-[#D01020] flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label
          htmlFor="contact-file-input"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#5c5850] hover:text-[#1a1a1a] cursor-pointer"
        >
          <Upload className="w-3.5 h-3.5" />
          <span>Note reference sketches or plans (optional)</span>
        </label>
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
                  <FileText className="w-3.5 h-3.5 shrink-0 text-[#5c5850]" />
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
          Opens a pre-filled email draft to {SITE.contact.email}.
        </p>
      </div>
    </form>
  );
}
