"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { waLink } from "@/lib/site";

export interface Field {
  name: string;
  label: string;
  type?: "text" | "tel" | "email" | "number" | "select" | "textarea" | "checkboxes";
  options?: string[];
  required?: boolean;
  autoComplete?: string;
  placeholder?: string;
  maxLength?: number;
  defaultValue?: string;
}

/**
 * Formulário que não guarda dados no site: monta uma mensagem e abre o
 * WhatsApp da ONG, onde uma pessoa da equipe responde.
 * `fields` aceita linhas: um array dentro do array vira duas colunas.
 */
export function WhatsAppForm({
  id,
  intro,
  fields,
  submitLabel,
  consentText,
  numero,
}: {
  id: string;
  intro: string;
  fields: (Field | Field[])[];
  submitLabel: string;
  consentText: string;
  /** Número de destino; sem ele, vai para o WhatsApp geral da ONG. */
  numero?: string;
}) {
  const uid = useId();
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const flat = fields.flat();

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    if (!form.get("consentimento")) {
      setError("Marque a caixa de autorização para continuar.");
      return;
    }
    const lines = flat
      .map((f) => {
        const v = f.type === "checkboxes" ? form.getAll(f.name).join(", ") : String(form.get(f.name) ?? "").trim();
        return v && v !== "0" ? `*${f.label}:* ${v}` : "";
      })
      .filter(Boolean);
    setError("");
    setSent(true);
    window.open(waLink(`${intro}\n\n${lines.join("\n")}`, numero), "_blank", "noopener,noreferrer");
  }

  function renderField(f: Field) {
    const fid = `${uid}-${f.name}`;
    const label = (
      <>
        {f.label} {f.required && <span className="req">*</span>}
      </>
    );
    if (f.type === "checkboxes") {
      return (
        <fieldset key={f.name} style={{ border: 0, padding: 0, margin: 0 }}>
          <legend style={{ fontWeight: 600, fontSize: ".95rem", marginBottom: 8 }}>{f.label}</legend>
          {f.options?.map((o) => (
            <label key={o} className="consent">
              <input type="checkbox" name={f.name} value={o} /> {o}
            </label>
          ))}
        </fieldset>
      );
    }
    return (
      <div key={f.name}>
        <label htmlFor={fid}>{label}</label>
        {f.type === "select" ? (
          <select id={fid} name={f.name} required={f.required} defaultValue={f.defaultValue ?? ""}>
            {!f.defaultValue && <option value="">Selecione</option>}
            {f.options?.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        ) : f.type === "textarea" ? (
          <textarea id={fid} name={f.name} required={f.required} maxLength={f.maxLength ?? 1000} placeholder={f.placeholder} />
        ) : (
          <input
            id={fid}
            name={f.name}
            type={f.type ?? "text"}
            required={f.required}
            autoComplete={f.autoComplete}
            placeholder={f.placeholder}
            maxLength={f.type === "number" ? undefined : f.maxLength ?? 120}
            min={f.type === "number" ? 0 : undefined}
            max={f.type === "number" ? 20 : undefined}
            defaultValue={f.defaultValue}
          />
        )}
      </div>
    );
  }

  return (
    <form id={id} className="form" onSubmit={onSubmit}>
      {fields.map((row, i) =>
        Array.isArray(row) ? (
          <div className="form__row" key={i}>
            {row.map(renderField)}
          </div>
        ) : (
          renderField(row)
        ),
      )}
      <label className="consent">
        <input type="checkbox" name="consentimento" value="sim" />{" "}
        <span>
          {consentText} <Link href="/privacidade">Política de privacidade</Link>.
        </span>
      </label>
      {error && (
        <p className="form-status form-status--err" role="alert">
          {error}
        </p>
      )}
      <button className="btn btn--primary btn--block" type="submit">
        {submitLabel}
      </button>
      <p className={sent ? "form-status form-status--ok" : "small muted"} role="status" style={{ margin: 0 }}>
        {sent
          ? "Abrimos o WhatsApp com sua mensagem pronta. Falta só tocar em enviar."
          : "O site não guarda estes dados: eles vão direto para o WhatsApp da ONG, e uma pessoa da equipe responde."}
      </p>
    </form>
  );
}
