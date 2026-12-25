"use client";

import { useState, useRef, useEffect, FormEvent } from "react";
import ProtectedEmail from "./ProtectedEmail";
import MagneticButton from "./MagneticButton";

interface FieldErrors {
  name?: string;
  email?: string;
  details?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [values, setValues] = useState({ name: "", email: "", details: "", botField: "" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const startedAtRef = useRef<number>(0);
  const detailsRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    startedAtRef.current = Date.now();

    const onPrefill = (e: Event) => {
      const detail = (e as CustomEvent<{ service?: string }>).detail;
      if (!detail?.service) return;
      const starter = `Service: ${detail.service}\nProject details: `;
      setStatus("idle");
      setValues((prev) => ({
        ...prev,
        details: starter,
      }));
      setErrors((prev) => ({ ...prev, details: undefined }));
      setTimeout(() => {
        const el = detailsRef.current;
        if (el) {
          el.focus();
          el.setSelectionRange(starter.length, starter.length);
        }
      }, 350);
    };

    window.addEventListener("prefill-contact", onPrefill);
    return () => window.removeEventListener("prefill-contact", onPrefill);
  }, []);

  const validateField = (field: "name" | "email" | "details", value: string): string | undefined => {
    const trimmed = value.trim();
    if (field === "name") {
      if (trimmed.length < 2) return "Enter at least 2 characters.";
      if (trimmed.length > 80) return "Keep name under 80 characters.";
    }
    if (field === "email") {
      if (!EMAIL_RE.test(trimmed)) return "Enter a valid email address.";
    }
    if (field === "details") {
      if (trimmed.length < 10) return "Share at least 10 characters about your project.";
      if (trimmed.length > 2000) return "Keep details under 2000 characters.";
    }
    return undefined;
  };

  const handleBlur = (field: "name" | "email" | "details") => {
    const err = validateField(field, values[field]);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextErrors: FieldErrors = {
      name: validateField("name", values.name),
      email: validateField("email", values.email),
      details: validateField("details", values.details),
    };
    setErrors(nextErrors);

    if (nextErrors.name || nextErrors.email || nextErrors.details) {
      return;
    }

    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          details: values.details.trim(),
          botField: values.botField,
          startedAt: startedAtRef.current || Date.now(),
        }),
      });

      if (res.ok) {
        setStatus("success");
        setValues({ name: "", email: "", details: "", botField: "" });
        startedAtRef.current = Date.now();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="p-6 sm:p-8 border border-[#262626] bg-[#141414] text-[#F5F5F5]"
      >
        <div className="w-10 h-10 rounded-full bg-[#A3E635]/15 border border-[#A3E635] flex items-center justify-center mb-5">
          <svg
            viewBox="0 0 24 24"
            className="w-5 h-5 text-[#A3E635]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 13l4 4L19 7" className="tick-draw" />
          </svg>
        </div>
        <p className="font-heading text-xl sm:text-2xl font-bold text-white mb-2">
          Message sent. I usually reply within a day.
        </p>
        <p className="font-body text-sm text-[#C8C8C8]">
          Or email directly at{" "}
          <ProtectedEmail className="text-[#A3E635] hover:underline" />.
        </p>
      </div>
    );
  }

  return (
    <form
      name="contact"
      method="POST"
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4"
    >
      <p className="hidden" aria-hidden="true">
        <label>
          Leave empty:
          <input
            name="bot-field"
            tabIndex={-1}
            autoComplete="off"
            value={values.botField}
            onChange={(e) => setValues((v) => ({ ...v, botField: e.target.value }))}
          />
        </label>
      </p>

      <div>
        <label
          htmlFor="contact-name"
          className="block font-mono-label text-xs text-[#D4D4D4] mb-2 tracking-wider"
        >
          Name <span className="text-[#A3E635]" aria-hidden="true">*</span>
        </label>
        <input
          id="contact-name"
          type="text"
          name="name"
          required
          maxLength={80}
          value={values.name}
          onChange={(e) => {
            const next = e.target.value;
            setValues((v) => ({ ...v, name: next }));
            if (errors.name) setErrors((er) => ({ ...er, name: validateField("name", next) }));
          }}
          onBlur={() => handleBlur("name")}
          placeholder="e.g. Aman Kumar"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "contact-name-err" : undefined}
          className="w-full px-4 py-3 bg-[#0F0F0F] border border-[#2A2A2A] focus:border-[#A3E635] focus:shadow-[0_0_0_3px_rgba(163,230,53,0.12)] text-white placeholder:text-[#8A8A8A] text-sm focus:outline-none transition-all"
        />
        {errors.name && (
          <p id="contact-name-err" className="mt-1.5 font-mono-label text-xs text-[#F87171]">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-email"
          className="block font-mono-label text-xs text-[#D4D4D4] mb-2 tracking-wider"
        >
          Email <span className="text-[#A3E635]" aria-hidden="true">*</span>
        </label>
        <input
          id="contact-email"
          type="email"
          name="email"
          required
          maxLength={120}
          value={values.email}
          onChange={(e) => {
            const next = e.target.value;
            setValues((v) => ({ ...v, email: next }));
            if (errors.email) setErrors((er) => ({ ...er, email: validateField("email", next) }));
          }}
          onBlur={() => handleBlur("email")}
          placeholder="e.g. aman@example.com"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "contact-email-err" : undefined}
          className="w-full px-4 py-3 bg-[#0F0F0F] border border-[#2A2A2A] focus:border-[#A3E635] focus:shadow-[0_0_0_3px_rgba(163,230,53,0.12)] text-white placeholder:text-[#8A8A8A] text-sm focus:outline-none transition-all"
        />
        {errors.email && (
          <p id="contact-email-err" className="mt-1.5 font-mono-label text-xs text-[#F87171]">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-details"
          className="block font-mono-label text-xs text-[#D4D4D4] mb-2 tracking-wider"
        >
          Project details <span className="text-[#A3E635]" aria-hidden="true">*</span>
        </label>
        <textarea
          ref={detailsRef}
          id="contact-details"
          name="details"
          required
          rows={4}
          maxLength={2000}
          value={values.details}
          onChange={(e) => {
            const next = e.target.value;
            setValues((v) => ({ ...v, details: next }));
            if (errors.details) setErrors((er) => ({ ...er, details: validateField("details", next) }));
          }}
          onBlur={() => handleBlur("details")}
          placeholder="e.g. Need an Android app or business website..."
          aria-invalid={Boolean(errors.details)}
          aria-describedby={errors.details ? "contact-details-err" : undefined}
          className="w-full px-4 py-3 bg-[#0F0F0F] border border-[#2A2A2A] focus:border-[#A3E635] focus:shadow-[0_0_0_3px_rgba(163,230,53,0.12)] text-white placeholder:text-[#8A8A8A] text-sm focus:outline-none transition-all resize-none"
        />
        {errors.details && (
          <p id="contact-details-err" className="mt-1.5 font-mono-label text-xs text-[#F87171]">
            {errors.details}
          </p>
        )}
      </div>

      {status === "error" && (
        <p
          role="alert"
          className="font-body text-xs text-[#D4D4D4] bg-[#0F0F0F] p-3 border border-[#262626]"
        >
          Unable to send right now. Please email directly at{" "}
          <ProtectedEmail className="text-[#A3E635] underline" />.
        </p>
      )}

      <MagneticButton className="w-full pt-1">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group w-full min-h-[48px] px-8 py-3 bg-[#A3E635] hover:bg-white text-[#0A0A0A] font-mono-label text-xs sm:text-sm font-bold tracking-widest transition-colors rounded-full disabled:opacity-60 cursor-pointer flex items-center justify-center gap-2"
        >
          <span>{status === "sending" ? "SENDING..." : "SEND MESSAGE"}</span>
          {status !== "sending" && (
            <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">
              →
            </span>
          )}
        </button>
      </MagneticButton>
    </form>
  );
}
