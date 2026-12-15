"use client";

import { createPortal } from "react-dom";

export type ToastKind = "success" | "error" | "info";
export type ToastData = { id: number; kind: ToastKind; title: string; text?: string };

/** How long a toast stays up before it closes itself. */
export const TOAST_MS = 5000;

/*
 * No red: each state is told apart by icon, border weight and background.
 * Success on paper with a steel border, errors on umber, neutral updates on deep teal.
 */
const styles: Record<ToastKind, { box: string; icon: string; text: string }> = {
  success: { box: "border-accent bg-paper text-teal", icon: "text-teal", text: "text-teal/80" },
  error: { box: "border-umber bg-umber text-white", icon: "text-white", text: "text-white/80" },
  info: { box: "border-teal bg-teal text-white", icon: "text-white", text: "text-white/80" },
};

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

/** Check mark in a circle, shared by the toast and the form's thank-you panel. */
export function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg {...iconProps} className={className}>
      <circle cx="12" cy="12" r="9.5" />
      <path d="m8 12.5 2.75 2.75L16 9.75" />
    </svg>
  );
}

/** Warning triangle, used for errors in toasts and under form fields. */
export function WarningIcon({ className = "" }: { className?: string }) {
  return (
    <svg {...iconProps} className={className}>
      <path d="M10.3 3.9 2.6 17.2A2 2 0 0 0 4.3 20h15.4a2 2 0 0 0 1.7-2.8L13.7 3.9a2 2 0 0 0-3.4 0Z" />
      <path d="M12 9.5v4M12 16.75v.01" />
    </svg>
  );
}

export function InfoIcon({ className = "" }: { className?: string }) {
  return (
    <svg {...iconProps} className={className}>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M12 11v5.5M12 7.75v.01" />
    </svg>
  );
}

const icons = { success: CheckIcon, error: WarningIcon, info: InfoIcon };

/**
 * Message that slides in at the bottom right and closes itself after five seconds.
 * Rendered into <body> so no transformed parent can pin it in place.
 * Only shown after an action, so it never renders on the server.
 */
export default function Toast({ toast, onClose }: { toast: ToastData | null; onClose: () => void }) {
  if (!toast) return null;
  const s = styles[toast.kind];
  const Icon = icons[toast.kind];
  return createPortal(
    <div className="pointer-events-none fixed inset-x-4 bottom-4 z-[60] flex justify-end sm:inset-x-auto sm:bottom-6 sm:right-6">
      <div
        key={toast.id}
        role={toast.kind === "error" ? "alert" : "status"}
        className={`pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-xl border px-4 py-3.5 shadow-[0_12px_32px_-12px_rgb(9_35_40/0.35)] transition duration-300 starting:translate-y-3 starting:opacity-0 motion-reduce:transition-none ${s.box}`}
      >
        <Icon className={`mt-0.5 h-[1.125rem] w-[1.125rem] shrink-0 ${s.icon}`} />
        <div className="flex-1">
          <p className="text-[0.9375rem] font-medium">{toast.title}</p>
          {toast.text && <p className={`mt-1 text-sm leading-relaxed ${s.text}`}>{toast.text}</p>}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss message"
          className="-m-1 rounded p-1 opacity-60 transition hover:opacity-100"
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
