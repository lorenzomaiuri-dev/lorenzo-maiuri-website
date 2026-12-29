"use client";

import { IconX } from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";
import { useContactModal } from "@/lib/context/contact-modal-context";
import { profile } from "@/lib/data/profile";

export default function ContactModal() {
  const { open, closeModal } = useContactModal();
  const [copied, setCopied] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  // Close on ESC
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    if (open) {
      document.addEventListener("keydown", handler);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [open, closeModal]);

  if (!open) return null;

  const copyEmail = async () => {
    await navigator.clipboard.writeText(profile.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: intentional — clicking the backdrop closes the dialog
    <div
      ref={overlayRef}
      onClick={(e) => {
        if (e.target === overlayRef.current) closeModal();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") closeModal();
      }}
      className="fixed inset-0 z-50 bg-black/60 flex items-end sm:items-center justify-center sm:px-4"
      role="presentation"
    >
      <div
        className="relative w-full sm:max-w-lg bg-canvas text-foreground rounded-t-3xl sm:rounded-3xl p-7 sm:p-9"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-title"
      >
        <button
          type="button"
          onClick={closeModal}
          // biome-ignore lint/a11y/noAutofocus: intentional — moves focus into the dialog when it opens
          autoFocus
          className="absolute top-5 right-5 p-1.5 cursor-pointer"
          aria-label="Close"
        >
          <IconX size={22} />
        </button>

        <h2 id="contact-title" className="heading pr-10">
          Tell me what you&apos;re building
        </h2>
        <p className="mt-3 text-muted">
          Write me a few lines, or book half an hour to talk it through. I usually reply within a
          day.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-4">
          <a href={`mailto:${profile.contact.email}`} className="button">
            Send an email
          </a>
          <a
            href={profile.contact.calUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link"
          >
            Book a call
          </a>
        </div>

        <p className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.95rem]">
          <span>{profile.contact.email}</span>
          <button
            type="button"
            onClick={copyEmail}
            className="link cursor-pointer"
            aria-live="polite"
          >
            {copied ? "Copied" : "Copy"}
          </button>
        </p>
      </div>
    </div>
  );
}
