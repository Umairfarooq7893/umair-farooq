"use client";

import { useState } from "react";

type ShareWritingButtonProps = { title: string };

export function ShareWritingButton({ title }: ShareWritingButtonProps) {
  const [message, setMessage] = useState("");

  async function shareWriting() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        setMessage("Sharing options opened.");
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setMessage("Link copied to clipboard.");
    } catch {
      setMessage("Copy is unavailable here. You can copy the page address from your browser.");
    }
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <button
        type="button"
        onClick={shareWriting}
        className="inline-flex min-h-11 items-center gap-2 border border-[#695538] px-4 py-2 text-xs uppercase tracking-[.14em] text-[#E8D2AF] transition-colors hover:bg-[#C6A16D]/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#C6A16D]"
      >
        Share this piece <span aria-hidden="true">↗</span>
      </button>
      <p className="min-h-5 text-xs text-[#CBB99F]" role="status" aria-live="polite">{message}</p>
    </div>
  );
}
