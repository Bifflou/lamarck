"use client";

import { useState } from "react";
import { Check } from "@phosphor-icons/react";

const subjects = [
  "Un projet de transformation",
  "Une formation Lamarck Institute",
  "Une candidature",
  "Une demande presse ou partenariat",
  "Autre demande",
];

type Errors = Partial<Record<"name" | "email" | "message" | "consent", string>>;

const field =
  "mt-2 w-full border border-line bg-paper px-4 py-3 text-ink placeholder:text-muted/80 transition-colors focus:border-ink aria-[invalid=true]:border-danger";

/**
 * Formulaire de maquette : la validation est réelle, l'envoi est simulé
 * (aucun serveur n'est branché).
 */
export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  function validate(data: FormData): Errors {
    const e: Errors = {};
    if (!String(data.get("name") ?? "").trim()) e.name = "Indiquez votre nom.";
    const email = String(data.get("email") ?? "").trim();
    if (!email) e.email = "Indiquez votre adresse e-mail.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Cette adresse e-mail n'est pas valide.";
    if (String(data.get("message") ?? "").trim().length < 20)
      e.message = "Décrivez votre demande en quelques phrases (20 caractères minimum).";
    if (!data.get("consent")) e.consent = "Votre accord est nécessaire pour que nous puissions vous répondre.";
    return e;
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const e = validate(new FormData(form));
    setErrors(e);
    if (Object.keys(e).length) {
      const first = form.querySelector<HTMLElement>(`[name="${Object.keys(e)[0]}"]`);
      first?.focus();
      return;
    }
    setStatus("sending");
    await new Promise((r) => setTimeout(r, 900));
    setStatus("sent");
  }

  if (status === "sent") {
    return (
      <div role="status" className="border-t border-ink pt-10">
        <span className="grid size-12 place-items-center rounded-full bg-print text-on-print">
          <Check size={22} weight="bold" aria-hidden />
        </span>
        <p className="mt-6 t-h3">Message envoyé.</p>
        <p className="mt-3 max-w-[46ch] text-muted">
          Merci. La bonne personne chez Lamarck vous répondra par e-mail.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="btn btn-ghost mt-8">
          Envoyer un autre message
        </button>
      </div>
    );
  }

  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-2 t-small text-danger">
        {errors[k]}
      </p>
    ) : null;

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-6 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className="t-small font-medium">
          Nom et prénom
        </label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
          className={field}
        />
        {err("name")}
      </div>
      <div>
        <label htmlFor="company" className="t-small font-medium">
          Société <span className="font-normal text-muted">(facultatif)</span>
        </label>
        <input id="company" name="company" autoComplete="organization" className={field} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="email" className="t-small font-medium">
          Adresse e-mail professionnelle
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={field}
        />
        {err("email")}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="subject" className="t-small font-medium">
          Objet de votre demande
        </label>
        <select id="subject" name="subject" className={`${field} appearance-none`} defaultValue={subjects[0]}>
          {subjects.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className="t-small font-medium">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : "message-help"}
          className={`${field} resize-y`}
        />
        {errors.message ? (
          err("message")
        ) : (
          <p id="message-help" className="mt-2 t-small text-muted">
            Contexte, enjeux, calendrier : quelques lignes suffisent.
          </p>
        )}
      </div>
      <div className="sm:col-span-2">
        <label className="flex items-start gap-3 t-small text-muted">
          <input
            type="checkbox"
            name="consent"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            className="mt-0.5 size-4 shrink-0 accent-[var(--print-soft)]"
          />
          J&apos;accepte que Lamarck Group utilise ces informations pour répondre à ma demande.
        </label>
        {err("consent")}
      </div>
      <div className="sm:col-span-2">
        <button type="submit" disabled={status === "sending"} className="btn btn-primary disabled:opacity-60">
          {status === "sending" ? "Envoi en cours" : "Envoyer le message"}
        </button>
      </div>
    </form>
  );
}
