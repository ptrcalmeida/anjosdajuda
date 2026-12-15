"use client";

import Link from "next/link";
import { useState } from "react";
import { waLink } from "@/lib/site";

export interface Field {
  name: string;
  label: string;
  type?: "text" | "tel" | "email" | "select" | "textarea";
  options?: string[];
  required?: boolean;
  autoComplete?: string;
  maxLength?: number;
}

/**
 * Formulário que não guarda dados no site: monta uma mensagem e abre o
 * WhatsApp da ONG, onde uma pessoa da equipe responde.
 */
export function WhatsAppForm({
  id,
  intro,
  fields,
  submitLabel,
}: {
  id: string;
  intro: string;
  fields: Field[];
  submitLabel: string;
}) {
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    if (!consent) {
      setError("Marque a caixa de consentimento para continuar.");
      return;
    }
    const lines = fields
      .map((f) => {
        const v = String(form.get(f.name) ?? "").trim();
        return v ? `*${f.label}:* ${v}` : "";
      })
      .filter(Boolean);
    const text = `${intro}\n\n${lines.join("\n")}`;
    setError("");
    setSent(true);
    window.open(waLink(text), "_blank", "noopener,noreferrer");
  }

  const inputClass =
    "w-full rounded-lg border border-[#E9D5FF] bg-white px-3 py-2.5 text-[#1A103C] focus:border-[#7E22CE] focus:outline-none";

  return (
    <form id={id} onSubmit={onSubmit} className="grid gap-4" noValidate={false}>
      {fields.map((f) => (
        <label key={f.name} className="grid gap-1.5 text-sm font-semibold text-[#1A103C]">
          <span>
            {f.label}
            {f.required ? <span className="text-[#7E22CE]"> *</span> : <span className="font-normal text-[#7C6B8E]"> (opcional)</span>}
          </span>
          {f.type === "select" ? (
            <select name={f.name} required={f.required} className={inputClass} defaultValue="">
              <option value="" disabled>
                Selecione
              </option>
              {f.options?.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          ) : f.type === "textarea" ? (
            <textarea name={f.name} required={f.required} maxLength={f.maxLength ?? 600} rows={3} className={inputClass} />
          ) : (
            <input
              name={f.name}
              type={f.type ?? "text"}
              required={f.required}
              autoComplete={f.autoComplete}
              maxLength={f.maxLength ?? 120}
              className={inputClass}
            />
          )}
        </label>
      ))}

      <label className="flex items-start gap-3 text-sm text-[#7C6B8E]">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 h-4 w-4 accent-[#7E22CE]"
        />
        <span>
          Concordo em enviar estes dados para a equipe da Anjos d&apos;Ajuda pelo WhatsApp, só para
          tratar deste pedido. Veja a{" "}
          <Link href="/privacidade" className="text-[#7E22CE] underline">
            política de privacidade
          </Link>
          .
        </span>
      </label>

      {error && (
        <p role="alert" className="text-sm font-semibold text-[#B42318]">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="inline-flex items-center justify-center rounded-lg px-6 py-3 font-bold bg-[#25D366] text-white hover:bg-[#1da851] transition-colors"
      >
        {submitLabel}
      </button>
      <p className="text-xs text-[#7C6B8E]" aria-live="polite">
        {sent
          ? "Abrimos o WhatsApp com sua mensagem pronta. Falta só tocar em enviar."
          : "O site não guarda estes dados: eles vão direto para o WhatsApp da ONG, e uma pessoa da equipe responde."}
      </p>
    </form>
  );
}
