"use client";

import { useEffect, useId, useRef, useState } from "react";
import Toast, { CheckIcon, TOAST_MS, WarningIcon, type ToastData } from "./Toast";
import { buttonClass } from "./Button";
import { flagEmoji, type CountryOption } from "@/lib/countries";
import {
  contactFields,
  emailError,
  phoneError,
  websiteError,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactInput,
} from "@/lib/contact-validation";

type Status = "idle" | "sending" | "sent";

/** Country code selected when the form opens. */
const DEFAULT_COUNTRY = "IN";
const inputClass = "field";
const labelClass = "mb-2 block text-sm font-medium text-ink";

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
      <p id={`${id}-${name}-error`} className="mt-2 flex items-start gap-1.5 text-sm text-ink">
        <WarningIcon className="mt-0.5 h-4 w-4 shrink-0" />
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
      website: value("website"),
    };

    const found = validateContact(input);
    if (Object.keys(found).length) {
      setErrors(found);
      setStatus("idle");
      const count = Object.keys(found).length;
      showToast({
        kind: "error",
        title: "Check the form",
        text: `${count === 1 ? "1 field needs" : `${count} fields need`} a quick fix before we can send this.`,
      });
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
          fax: value("fax"),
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
      showToast({ kind: "success", title: "Message sent", text: "Thanks. We will reply by email to set up a discovery call." });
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
      <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-line bg-card p-10 text-center">
        {toastEl}
        <CheckIcon className="h-12 w-12 text-accent" />
        <h3 className="type-title mt-4 text-ink">Thank you!</h3>
        <p className="mt-3 text-muted">
          We have received your message and will reply by email to set up a discovery call.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className={buttonClass("secondary", "sm", "mt-6")}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="relative space-y-5 rounded-2xl border border-line bg-card p-6 sm:p-8"
    >
      {toastEl}
      {/* Honeypot: hidden from people, often filled in by bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Fax
          <input name="fax" type="text" tabIndex={-1} autoComplete="off" />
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

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-website`} className={labelClass}>Website</label>
          <input
            {...field("website")}
            type="text"
            inputMode="url"
            maxLength={200}
            autoComplete="url"
            className={inputClass}
            placeholder="company.com"
            onBlur={(e) => setFieldError("website", websiteError(e.currentTarget.value))}
          />
          {fieldError("website")}
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className={labelClass}>Phone</label>
          <div className="flex">
            {/* The real <select> is stretched invisibly over the flag and code, so it keeps
                keyboard, screen reader and phone-picker support while looking like the inputs. */}
            <div className="field relative z-0 flex w-auto! shrink-0 items-center gap-2 rounded-r-none! pl-3! pr-2.5! focus-within:z-10">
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
              className={`${inputClass} -ml-px min-w-0 rounded-l-none! focus:z-10`}
              placeholder={country === "IN" ? "98765 43210" : "Phone number"}
              onBlur={(e) => {
                if (e.currentTarget.value.trim()) setFieldError("phone", phoneError(country, e.currentTarget.value));
              }}
            />
          </div>
          {fieldError("phone")}
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className={buttonClass("primary", "md", "w-full sm:w-auto")}
      >
        {status === "sending" ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
