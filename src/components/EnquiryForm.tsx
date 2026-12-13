"use client";

import { useId, useRef, useState } from "react";
import { ArrowUpRight, AlertCircle, CheckCircle2 } from "lucide-react";
import {
  isValidEmail,
  isValidFullName,
  normalizeIndianPhone,
} from "@/lib/enquiryValidation";

type FieldErrors = {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
};

function publicErrorMessage(raw: string): string {
  const lower = raw.toLowerCase();
  if (
    lower.includes("too many") ||
    lower.includes("temporarily unavailable") ||
    lower.includes("spam") ||
    lower.includes("required") ||
    lower.includes("valid email") ||
    lower.includes("too long") ||
    lower.includes("1,000 characters") ||
    lower.includes("unable to submit")
  ) {
    return raw;
  }
  return "Unable to submit your enquiry. Please try again.";
}

export default function EnquiryForm({
  formTitle = "Your enquiry",
  submitLabel = "Send enquiry",
  onSuccess,
  className = "",
}: {
  formTitle?: string;
  submitLabel?: string;
  onSuccess?: () => void;
  className?: string;
}) {
  const formId = useId();
  const firstInputRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    website_trap: "",
  });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): FieldErrors => {
    const errors: FieldErrors = {};
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedPhone = formData.phone.trim();

    if (!trimmedName) {
      errors.name = "Please enter your full name.";
    } else if (!isValidFullName(trimmedName)) {
      errors.name = "Please enter a valid full name.";
    }

    if (!trimmedEmail) {
      errors.email = "Please enter your email address.";
    } else if (trimmedEmail.length > 254) {
      errors.email = "Email is too long.";
    } else if (!isValidEmail(trimmedEmail)) {
      errors.email = "Please enter a valid email address.";
    }

    if (!trimmedPhone) {
      errors.phone = "Please enter your mobile number.";
    } else if (normalizeIndianPhone(trimmedPhone) === null) {
      errors.phone = "Please enter a valid Indian mobile number.";
    }

    const trimmedMessage = formData.message.trim();
    if (trimmedMessage.length > 1000) {
      errors.message = "Message must be 1,000 characters or fewer.";
    }

    return errors;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (isSubmitting) return;

    const errors = validate();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setStatus({ type: null, message: "" });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: null, message: "" });

    try {
      const source = formTitle?.toLowerCase().includes("register")
        ? "register-interest"
        : "enquiry";

      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.name.trim(),
          email: formData.email.trim(),
          phone:
            normalizeIndianPhone(formData.phone.trim()) ??
            formData.phone.trim(),
          message: formData.message.trim(),
          source,
          websiteSource: "vanae",
          website_trap: formData.website_trap,
        }),
      });

      let data: { success?: boolean; message?: string } = {};
      try {
        data = await response.json();
      } catch {
        data = {};
      }

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to submit your enquiry. Please try again."
        );
      }

      setStatus({
        type: "success",
        message:
          data.message || "Your enquiry has been submitted successfully.",
      });
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
        website_trap: "",
      });
      setFieldErrors({});
      onSuccess?.();
    } catch (err: unknown) {
      const raw =
        err instanceof Error
          ? err.message
          : "Unable to submit your enquiry. Please try again.";
      setStatus({
        type: "error",
        message: publicErrorMessage(raw),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (status.type === "success") {
    return (
      <div
        className={`py-6 text-center space-y-3 ${className}`}
        role="status"
        aria-live="polite"
      >
        <div className="w-12 h-12 rounded-full bg-forest/10 border border-forest/30 flex items-center justify-center mx-auto text-forest">
          <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
        </div>
        <h3 className="font-serif text-xl sm:text-2xl text-forest font-normal">
          Enquiry received
        </h3>
        <p className="text-stone text-xs sm:text-sm leading-relaxed max-w-sm mx-auto font-sans">
          {status.message}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`space-y-3 sm:space-y-3.5 ${className}`}
      noValidate
      aria-busy={isSubmitting}
    >
      <div hidden aria-hidden="true">
        <label htmlFor={`${formId}-trap`}>Company website</label>
        <input
          id={`${formId}-trap`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={formData.website_trap}
          onChange={(e) =>
            setFormData({ ...formData, website_trap: e.target.value })
          }
        />
      </div>

      <div>
        <label
          htmlFor={`${formId}-name`}
          className="block text-[11px] sm:text-xs uppercase tracking-wider text-stone mb-1 font-medium font-sans"
        >
          Full name <span className="text-gold-dark">*</span>
        </label>
        <input
          ref={firstInputRef}
          id={`${formId}-name`}
          type="text"
          name="fullName"
          autoComplete="name"
          placeholder="Enter your full name"
          value={formData.name}
          onChange={(e) => {
            setFormData({ ...formData, name: e.target.value });
            if (fieldErrors.name)
              setFieldErrors({ ...fieldErrors, name: undefined });
          }}
          disabled={isSubmitting}
          aria-invalid={Boolean(fieldErrors.name)}
          aria-describedby={
            fieldErrors.name ? `${formId}-name-error` : undefined
          }
          className="w-full px-3.5 py-2 sm:py-2.5 rounded-lg bg-white border border-ivory-border focus:border-gold focus:ring-1 focus:ring-gold/30 text-charcoal placeholder-stone/50 text-xs sm:text-sm outline-none transition-all disabled:opacity-60"
        />
        {fieldErrors.name && (
          <p
            id={`${formId}-name-error`}
            className="mt-1 text-[11px] sm:text-xs text-rose-700 font-sans"
            role="alert"
          >
            {fieldErrors.name}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor={`${formId}-email`}
          className="block text-[11px] sm:text-xs uppercase tracking-wider text-stone mb-1 font-medium font-sans"
        >
          Email address <span className="text-gold-dark">*</span>
        </label>
        <input
          id={`${formId}-email`}
          type="email"
          name="email"
          autoComplete="email"
          placeholder="name@domain.com"
          value={formData.email}
          onChange={(e) => {
            setFormData({ ...formData, email: e.target.value });
            if (fieldErrors.email)
              setFieldErrors({ ...fieldErrors, email: undefined });
          }}
          disabled={isSubmitting}
          aria-invalid={Boolean(fieldErrors.email)}
          aria-describedby={
            fieldErrors.email ? `${formId}-email-error` : undefined
          }
          className="w-full px-3.5 py-2 sm:py-2.5 rounded-lg bg-white border border-ivory-border focus:border-gold focus:ring-1 focus:ring-gold/30 text-charcoal placeholder-stone/50 text-xs sm:text-sm outline-none transition-all disabled:opacity-60"
        />
        {fieldErrors.email && (
          <p
            id={`${formId}-email-error`}
            className="mt-1 text-[11px] sm:text-xs text-rose-700 font-sans"
            role="alert"
          >
            {fieldErrors.email}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor={`${formId}-phone`}
          className="block text-[11px] sm:text-xs uppercase tracking-wider text-stone mb-1 font-medium font-sans"
        >
          Phone number <span className="text-gold-dark">*</span>
        </label>
        <input
          id={`${formId}-phone`}
          type="tel"
          name="phone"
          autoComplete="tel"
          placeholder="Phone number"
          value={formData.phone}
          onChange={(e) => {
            setFormData({ ...formData, phone: e.target.value });
            if (fieldErrors.phone)
              setFieldErrors({ ...fieldErrors, phone: undefined });
          }}
          disabled={isSubmitting}
          aria-invalid={Boolean(fieldErrors.phone)}
          aria-describedby={
            fieldErrors.phone ? `${formId}-phone-error` : undefined
          }
          className="w-full px-3.5 py-2 sm:py-2.5 rounded-lg bg-white border border-ivory-border focus:border-gold focus:ring-1 focus:ring-gold/30 text-charcoal placeholder-stone/50 text-xs sm:text-sm outline-none transition-all disabled:opacity-60"
        />
        {fieldErrors.phone && (
          <p
            id={`${formId}-phone-error`}
            className="mt-1 text-[11px] sm:text-xs text-rose-700 font-sans"
            role="alert"
          >
            {fieldErrors.phone}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor={`${formId}-message`}
          className="block text-[11px] sm:text-xs uppercase tracking-wider text-stone mb-1 font-medium font-sans"
        >
          Message{" "}
          <span className="text-stone/60 normal-case tracking-normal">
            (Optional)
          </span>
        </label>
        <textarea
          id={`${formId}-message`}
          name="message"
          rows={2}
          placeholder="Tell us what you're looking for or ask us a question..."
          value={formData.message}
          onChange={(e) => {
            setFormData({ ...formData, message: e.target.value });
            if (fieldErrors.message)
              setFieldErrors({ ...fieldErrors, message: undefined });
          }}
          disabled={isSubmitting}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={
            fieldErrors.message ? `${formId}-message-error` : undefined
          }
          className="w-full px-3.5 py-2 sm:py-2.5 rounded-lg bg-white border border-ivory-border focus:border-gold focus:ring-1 focus:ring-gold/30 text-charcoal placeholder-stone/50 text-xs sm:text-sm outline-none transition-all disabled:opacity-60 resize-y min-h-[58px] max-h-[120px]"
        />
        {fieldErrors.message && (
          <p
            id={`${formId}-message-error`}
            className="mt-1 text-[11px] sm:text-xs text-rose-700 font-sans"
            role="alert"
          >
            {fieldErrors.message}
          </p>
        )}
      </div>

      {status.type === "error" && (
        <div
          className="p-2.5 sm:p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center space-x-2 font-sans"
          role="alert"
        >
          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{status.message}</span>
        </div>
      )}

      <div className="pt-1 sm:pt-1.5">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full inline-flex items-center justify-center space-x-2 min-h-[44px] sm:min-h-[46px] px-6 sm:px-8 py-2.5 sm:py-3 rounded-full bg-gold hover:bg-forest text-luxury-black hover:text-ivory-soft font-medium text-xs tracking-[0.25em] uppercase transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-soft"
        >
          <span>{isSubmitting ? "Sending…" : submitLabel}</span>
          {!isSubmitting && (
            <ArrowUpRight className="w-4 h-4 ml-1" aria-hidden="true" />
          )}
        </button>
      </div>
    </form>
  );
}
