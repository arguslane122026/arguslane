"use client";

import { useState } from "react";
import { services } from "@/lib/content";

type Status = "idle" | "sending" | "sent" | "error";

const inputClass =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-base text-ink placeholder:text-muted/60 outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/15";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-accent/30 bg-accent-light p-10 text-center">
        <h3 className="text-2xl font-semibold text-primary">Thank you!</h3>
        <p className="mt-3 text-muted">
          We have received your message and will get back to you shortly.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-semibold text-primary hover:text-accent-dark"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-5 rounded-2xl border border-line bg-white p-6 shadow-xl shadow-primary/10 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-ink/80">Full name</span>
          <input name="name" required autoComplete="name" className={inputClass} placeholder="Jane Doe" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-ink/80">Work email</span>
          <input name="email" type="email" required autoComplete="email" className={inputClass} placeholder="jane@company.com" />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-ink/80">Company</span>
          <input name="company" autoComplete="organization" className={inputClass} placeholder="Company name" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-ink/80">Interested in</span>
          <select name="service" defaultValue="" className={`${inputClass} appearance-none`}>
            <option value="">Select a service</option>
            {services.map((s) => (
              <option key={s.title} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Other">Something else</option>
          </select>
        </label>
      </div>
      <label className="block">
        <span className="mb-2 block text-sm font-medium text-ink/80">How can we help?</span>
        <textarea
          name="message"
          required
          rows={5}
          className={`${inputClass} resize-y`}
          placeholder="Tell us about your goals, challenges or project idea..."
        />
      </label>

      {status === "error" && (
        <p className="text-sm text-red-600" role="alert">
          Something went wrong. Please try again.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-primary/25 transition hover:bg-primary-dark disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
