"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useState, useSyncExternalStore } from "react";

const KEY = "consentimento";
const OPEN_EVENT = "anjos:abrir-cookies";
const GA_ID = "G-0DLPGC6C0C";
const ADS_ID = "AW-18054286952";
const ADS_CONVERSION = "AW-18054286952/dFj0CLWKipMcEOic-qBD";

type Choice = "aceito" | "recusado" | null;

/**
 * Aviso de cookies (LGPD). Google Analytics e Google Ads só carregam
 * depois que o visitante clica em "Aceitar".
 */
const CHANGE_EVENT = "anjos:cookies-alterado";

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(CHANGE_EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(CHANGE_EVENT, cb);
  };
}

export function CookieConsent() {
  // No servidor ainda não sabemos a escolha: "pendente" não mostra aviso nem scripts.
  const choice = useSyncExternalStore<Choice | "pendente">(
    subscribe,
    () => localStorage.getItem(KEY) as Choice,
    () => "pendente",
  );
  const [reopened, setReopened] = useState(false);
  const open = choice === null || reopened;

  useEffect(() => {
    const reopen = () => setReopened(true);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  function decide(value: "aceito" | "recusado") {
    const changedToRefused = choice === "aceito" && value === "recusado";
    localStorage.setItem(KEY, value);
    window.dispatchEvent(new Event(CHANGE_EVENT));
    setReopened(false);
    // Scripts já carregados só saem da página recarregando.
    if (changedToRefused) window.location.reload();
  }

  return (
    <>
      {choice === "aceito" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="gtag-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('js', new Date());
              gtag('config', '${GA_ID}');
              gtag('config', '${ADS_ID}');
              window.gtag_report_conversion = function (url) {
                var callback = function () { if (typeof url !== 'undefined') { window.location = url; } };
                gtag('event', 'conversion', { send_to: '${ADS_CONVERSION}', value: 1.0, currency: 'BRL', transaction_id: '', event_callback: callback });
                return false;
              };
              if (window.location.pathname === '/doe/sucesso') {
                gtag('event', 'conversion', { send_to: '${ADS_CONVERSION}', value: 1.0, currency: 'BRL', transaction_id: '' });
              }
            `}
          </Script>
        </>
      )}

      {open && (
        <div
          role="dialog"
          aria-live="polite"
          aria-label="Aviso de cookies"
          className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-2xl rounded-2xl border border-[#E9D5FF] bg-white p-5 shadow-2xl md:bottom-5"
        >
          <p className="text-sm text-[#2D1A4A] leading-relaxed mb-4">
            Usamos cookies do Google Analytics e do Google Ads para entender como o site é usado e
            medir nossas campanhas. Eles só são ativados se você aceitar.{" "}
            <Link href="/privacidade" className="text-[#7E22CE] underline">
              Saiba mais
            </Link>
            .
          </p>
          <div className="flex flex-col-reverse sm:flex-row gap-2 sm:justify-end">
            <button
              onClick={() => decide("recusado")}
              className="rounded-lg px-5 py-2.5 text-sm font-bold border-2 border-[#E9D5FF] text-[#7C6B8E] hover:border-[#7E22CE] hover:text-[#7E22CE] transition-colors"
            >
              Recusar
            </button>
            <button
              onClick={() => decide("aceito")}
              className="rounded-lg px-5 py-2.5 text-sm font-bold bg-[#7E22CE] text-white hover:bg-[#6B21A8] transition-colors"
            >
              Aceitar
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export function CookiePreferencesButton({ className = "" }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      Preferências de cookies
    </button>
  );
}
