"use client";

import { useRef, useState } from "react";
import { AlertCircle, Check, Copy, MessageCircle, Send } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import {
  buildContactWhatsAppUrl,
  validateContactForm,
  type ContactFormInput,
  type ValidationErrors,
} from "@/lib/validation";

export function ContactForm() {
  const [form, setForm] = useState<ContactFormInput>({
    customerName: "",
    mobileNumber: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<ValidationErrors<keyof ContactFormInput>>(
    {}
  );
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
  const [previewText, setPreviewText] = useState("");
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const lastSubmittedAtRef = useRef<number>(0);

  function updateField<K extends keyof ContactFormInput>(
    key: K,
    value: ContactFormInput[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const now = Date.now();
    if (isSubmitting || now - lastSubmittedAtRef.current < 1200) return;

    setIsSubmitting(true);
    lastSubmittedAtRef.current = now;

    const result = validateContactForm(form);
    if (!result.valid || !result.sanitized) {
      setErrors(result.errors);
      setIsSubmitting(false);
      return;
    }

    const url = buildContactWhatsAppUrl(result.sanitized);
    const lines = [
      "Hello Omkar Travels,",
      "",
      "I have a travel enquiry:",
      "",
      `Name: ${result.sanitized.customerName}`,
      `Mobile Number: ${result.sanitized.mobileNumber}`,
      `Subject: ${result.sanitized.subject}`,
      `Message: ${result.sanitized.message}`,
    ].join("\n");

    setErrors({});
    setPreviewText(lines);
    setWhatsappUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");

    window.setTimeout(() => setIsSubmitting(false), 600);
  }

  async function handleCopy() {
    if (!previewText) return;
    try {
      await navigator.clipboard.writeText(previewText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  }

  return (
    <div className="rounded-3xl bg-pure-white border border-navy/10 p-6 sm:p-8 shadow-sm">
      <h3 className="font-heading text-2xl font-bold text-navy">
        Send an Enquiry Message
      </h3>
      <p className="mt-1.5 text-sm text-muted">
        Validate your enquiry details below and send directly to our WhatsApp
        number ({BUSINESS_CONFIG.whatsappDisplay}).
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
            >
              Your Name <span className="text-red-600">*</span>
            </label>
            <input
              id="contact-name"
              type="text"
              required
              maxLength={80}
              placeholder="e.g. Suresh Reddy"
              value={form.customerName}
              onChange={(e) => updateField("customerName", e.target.value)}
              aria-invalid={Boolean(errors.customerName)}
              className="w-full rounded-xl border border-navy/15 bg-off-white/70 px-4 py-3 text-sm text-charcoal focus:border-brand-blue focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
            />
            {errors.customerName && (
              <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.customerName}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-mobile"
              className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
            >
              Mobile Number <span className="text-red-600">*</span>
            </label>
            <input
              id="contact-mobile"
              type="tel"
              inputMode="tel"
              required
              maxLength={16}
              placeholder="10-digit Indian mobile"
              value={form.mobileNumber}
              onChange={(e) => updateField("mobileNumber", e.target.value)}
              aria-invalid={Boolean(errors.mobileNumber)}
              className="w-full rounded-xl border border-navy/15 bg-off-white/70 px-4 py-3 text-sm text-charcoal focus:border-brand-blue focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
            />
            {errors.mobileNumber && (
              <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.mobileNumber}</span>
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
          >
            Subject <span className="text-red-600">*</span>
          </label>
          <input
            id="contact-subject"
            type="text"
            required
            maxLength={120}
            placeholder="e.g. Corporate bus enquiry / Outstation trip quote"
            value={form.subject}
            onChange={(e) => updateField("subject", e.target.value)}
            aria-invalid={Boolean(errors.subject)}
            className="w-full rounded-xl border border-navy/15 bg-off-white/70 px-4 py-3 text-sm text-charcoal focus:border-brand-blue focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
          />
          {errors.subject && (
            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.subject}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
          >
            Enquiry Details <span className="text-red-600">*</span>
          </label>
          <textarea
            id="contact-message"
            rows={4}
            required
            maxLength={800}
            placeholder="Share your travel dates, route, preferred vehicle, or passenger count..."
            value={form.message}
            onChange={(e) => updateField("message", e.target.value)}
            aria-invalid={Boolean(errors.message)}
            className="w-full rounded-xl border border-navy/15 bg-off-white/70 px-4 py-3 text-sm text-charcoal focus:border-brand-blue focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
          />
          {errors.message && (
            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.message}</span>
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-semibold text-pure-white hover:bg-brand-blue transition-colors disabled:opacity-60"
        >
          <Send className="h-4 w-4 text-gold" aria-hidden="true" />
          <span>Send Enquiry via WhatsApp</span>
        </button>
      </form>

      {whatsappUrl && (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 rounded-2xl bg-navy p-5 text-pure-white border border-gold/40"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-semibold text-gold">
              Message Ready for WhatsApp
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-semibold hover:bg-white/10"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-gold" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-1.5 text-xs font-semibold text-navy hover:bg-gold-soft"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp ({BUSINESS_CONFIG.whatsappDisplay})</span>
              </a>
              <a
                href={`https://wa.me/${BUSINESS_CONFIG.secondaryWhatsappNumber}?text=${encodeURIComponent(
                  previewText
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-white/10 px-4 py-1.5 text-xs font-semibold text-pure-white hover:bg-white/20"
              >
                <MessageCircle className="h-3.5 w-3.5 text-gold" />
                <span>WhatsApp ({BUSINESS_CONFIG.secondaryWhatsappDisplay})</span>
              </a>
            </div>
          </div>
          <pre className="mt-3 text-xs text-pure-white/80 whitespace-pre-wrap font-sans">
            {previewText}
          </pre>
        </div>
      )}
    </div>
  );
}
