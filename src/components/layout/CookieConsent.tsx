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
        <div className="cookie" role="dialog" aria-live="polite" aria-label="Aviso de cookies">
          <p>
            Usamos cookies do Google Analytics e do Google Ads só com sua permissão, para entender como o
            site é usado e medir nossas campanhas. <Link href="/privacidade">Saiba mais</Link>.
          </p>
          <div className="cookie__actions">
            <button type="button" className="btn btn--ghost btn--sm" onClick={() => decide("recusado")}>
              Recusar
            </button>
            <button type="button" className="btn btn--primary btn--sm" onClick={() => decide("aceito")}>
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
