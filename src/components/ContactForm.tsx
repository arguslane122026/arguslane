"use client";

import { useEffect, useId, useRef, useState } from "react";
import Toast, { CheckIcon, type ToastData } from "./Toast";
import { flagEmoji, type CountryOption } from "@/lib/countries";
import {
  contactFields,
  emailError,
  phoneError,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactInput,
} from "@/lib/contact-validation";

type Status = "idle" | "sending" | "sent";

/** Country code selected when the form opens. */
const DEFAULT_COUNTRY = "IN";
/** How long a toast stays up before it closes itself. */
const TOAST_MS = 6000;

const inputClass =
  "w-full rounded-sm border border-line bg-background px-4 py-3 text-base text-ink placeholder:text-muted/60 outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/15 aria-[invalid=true]:border-red-500";
const labelClass = "mb-2 block text-sm font-medium text-ink/80";

export default function ContactForm({ countries }: { countries: CountryOption[] }) {
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [country, setCountry] = useState(DEFAULT_COUNTRY);
  const selected = countries.find((c) => c.code === country) ?? countries[0];

  const [toast, setToast] = useState<ToastData | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const showToast = (t: Omit<ToastData, "id">) => {
    clearTimeout(toastTimer.current);
    setToast({ ...t, id: Date.now() });
    toastTimer.current = setTimeout(() => setToast(null), TOAST_MS);
  };
  const closeToast = () => {
    clearTimeout(toastTimer.current);
    setToast(null);
  };
  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const setFieldError = (name: ContactField, message: string | undefined) =>
    setErrors((prev) => ({ ...prev, [name]: message }));

  /** Ties a field to its label and error message, and clears the error once the visitor edits it. */
  const field = (name: ContactField) => ({
    id: `${id}-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id}-${name}-error` : undefined,
    onChange: () => {
      if (errors[name]) setFieldError(name, undefined);
    },
  });

  const fieldError = (name: ContactField) =>
    errors[name] && (
      <p id={`${id}-${name}-error`} className="mt-2 text-sm text-red-600">
        {errors[name]}
      </p>
    );

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "");
    const input: ContactInput = {
      first_name: value("first_name"),
      last_name: value("last_name"),
      email: value("email"),
      phone_country: value("phone_country"),
      phone: value("phone"),
      company: value("company"),
    };

    const found = validateContact(input);
    if (Object.keys(found).length) {
      setErrors(found);
      setStatus("idle");
      showToast({ kind: "error", title: "Please check the form", text: "A few fields need your attention." });
      const first = contactFields.find((f) => found[f]);
      if (first) (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }

    const params = new URLSearchParams(window.location.search);
    setErrors({});
    setStatus("sending");
    closeToast();
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...input,
          website: value("website"),
          // Where the visitor came from, for follow-up
          source_page: window.location.pathname,
          ...Object.fromEntries(
            ["utm_source", "utm_medium", "utm_campaign"].map((k) => [k, params.get(k) ?? ""]),
          ),
        }),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string; fields?: ContactErrors };
        if (body.fields) setErrors(body.fields);
        throw new Error(body.error);
      }
      setStatus("sent");
      showToast({ kind: "success", title: "Message sent", text: "Thank you. We will get back to you shortly." });
    } catch (err) {
      setStatus("idle");
      showToast({
        kind: "error",
        title: "Message not sent",
        text: err instanceof Error && err.message ? err.message : "Something went wrong. Please try again.",
      });
    }
  }

  const toastEl = <Toast toast={toast} onClose={closeToast} />;

  if (status === "sent") {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-sm border border-accent/30 bg-accent-light p-10 text-center">
        {toastEl}
        <CheckIcon className="h-12 w-12 text-accent" />
        <h3 className="mt-4 text-2xl font-semibold text-accent">Thank you!</h3>
        <p className="mt-3 text-muted">
          We have received your message and will get back to you shortly.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-semibold text-accent hover:text-ink"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="relative space-y-5 rounded-sm border border-line bg-background p-6 sm:p-8"
    >
      {toastEl}
      {/* Honeypot: hidden from people, often filled in by bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-first_name`} className={labelClass}>First name</label>
          <input {...field("first_name")} required maxLength={100} autoComplete="given-name" className={inputClass} placeholder="Jane" />
          {fieldError("first_name")}
        </div>
        <div>
          <label htmlFor={`${id}-last_name`} className={labelClass}>Last name</label>
          <input {...field("last_name")} required maxLength={100} autoComplete="family-name" className={inputClass} placeholder="Doe" />
          {fieldError("last_name")}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-email`} className={labelClass}>Work email</label>
          <input
            {...field("email")}
            type="email"
            required
            maxLength={320}
            autoComplete="email"
            className={inputClass}
            placeholder="jane@company.com"
            onBlur={(e) => {
              if (e.currentTarget.value.trim()) setFieldError("email", emailError(e.currentTarget.value));
            }}
          />
          {fieldError("email")}
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className={labelClass}>Phone</label>
          <div className="flex">
            {/* The real <select> is stretched invisibly over the flag and code, so it keeps
                keyboard, screen reader and phone-picker support while looking like the inputs. */}
            <div className="relative flex shrink-0 items-center gap-2 rounded-l-sm border border-r-0 border-line bg-background pl-3 pr-2.5 text-base text-ink transition focus-within:z-10 focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/15">
              <span aria-hidden="true" className="text-lg leading-none">{flagEmoji(selected.code)}</span>
              <span aria-hidden="true">+{selected.dial}</span>
              <svg aria-hidden="true" viewBox="0 0 12 12" className="h-3 w-3 text-muted" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M2.5 4.5 6 8l3.5-3.5" />
              </svg>
              <select
                name="phone_country"
                value={country}
                onChange={(e) => {
                  setCountry(e.target.value);
                  setFieldError("phone", undefined);
                }}
                aria-label="Country code"
                className="absolute inset-0 h-full w-full cursor-pointer text-base opacity-0"
              >
                {countries.map((c) => (
                  <option key={c.code} value={c.code}>
                    {`${c.name} ${flagEmoji(c.code)} +${c.dial}`}
                  </option>
                ))}
              </select>
            </div>
            <input
              {...field("phone")}
              type="tel"
              inputMode="tel"
              required
              maxLength={20}
              autoComplete="tel-national"
              className={`${inputClass} min-w-0 rounded-l-none`}
              placeholder={country === "IN" ? "98765 43210" : "Phone number"}
              onBlur={(e) => {
                if (e.currentTarget.value.trim()) setFieldError("phone", phoneError(country, e.currentTarget.value));
              }}
            />
          </div>
          {fieldError("phone")}
        </div>
      </div>

      <div>
        <label htmlFor={`${id}-company`} className={labelClass}>Company</label>
        <input {...field("company")} maxLength={200} autoComplete="organization" className={inputClass} placeholder="Company name" />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full border border-line-strong px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.24em] text-ink transition hover:border-accent hover:text-accent disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
