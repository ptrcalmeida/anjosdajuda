import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Obrigada pela sua doação — Anjos d'Ajuda",
  description: "Sua doação foi recebida. Obrigada por apoiar a Anjos d'Ajuda.",
  robots: { index: false, follow: false },
};

const SHARE =
  "https://wa.me/?text=" +
  encodeURIComponent(
    "Acabei de apoiar a Anjos d'Ajuda, uma ONG que combate o abandono animal com castração e educação em Arraial d'Ajuda (BA) desde 2013. Se você puder, doe também: https://anjosdajuda.org/doe",
  );

export default function SucessoPage() {
  return (
    <>
      {/* A conversão do Google Ads é enviada pelo CookieConsent, só com consentimento. */}
      <section className="section">
        <div className="wrap center" style={{ maxWidth: 640 }}>
          <span className="eyebrow">Doação confirmada</span>
          <h1>Obrigada! Você acaba de ajudar os animais de Arraial.</h1>
          <p className="lead" style={{ margin: "0 auto 16px" }}>
            Sua doação vai para castração, alimentação e — quando não há outra saída — casos extremos em Arraial
            d&apos;Ajuda.
          </p>
          <p className="muted" style={{ marginBottom: 28 }}>
            O comprovante chega no seu e-mail. Se tiver qualquer dúvida, fale com a gente pelo WhatsApp.
          </p>
          <div className="btn-row" style={{ justifyContent: "center" }}>
            <Link className="btn btn--primary" href="/adote">
              Ver animais para adoção
            </Link>
            <Link className="btn btn--ghost" href="/">
              Voltar ao início
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--lilac">
        <div className="wrap center" style={{ maxWidth: 640 }}>
          <span className="eyebrow">Ajude ainda mais</span>
          <h2>Conta para alguém.</h2>
          <p className="lead" style={{ margin: "0 auto 24px" }}>
            A maior barreira para novos doadores é não conhecer a causa. Uma mensagem sua vale mais do que qualquer
            anúncio.
          </p>
          <a className="btn btn--wa" href={SHARE} target="_blank" rel="noopener noreferrer">
            Compartilhar no WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
