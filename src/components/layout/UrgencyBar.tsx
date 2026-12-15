"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";

// Faixa de campanha: o mês é gerado automaticamente e o "fechar" vale só para o mês atual.
function monthKey() {
  const now = new Date();
  return `urgency_bar_dismissed_${now.getFullYear()}_${now.getMonth()}`;
}

function monthName() {
  const m = new Date().toLocaleString("pt-BR", { month: "long" });
  return m.charAt(0).toUpperCase() + m.slice(1);
}

const noop = () => () => {};

export function UrgencyBar() {
  // No servidor a faixa não aparece; no navegador, só se ainda não foi fechada neste mês.
  const dismissedBefore = useSyncExternalStore(noop, () => localStorage.getItem(monthKey()) === "1", () => true);
  const month = useSyncExternalStore(noop, monthName, () => "");
  const [closed, setClosed] = useState(false);

  if (dismissedBefore || closed) return null;

  function dismiss() {
    localStorage.setItem(monthKey(), "1");
    setClosed(true);
  }

  return (
    <div className="campaign-bar">
      <div className="wrap campaign-bar__inner">
        <p className="campaign-bar__text">
          {month} — cada doação garante que o próximo mutirão de castração aconteça.
        </p>
        <Link className="campaign-bar__link" href="/doe">
          Doe agora →
        </Link>
        <button className="campaign-bar__close" type="button" aria-label="Fechar aviso" onClick={dismiss}>
          ×
        </button>
      </div>
    </div>
  );
}
