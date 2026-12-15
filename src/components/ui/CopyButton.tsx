"use client";

import { useState } from "react";

export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="copy-field">
      <code>{text}</code>
      <button type="button" className="btn btn--primary btn--sm" onClick={handleCopy}>
        {copied ? "Copiado ✓" : "Copiar"}
      </button>
    </div>
  );
}
