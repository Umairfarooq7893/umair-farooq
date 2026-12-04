"use client";

import { useState, type FormEvent } from "react";
import { validateForm, type FormErrors } from "@/lib/form-validation";
import { submitContactEnquiry } from "@/app/contact/actions";

const fieldClass = "grid min-w-0 gap-2 text-xs font-semibold tracking-[.02em] text-[#514D46]";
const controlClass = "min-h-12 w-full rounded-none border border-[#D8D1C7] bg-[#FBFAF7] px-4 py-3 text-base font-normal text-[#1E1D1B] placeholder:text-[#81796E] transition-colors hover:border-[#B89B7A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#80674F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F5F0] motion-reduce:transition-none";

export function ContactEnquiryForm() {
  const [status, setStatus] = useState("");
  const [submissionState, setSubmissionState] = useState<"idle" | "pending" | "success" | "error">("idle");
  const [errors, setErrors] = useState<FormErrors>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submissionState === "pending") return;

    const form = event.currentTarget;
    const nextErrors = validateForm(form, { name: "Name", email: "Email address", subject: "Subject", enquiryType: "Enquiry type", message: "Message" });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setSubmissionState("error");
      setStatus("Please correct the highlighted fields before sending your enquiry.");
      form.querySelector<HTMLElement>(`[name="${Object.keys(nextErrors)[0]}"]`)?.focus();
      return;
    }

    setSubmissionState("pending");
    setStatus("Sending your enquiry…");

    try {
      const result = await submitContactEnquiry(new FormData(form));
      setStatus(result.message);
      setSubmissionState(result.ok ? "success" : "error");

      if (result.ok) {
        form.reset();
        setErrors({});
      }
    } catch {
      setSubmissionState("error");
      setStatus("We could not send your enquiry. Please try again later.");
    }
  }

  function clearError(name: string) {
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  }

  function errorProps(name: string) {
    return { "aria-invalid": Boolean(errors[name]), "aria-describedby": errors[name] ? `${name}-error` : undefined, onChange: () => clearError(name) };
  }

  return (
    <form noValidate onSubmit={handleSubmit} aria-busy={submissionState === "pending"} className="border border-[#D8D1C7] bg-[#EEEAE2] p-5 sm:p-8 lg:p-10">
      <div className="mb-7 flex flex-col gap-3 border-b border-[#D8D1C7] pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow text-[#80674F]">A note to Umair</p>
          <h2 id="enquiry-title" className="mt-2 font-serif text-3xl tracking-[-.045em] text-[#1E1D1B] sm:text-4xl">What would you like to discuss?</h2>
        </div>
        <p className="text-xs text-[#6D685F]"><span aria-hidden="true" className="text-[#80674F]">*</span> Required</p>
      </div>

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2 sm:gap-y-6">
        <label className={fieldClass}>
          <span>Name <span aria-hidden="true" className="text-[#80674F]">*</span></span>
          <input className={`${controlClass} ${errors.name ? "border-red-800" : ""}`} name="name" type="text" autoComplete="name" placeholder="Your name" required {...errorProps("name")} />
          {errors.name ? <span id="name-error" className="text-xs font-normal text-red-900" role="alert">{errors.name}</span> : null}
        </label>

        <label className={fieldClass}>
          <span>Email address <span aria-hidden="true" className="text-[#80674F]">*</span></span>
          <input className={`${controlClass} ${errors.email ? "border-red-800" : ""}`} name="email" type="email" autoComplete="email" placeholder="Your email address" required {...errorProps("email")} />
          {errors.email ? <span id="email-error" className="text-xs font-normal text-red-900" role="alert">{errors.email}</span> : null}
        </label>

        <label className={fieldClass}>
          <span>Subject <span aria-hidden="true" className="text-[#80674F]">*</span></span>
          <input className={`${controlClass} ${errors.subject ? "border-red-800" : ""}`} name="subject" type="text" placeholder="A short subject line" required {...errorProps("subject")} />
          {errors.subject ? <span id="subject-error" className="text-xs font-normal text-red-900" role="alert">{errors.subject}</span> : null}
        </label>

        <label className={fieldClass}>
          <span>Enquiry type <span aria-hidden="true" className="text-[#80674F]">*</span></span>
          <select className={`${controlClass} ${errors.enquiryType ? "border-red-800" : ""}`} name="enquiryType" defaultValue="" required {...errorProps("enquiryType")}>
            <option value="" disabled>Select an enquiry type</option>
            <option value="general">General enquiry</option>
            <option value="podcast">Podcast guest or invitation</option>
            <option value="collaboration">Collaboration</option>
            <option value="organisation">Organisation or institutional conversation</option>
          </select>
          {errors.enquiryType ? <span id="enquiryType-error" className="text-xs font-normal text-red-900" role="alert">{errors.enquiryType}</span> : null}
        </label>

        <label className={`${fieldClass} sm:col-span-2`}>
          <span>Message <span aria-hidden="true" className="text-[#80674F]">*</span></span>
          <textarea className={`${controlClass} min-h-40 resize-y leading-7 ${errors.message ? "border-red-800" : ""}`} name="message" rows={6} placeholder="Share a little about what you have in mind." required {...errorProps("message")} />
          {errors.message ? <span id="message-error" className="text-xs font-normal text-red-900" role="alert">{errors.message}</span> : null}
        </label>
      </div>

      <div className="mt-7 flex flex-col items-start gap-4 border-t border-[#D8D1C7] pt-6 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={submissionState === "pending"} className="inline-flex min-h-12 items-center justify-center gap-5 border border-[#1E1D1B] bg-[#1E1D1B] px-5 py-3 text-xs font-semibold uppercase tracking-[.12em] text-[#F6F5F0] transition-colors hover:border-[#494238] hover:bg-[#494238] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#80674F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EEEAE2] motion-reduce:transition-none">
          {submissionState === "pending" ? "Sending..." : "Send enquiry"} <span aria-hidden="true">↗</span>
        </button>
        <p className="max-w-sm text-xs leading-6 text-[#6D685F]">Fields marked with an asterisk are required.</p>
      </div>

      <p className={`mt-4 min-h-5 text-xs leading-5 ${submissionState === "success" ? "text-emerald-800" : submissionState === "error" ? "text-red-900" : "text-[#6D685F]"}`} role={submissionState === "error" ? "alert" : "status"} aria-live="polite">{status}</p>
    </form>
  );
}
