"use client";

import { useState, type FormEvent } from "react";
import { validateForm, type FormErrors } from "@/lib/form-validation";
import { submitBookingRequest } from "@/app/book-me/actions";

const requestTypes = [
  {
    value: "podcast-guest",
    title: "Be a guest on my podcast",
    detail: "Share a story, experience, or perspective.",
  },
  {
    value: "collaboration",
    title: "Collaboration",
    detail: "Propose a creative or professional idea.",
  },
  {
    value: "institutional-conversation",
    title: "Institutional conversation",
    detail: "Arrange a conversation with an institution or organisation.",
  },
];

const locations = [
  { value: "your-location", title: "At your location", detail: "Guest / organiser" },
  { value: "umair-location", title: "At my location", detail: "Umair" },
  { value: "podcast-studio", title: "At a podcast studio", detail: "Studio setting" },
];

const fieldClass = "grid min-w-0 content-start gap-2 text-xs font-semibold text-[#E6E1D9]";
const inputClass = "min-h-[3.2rem] w-full rounded-none border border-[#555047] bg-[#201F1D] px-4 py-3 text-base font-normal text-[#F6F5F0] placeholder:text-[#AAA49A] transition-colors hover:border-[#B89B7A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5C3AD] focus-visible:ring-offset-2 focus-visible:ring-offset-[#252421] motion-reduce:transition-none";
const optionCardClass = "flex min-h-[6.25rem] w-full flex-col justify-between gap-3 border border-[#555047] bg-[#201F1D] p-4 transition-colors hover:border-[#B89B7A] peer-checked:border-[#D5C3AD] peer-checked:bg-[#35312B] peer-checked:ring-1 peer-checked:ring-[#B89B7A] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#D5C3AD] motion-reduce:transition-none";

export function BookingRequestForm() {
  const [status, setStatus] = useState("");
  const [submissionState, setSubmissionState] = useState<"idle" | "pending" | "success" | "error">("idle");
  const [errors, setErrors] = useState<FormErrors>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submissionState === "pending") return;

    const form = event.currentTarget;
    const nextErrors = validateForm(form, { fullName: "Full name", email: "Email address", requestType: "Request type", preferredLocation: "Preferred location", topic: "Topic / Purpose" });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setSubmissionState("error");
      setStatus("Please correct the highlighted fields before sending your request.");
      form.querySelector<HTMLElement>(`[name="${Object.keys(nextErrors)[0]}"]`)?.focus();
      return;
    }

    setSubmissionState("pending");
    setStatus("Sending your booking request…");

    try {
      const result = await submitBookingRequest(new FormData(form));
      setStatus(result.message);
      setSubmissionState(result.ok ? "success" : "error");

      if (result.ok) {
        form.reset();
        setErrors({});
      }
    } catch {
      setSubmissionState("error");
      setStatus("We could not send your booking request. Please try again later.");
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
    <form noValidate onSubmit={handleSubmit} aria-busy={submissionState === "pending"} className="min-w-0 border border-[#423E37] bg-[#252421] p-5 shadow-2xl shadow-black/20 sm:p-8 lg:p-10">
      <div className="mb-8 flex flex-col gap-3 border-b border-[#423E37] pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[9px] font-semibold uppercase leading-relaxed tracking-[.15em] text-[#D5C3AD]">Booking request</p>
          <h2 className="mt-2 font-serif text-[clamp(1.8rem,3vw,2.55rem)] font-normal leading-tight tracking-[-.055em] text-[#F6F5F0]">Tell me a little more.</h2>
        </div>
        <p className="text-xs text-[#C8C2B9]"><span aria-hidden="true" className="text-[#D5C3AD]">*</span> Required fields</p>
      </div>

      <div className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
        <label className={fieldClass}>
          <span>Full name <span aria-hidden="true" className="text-[#D5C3AD]">*</span></span>
          <input className={`${inputClass} ${errors.fullName ? "border-red-400" : ""}`} name="fullName" autoComplete="name" placeholder="Your name" required {...errorProps("fullName")} />
          {errors.fullName ? <span id="fullName-error" className="text-xs font-normal text-red-300" role="alert">{errors.fullName}</span> : null}
        </label>

        <label className={fieldClass}>
          <span>Organisation / Institution</span>
          <input className={inputClass} name="organisation" autoComplete="organization" placeholder="Where you’re joining from" />
        </label>

        <label className={fieldClass}>
          <span>Email address <span aria-hidden="true" className="text-[#D5C3AD]">*</span></span>
          <input className={`${inputClass} ${errors.email ? "border-red-400" : ""}`} name="email" type="email" autoComplete="email" placeholder="you@example.com" required {...errorProps("email")} />
          {errors.email ? <span id="email-error" className="text-xs font-normal text-red-300" role="alert">{errors.email}</span> : null}
        </label>

        <label className={fieldClass}>
          <span>Phone / WhatsApp</span>
          <input className={`${inputClass} ${errors.phone ? "border-red-400" : ""}`} name="phone" type="tel" autoComplete="tel" placeholder="Include your country code" {...errorProps("phone")} />
          {errors.phone ? <span id="phone-error" className="text-xs font-normal text-red-300" role="alert">{errors.phone}</span> : null}
        </label>

        <fieldset aria-invalid={Boolean(errors.requestType)} aria-describedby={errors.requestType ? "requestType-error" : undefined} className="col-span-full min-w-0 border-0 p-0">
          <legend className="mb-3 text-xs font-semibold text-[#E6E1D9]">Request type <span aria-hidden="true" className="text-[#D5C3AD]">*</span></legend>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {requestTypes.map((type) => (
              <label className="relative flex min-w-0 cursor-pointer" key={type.value}>
                <input className="peer sr-only" type="radio" name="requestType" value={type.value} required onChange={() => clearError("requestType")} />
                <span className={optionCardClass}>
                  <span className="font-serif text-[.95rem] leading-snug text-[#F6F5F0]">{type.title}</span>
                  <span className="text-[.7rem] leading-relaxed text-[#C8C2B9]">{type.detail}</span>
                </span>
              </label>
            ))}
          </div>
          {errors.requestType ? <p id="requestType-error" className="mt-2 text-xs text-red-300" role="alert">{errors.requestType}</p> : null}
        </fieldset>

        <fieldset aria-invalid={Boolean(errors.preferredLocation)} aria-describedby={errors.preferredLocation ? "preferredLocation-error" : undefined} className="col-span-full min-w-0 border-0 p-0">
          <legend className="mb-3 text-xs font-semibold text-[#E6E1D9]">Preferred location <span aria-hidden="true" className="text-[#D5C3AD]">*</span></legend>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {locations.map((location) => (
              <label className="relative flex min-w-0 cursor-pointer" key={location.value}>
                <input className="peer sr-only" type="radio" name="preferredLocation" value={location.value} required onChange={() => clearError("preferredLocation")} />
                <span className={optionCardClass}>
                  <span className="font-serif text-[.95rem] leading-snug text-[#F6F5F0]">{location.title}</span>
                  <span className="text-[.7rem] leading-relaxed text-[#C8C2B9]">{location.detail}</span>
                </span>
              </label>
            ))}
          </div>
          {errors.preferredLocation ? <p id="preferredLocation-error" className="mt-2 text-xs text-red-300" role="alert">{errors.preferredLocation}</p> : null}
        </fieldset>

        <label className={fieldClass}>
          <span>Preferred date <span className="font-normal text-[#AAA49A]">(optional)</span></span>
          <input className={inputClass} name="preferredDate" type="date" />
        </label>

        <label className={`${fieldClass} col-span-full`}>
          <span>Topic / Purpose <span aria-hidden="true" className="text-[#D5C3AD]">*</span></span>
          <textarea className={`${inputClass} min-h-[9rem] resize-y leading-relaxed ${errors.topic ? "border-red-400" : ""}`} name="topic" rows={5} placeholder="What would you like to discuss?" required {...errorProps("topic")} />
          {errors.topic ? <span id="topic-error" className="text-xs font-normal text-red-300" role="alert">{errors.topic}</span> : null}
        </label>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-4">
        <button type="submit" disabled={submissionState === "pending"} className="inline-flex min-h-[3.1rem] items-center justify-center gap-6 border border-[#D5C3AD] bg-[#D5C3AD] px-5 py-3 text-xs font-semibold uppercase tracking-[.08em] text-[#1E1D1B] transition-colors hover:border-[#E5D7C5] hover:bg-[#E5D7C5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6F5F0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#252421] motion-reduce:transition-none">
          {submissionState === "pending" ? "Sending..." : "Send booking request"} <span aria-hidden="true">↗</span>
        </button>
        <p className="text-xs leading-relaxed text-[#C8C2B9]">All requests are subject to confirmation.</p>
      </div>

      <p className={`mt-6 min-h-5 border-t border-[#423E37] pt-4 text-xs leading-relaxed ${submissionState === "success" ? "text-emerald-300" : submissionState === "error" ? "text-red-300" : "text-[#D0CBC2]"}`} role={submissionState === "error" ? "alert" : "status"} aria-live="polite">{status}</p>
    </form>
  );
}
