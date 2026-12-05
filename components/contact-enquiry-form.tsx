"use client";

import { useState, type FormEvent } from "react";
import { submitContactEnquiry } from "@/app/contact/actions";
import { validateForm, type FormErrors } from "@/lib/form-validation";

type EnquiryErrorKey = "name" | "email" | "subject" | "enquiryType" | "message";
const fieldClass = "grid min-w-0 gap-2 text-xs font-semibold tracking-[.02em] text-[#514D46]";
const controlClass = "min-h-12 w-full rounded-none border border-[#D8D1C7] bg-[#FBFAF7] px-4 py-3 text-base font-normal text-[#1E1D1B] placeholder:text-[#81796E] transition-colors hover:border-[#B89B7A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#80674F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F5F0] motion-reduce:transition-none";
const enquiryTypes = ["general", "podcast", "collaboration", "organisation"];

function ErrorText({ id, children }: { id: string; children?: string }) {
  return children ? <span id={id} className="text-xs font-medium leading-5 text-red-700" role="alert">{children}</span> : null;
}

export function ContactEnquiryForm() {
  const [errors, setErrors] = useState<Partial<Record<EnquiryErrorKey, string>>>({});
  const [status, setStatus] = useState("");
  const [submissionState, setSubmissionState] = useState<"idle" | "pending" | "success" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submissionState === "pending") return;

    const form = event.currentTarget;
    const values = new FormData(form);
    const nextErrors: FormErrors = validateForm(form, {
      name: "Name",
      email: "Email address",
      subject: "Subject",
      enquiryType: "Enquiry type",
      message: "Message",
    });
    if (!enquiryTypes.includes(String(values.get("enquiryType")))) {
      nextErrors.enquiryType = "Choose a valid enquiry type.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setSubmissionState("error");
      setStatus("Please correct the highlighted fields before sending your enquiry.");
      form.querySelector<HTMLElement>(`[name="${Object.keys(nextErrors)[0]}"]`)?.focus();
      return;
    }

    setSubmissionState("pending");
    setStatus("Sending your enquiry...");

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

  function clearError(name: EnquiryErrorKey) {
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  }

  return (
    <form noValidate onSubmit={handleSubmit} aria-busy={submissionState === "pending"} className="border border-[#D8D1C7] bg-[#EEEAE2] p-5 sm:p-8 lg:p-10">
      <div className="mb-7 flex flex-col gap-3 border-b border-[#D8D1C7] pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow text-[#80674F]">A note to Umair</p>
          <h2 id="enquiry-title" className="mt-2 font-serif text-[clamp(1.8rem,4vw,2.55rem)] tracking-[-.045em] text-[#1E1D1B]">What would you like to discuss?</h2>
        </div>
        <p className="text-xs text-[#6D685F]"><span aria-hidden="true" className="text-[#80674F]">*</span> Required</p>
      </div>

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2 sm:gap-y-6">
        <label className={fieldClass}>
          <span>Name <span aria-hidden="true" className="text-[#80674F]">*</span></span>
          <input className={controlClass} name="name" autoComplete="name" placeholder="Your name" required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "contact-name-error" : undefined} onChange={() => clearError("name")} />
          <ErrorText id="contact-name-error">{errors.name}</ErrorText>
        </label>
        <label className={fieldClass}>
          <span>Email address <span aria-hidden="true" className="text-[#80674F]">*</span></span>
          <input className={controlClass} name="email" type="email" autoComplete="email" placeholder="Your email address" required aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "contact-email-error" : undefined} onChange={() => clearError("email")} />
          <ErrorText id="contact-email-error">{errors.email}</ErrorText>
        </label>
        <label className={fieldClass}>
          <span>Subject <span aria-hidden="true" className="text-[#80674F]">*</span></span>
          <input className={controlClass} name="subject" type="text" placeholder="A short subject line" required aria-invalid={Boolean(errors.subject)} aria-describedby={errors.subject ? "contact-subject-error" : undefined} onChange={() => clearError("subject")} />
          <ErrorText id="contact-subject-error">{errors.subject}</ErrorText>
        </label>
        <label className={fieldClass}>
          <span>Enquiry type <span aria-hidden="true" className="text-[#80674F]">*</span></span>
          <select className={controlClass} name="enquiryType" defaultValue="" required aria-invalid={Boolean(errors.enquiryType)} aria-describedby={errors.enquiryType ? "contact-enquiryType-error" : undefined} onChange={() => clearError("enquiryType")}>
            <option value="" disabled>Select an enquiry type</option>
            <option value="general">General enquiry</option>
            <option value="podcast">Podcast guest or invitation</option>
            <option value="collaboration">Collaboration</option>
            <option value="organisation">Organisation or institutional conversation</option>
          </select>
          <ErrorText id="contact-enquiryType-error">{errors.enquiryType}</ErrorText>
        </label>
        <label className={`${fieldClass} sm:col-span-2`}>
          <span>Message <span aria-hidden="true" className="text-[#80674F]">*</span></span>
          <textarea className={`${controlClass} min-h-40 resize-y leading-7`} name="message" rows={6} placeholder="Share a little about what you have in mind." required aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "contact-message-error" : undefined} onChange={() => clearError("message")} />
          <ErrorText id="contact-message-error">{errors.message}</ErrorText>
        </label>
      </div>

      <div className="mt-7 flex flex-col items-start gap-4 border-t border-[#D8D1C7] pt-6 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={submissionState === "pending"} className="inline-flex min-h-12 items-center justify-center gap-5 border border-[#1E1D1B] bg-[#1E1D1B] px-5 py-3 text-xs font-semibold uppercase tracking-[.12em] text-[#F6F5F0] transition-colors hover:border-[#494238] hover:bg-[#494238] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#80674F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EEEAE2] motion-reduce:transition-none">
          {submissionState === "pending" ? "Sending..." : "Submit enquiry"} <span aria-hidden="true">↗</span>
        </button>
        <p className="max-w-sm text-xs leading-6 text-[#6D685F]">Fields marked with an asterisk are required.</p>
      </div>
      <p className={`mt-4 min-h-5 text-xs leading-5 ${submissionState === "success" ? "text-emerald-800" : submissionState === "error" ? "text-red-900" : "text-[#514D46]"}`} role={submissionState === "error" ? "alert" : "status"} aria-live="polite">{status}</p>
    </form>
  );
}
