"use client";

import { waLink } from "@/lib/site";

declare function gtag_report_conversion(url?: string): boolean;

export function AdoptButton({ petId, petName }: { petId: string; petName: string }) {
  const href = waLink(`Olá! Quero adotar ${petName} da Anjos d'Ajuda 🐾 https://anjosdajuda.org/adote/${petId}`);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        if (typeof gtag_report_conversion !== "undefined") {
          gtag_report_conversion(href);
        }
      }}
      className="btn btn--wa"
    >
      Quero adotar {petName}
    </a>
  );
}
