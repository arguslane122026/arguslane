"use client";

import { createPortal } from "react-dom";

export type ToastData = { id: number; kind: "success" | "error"; title: string; text?: string };

const styles = {
  success: { box: "border-accent/30 bg-accent-light", title: "text-accent" },
  error: { box: "border-red-200 bg-red-50", title: "text-red-700" },
};

/** Check mark in a circle, shared by the toast and the form's thank-you panel. */
export function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="m7.5 12.5 3 3 6-6.5" />
    </svg>
  );
}

function AlertIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 7.5v5.5M12 16.5v.01" />
    </svg>
  );
}

/**
 * Message that slides in at the top right, below the navbar.
 * Rendered into <body> so no transformed parent can pin it in place.
 * Only shown after an action, so it never renders on the server.
 */
export default function Toast({ toast, onClose }: { toast: ToastData | null; onClose: () => void }) {
  if (!toast) return null;
  const s = styles[toast.kind];
  return createPortal(
    <div className="pointer-events-none fixed inset-x-4 top-20 z-[60] flex justify-end sm:inset-x-auto sm:right-6 lg:top-24">
      <div
        key={toast.id}
        role={toast.kind === "error" ? "alert" : "status"}
        className={`pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-sm border p-4 shadow-lg transition duration-300 starting:translate-x-6 starting:opacity-0 motion-reduce:transition-none ${s.box}`}
      >
        {toast.kind === "success" ? (
          <CheckIcon className={`h-6 w-6 shrink-0 ${s.title}`} />
        ) : (
          <AlertIcon className={`h-6 w-6 shrink-0 ${s.title}`} />
        )}
        <div className="flex-1 pt-0.5">
          <p className={`font-semibold ${s.title}`}>{toast.title}</p>
          {toast.text && <p className="mt-1 text-sm leading-relaxed text-muted">{toast.text}</p>}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss message"
          className="-m-1 p-1 text-muted transition hover:text-ink"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </div>
    </div>,
    document.body,
  );
}
