"use client";

import { useState, type FormEvent } from "react";
import { submitBookingRequest } from "@/app/book-me/actions";
import { validateForm, type FormErrors } from "@/lib/form-validation";

const requestTypes = [
  { value: "podcast-guest", title: "Be a guest on my podcast", detail: "Share a story, experience, or perspective." },
  { value: "collaboration", title: "Collaboration", detail: "Propose a creative or professional idea." },
  { value: "institutional-conversation", title: "Institutional conversation", detail: "Arrange a conversation with an institution or organisation." },
];
const locations = [
  { value: "your-location", title: "At your location", detail: "Guest / organiser" },
  { value: "umair-location", title: "At my location", detail: "Umair" },
  { value: "podcast-studio", title: "At a podcast studio", detail: "Studio setting" },
];
const fieldClass = "grid min-w-0 content-start gap-2 text-xs font-semibold text-[#E6E1D9]";
const inputClass = "min-h-[3.2rem] w-full rounded-none border border-[#5A4328] bg-[#0D0A08] px-4 py-3 text-base font-normal text-[#F3EEE6] placeholder:text-[#BCA98C] transition-colors hover:border-[#D1AE78] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D1AE78] focus-visible:ring-offset-2 focus-visible:ring-offset-[#17130F] motion-reduce:transition-none";
const optionCardClass = "flex min-h-[6.25rem] w-full flex-col justify-between gap-3 border border-[#5A4328] bg-[#0D0A08] p-4 transition-colors hover:border-[#D1AE78] peer-checked:border-[#D1AE78] peer-checked:bg-[#2A1F14] peer-checked:ring-1 peer-checked:ring-[#D1AE78] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#D1AE78] motion-reduce:transition-none";

type BookingErrorKey = "fullName" | "email" | "phone" | "requestType" | "preferredLocation" | "topic";

function ErrorText({ id, children }: { id: string; children?: string }) {
  return children ? <span id={id} className="text-xs font-medium leading-5 text-red-300" role="alert">{children}</span> : null;
}

export function BookingRequestForm() {
  const [errors, setErrors] = useState<Partial<Record<BookingErrorKey, string>>>({});
  const [status, setStatus] = useState("");
  const [submissionState, setSubmissionState] = useState<"idle" | "pending" | "success" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submissionState === "pending") return;

    const form = event.currentTarget;
    const values = new FormData(form);
    const nextErrors: FormErrors = validateForm(form, {
      fullName: "Full name",
      email: "Email address",
      requestType: "Request type",
      preferredLocation: "Preferred location",
      topic: "What is your story or pitch?",
    });

    if (!requestTypes.some((option) => option.value === values.get("requestType"))) {
      nextErrors.requestType = "Choose a valid request type.";
    }
    if (!locations.some((option) => option.value === values.get("preferredLocation"))) {
      nextErrors.preferredLocation = "Choose a valid preferred location.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setSubmissionState("error");
      setStatus("Please correct the highlighted fields before sending your request.");
      form.querySelector<HTMLElement>(`[name="${Object.keys(nextErrors)[0]}"]`)?.focus();
      return;
    }

    setSubmissionState("pending");
    setStatus("Sending your booking request...");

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

  function clearError(name: BookingErrorKey) {
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  }

  return (
    <form noValidate onSubmit={handleSubmit} aria-busy={submissionState === "pending"} className="min-w-0 border border-[#40352B] bg-[#17130F] p-5 shadow-2xl shadow-black/30 sm:p-8 lg:p-10">
      <div className="mb-8 flex flex-col gap-3 border-b border-[#40352B] pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[9px] font-semibold uppercase leading-relaxed tracking-[.15em] text-[#D5C3AD]">Booking request</p>
          <h2 className="mt-2 font-serif text-[clamp(1.8rem,3vw,2.55rem)] font-normal leading-tight tracking-[-.055em] text-[#F6F5F0]">Tell me a little more.</h2>
        </div>
        <p className="text-xs text-[#D4C3A8]"><span aria-hidden="true" className="text-[#D1AE78]">*</span> Required fields</p>
      </div>

      <div className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
        <label className={fieldClass}>
          <span>Full name <span aria-hidden="true" className="text-[#D5C3AD]">*</span></span>
          <input className={inputClass} name="fullName" autoComplete="name" placeholder="Your name" required aria-invalid={Boolean(errors.fullName)} aria-describedby={errors.fullName ? "booking-fullName-error" : undefined} onChange={() => clearError("fullName")} />
          <ErrorText id="booking-fullName-error">{errors.fullName}</ErrorText>
        </label>
        <label className={fieldClass}>
          <span>Organisation / Institution</span>
          <input className={inputClass} name="organisation" autoComplete="organization" placeholder="Where you’re joining from" />
        </label>
        <label className={fieldClass}>
          <span>Email address <span aria-hidden="true" className="text-[#D5C3AD]">*</span></span>
          <input className={inputClass} name="email" type="email" autoComplete="email" placeholder="you@example.com" required aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "booking-email-error" : undefined} onChange={() => clearError("email")} />
          <ErrorText id="booking-email-error">{errors.email}</ErrorText>
        </label>
        <label className={fieldClass}>
          <span>Phone / WhatsApp</span>
          <input className={inputClass} name="phone" type="tel" autoComplete="tel" placeholder="Include your country code" aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "booking-phone-error" : undefined} onChange={() => clearError("phone")} />
          <ErrorText id="booking-phone-error">{errors.phone}</ErrorText>
        </label>

        <fieldset className="col-span-full min-w-0 border-0 p-0" aria-invalid={Boolean(errors.requestType)} aria-describedby={errors.requestType ? "booking-requestType-error" : undefined}>
          <legend id="booking-requestType-label" className="mb-3 text-xs font-semibold text-[#E6E1D9]">Request type <span aria-hidden="true" className="text-[#D5C3AD]">*</span></legend>
          <div role="radiogroup" aria-labelledby="booking-requestType-label" className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {requestTypes.map((type) => (
              <label className="relative flex min-w-0 cursor-pointer" key={type.value}>
                <input className="peer sr-only" type="radio" name="requestType" value={type.value} required onChange={() => clearError("requestType")} />
                <span className={optionCardClass}><span className="font-serif text-[.95rem] leading-snug text-white">{type.title}</span><span className="text-[.7rem] leading-relaxed text-[#D4C3A8]">{type.detail}</span></span>
              </label>
            ))}
          </div>
          <ErrorText id="booking-requestType-error">{errors.requestType}</ErrorText>
        </fieldset>

        <fieldset className="col-span-full min-w-0 border-0 p-0" aria-invalid={Boolean(errors.preferredLocation)} aria-describedby={errors.preferredLocation ? "booking-preferredLocation-error" : undefined}>
          <legend id="booking-preferredLocation-label" className="mb-3 text-xs font-semibold text-[#E6E1D9]">Preferred location <span aria-hidden="true" className="text-[#D5C3AD]">*</span></legend>
          <div role="radiogroup" aria-labelledby="booking-preferredLocation-label" className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {locations.map((location) => (
              <label className="relative flex min-w-0 cursor-pointer" key={location.value}>
                <input className="peer sr-only" type="radio" name="preferredLocation" value={location.value} required onChange={() => clearError("preferredLocation")} />
                <span className={optionCardClass}><span className="font-serif text-[.95rem] leading-snug text-white">{location.title}</span><span className="text-[.7rem] leading-relaxed text-[#D4C3A8]">{location.detail}</span></span>
              </label>
            ))}
          </div>
          <ErrorText id="booking-preferredLocation-error">{errors.preferredLocation}</ErrorText>
        </fieldset>

        <label className={fieldClass}>
          <span>Preferred date <span className="font-normal text-[#BCA98C]">(optional)</span></span>
          <input className={inputClass} name="preferredDate" type="date" />
        </label>
        <label className={`${fieldClass} col-span-full`}>
          <span>What is your story or pitch? <span aria-hidden="true" className="text-[#D5C3AD]">*</span></span>
          <textarea className={`${inputClass} min-h-[9rem] resize-y leading-relaxed`} name="topic" rows={5} placeholder="What would you like to discuss?" required aria-invalid={Boolean(errors.topic)} aria-describedby={errors.topic ? "booking-topic-error" : undefined} onChange={() => clearError("topic")} />
          <ErrorText id="booking-topic-error">{errors.topic}</ErrorText>
        </label>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-4">
        <button type="submit" disabled={submissionState === "pending"} className="inline-flex min-h-[3.1rem] items-center justify-center gap-6 border border-[#D1AE78] bg-[#D1AE78] px-5 py-3 text-xs font-bold uppercase tracking-[.08em] text-[#1A130D] transition-colors hover:border-[#E3C58F] hover:bg-[#E3C58F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3EEE6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#17130F] motion-reduce:transition-none">
          {submissionState === "pending" ? "Sending..." : "Submit Pitch"} <span aria-hidden="true">↗</span>
        </button>
        <p className="text-xs leading-relaxed text-[#D4C3A8]">All requests are subject to confirmation.</p>
      </div>
      <p className={`mt-6 border-t border-[#40352B] pt-4 text-xs leading-relaxed ${submissionState === "success" ? "text-emerald-300" : submissionState === "error" ? "text-red-300" : "text-[#E0D2BD]"}`} role={submissionState === "error" ? "alert" : "status"} aria-live="polite">{status}</p>
    </form>
  );
}
