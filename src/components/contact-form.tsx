"use client";

import { Send } from "lucide-react";
import { type FormEvent, useState } from "react";
import { services } from "@/lib/site-data";

type Status =
  | { type: "idle"; message: "" }
  | { type: "success"; message: string }
  | { type: "error"; message: string };

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ type: "idle", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    setIsSubmitting(true);
    setStatus({ type: "idle", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message ?? "Zprávu se nepodařilo odeslat.");
      }

      form.reset();
      setStatus({
        type: "success",
        message: "Zpráva je odeslaná. Ozveme se vám co nejdříve.",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Zprávu se nepodařilo odeslat. Zavolejte nám prosím.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="grid gap-4" onSubmit={onSubmit}>
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <label className="grid gap-2">
        <span className="text-sm font-medium text-neutral-900">Jméno a příjmení</span>
        <input
          className="h-12 rounded-md border border-neutral-300 bg-white px-3 text-neutral-950 outline-none transition-colors focus:border-neutral-950"
          name="name"
          required
          minLength={2}
          autoComplete="name"
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2">
          <span className="text-sm font-medium text-neutral-900">E-mail</span>
          <input
            className="h-12 rounded-md border border-neutral-300 bg-white px-3 text-neutral-950 outline-none transition-colors focus:border-neutral-950"
            name="email"
            type="email"
            required
            autoComplete="email"
          />
        </label>
        <label className="grid gap-2">
          <span className="text-sm font-medium text-neutral-900">Telefon</span>
          <input
            className="h-12 rounded-md border border-neutral-300 bg-white px-3 text-neutral-950 outline-none transition-colors focus:border-neutral-950"
            name="phone"
            type="tel"
            autoComplete="tel"
          />
        </label>
      </div>

      <label className="grid gap-2">
        <span className="text-sm font-medium text-neutral-900">Typ zakázky</span>
        <select
          className="h-12 rounded-md border border-neutral-300 bg-white px-3 text-neutral-950 outline-none transition-colors focus:border-neutral-950"
          name="service"
          defaultValue=""
        >
          <option value="">Vyberte službu</option>
          {services.map((service) => (
            <option key={service.slug} value={service.navLabel}>
              {service.navLabel}
            </option>
          ))}
        </select>
      </label>

      <label className="grid gap-2">
        <span className="text-sm font-medium text-neutral-900">Zpráva</span>
        <textarea
          className="min-h-36 rounded-md border border-neutral-300 bg-white px-3 py-3 text-neutral-950 outline-none transition-colors focus:border-neutral-950"
          name="message"
          required
          minLength={10}
        />
      </label>

      <button
        className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-neutral-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:bg-neutral-400"
        type="submit"
        disabled={isSubmitting}
      >
        <Send aria-hidden="true" size={16} />
        {isSubmitting ? "Odesílám" : "Odeslat poptávku"}
      </button>

      {status.message ? (
        <p
          className={`rounded-md border px-3 py-2 text-sm ${
            status.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-900"
              : "border-red-200 bg-red-50 text-red-900"
          }`}
          role="status"
        >
          {status.message}
        </p>
      ) : null}
    </form>
  );
}
