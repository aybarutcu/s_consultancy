"use client";

import { useState, type FormEvent } from "react";
import type { Dict } from "@/dictionaries/en";
import type { Locale } from "@/lib/i18n";

type Status = "idle" | "sending" | "success" | "error";

const field =
  "w-full rounded-lg border border-field bg-white px-4 py-3 text-base text-navy outline-none transition focus:border-shu focus:ring-2 focus:ring-shu/20";

export function ContactForm({
  lang,
  t,
  privacyHref,
}: {
  lang: Locale;
  t: Dict["contact"]["form"];
  privacyHref: string;
}) {
  const [consentBefore, consentAfter] = t.consent.split(t.consentLink);
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, lang }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate={false}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block space-y-1.5 text-sm font-medium">
          {t.name}
          <input name="name" required maxLength={120} autoComplete="name" className={field} />
        </label>
        <label className="block space-y-1.5 text-sm font-medium">
          {t.company}
          <input name="company" maxLength={160} autoComplete="organization" className={field} />
        </label>
      </div>
      <label className="block space-y-1.5 text-sm font-medium">
        {t.email}
        <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
      </label>
      <label className="block space-y-1.5 text-sm font-medium">
        {t.message}
        <textarea name="message" required rows={6} maxLength={4000} className={field} />
      </label>

      {/* honeypot: hidden from people, tempting for bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="flex items-start gap-3 text-sm text-mute">
        <input name="consent" type="checkbox" required className="mt-1 h-4 w-4 accent-shu" />
        <span>
          {consentBefore}
          <a
            href={privacyHref}
            target="_blank"
            className="font-medium text-navy underline underline-offset-2 hover:text-shu-deep"
          >
            {t.consentLink}
          </a>
          {consentAfter}
        </span>
      </label>

      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-full bg-shu-cta px-8 py-3 font-semibold text-white transition hover:bg-shu-deep disabled:opacity-60"
      >
        {status === "sending" ? t.sending : t.send}
      </button>

      <div aria-live="polite" className="min-h-6 text-sm">
        {status === "success" && <p className="text-navy">✓ {t.success}</p>}
        {status === "error" && <p className="text-shu-deep">{t.error}</p>}
      </div>
    </form>
  );
}
