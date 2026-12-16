import type { Metadata } from "next";
import Link from "next/link";
import { MetaMutirao } from "@/components/blocks";
import { CopyButton } from "@/components/ui/CopyButton";
import { DonationWidget } from "@/components/ui/DonationWidget";
import { brl } from "@/lib/site";
import site from "@/data/site.json";

export const metadata: Metadata = {
  title: "Faça uma Doação — Anjos d'Ajuda",
  description:
    "Sua doação financia mutirões de castração em Arraial d'Ajuda, Porto Seguro (BA). R$ 190 = 1 castração de gato no mutirão. Cartão nacional e internacional, PIX e doação recorrente.",
  alternates: { canonical: "/doe" },
};

const donateSchema = {
  "@context": "https://schema.org",
  "@type": "DonateAction",
  name: "Doe para a Anjos d'Ajuda",
  description: "Apoie a castração e a adoção responsável de cães e gatos em Arraial d'Ajuda, Bahia.",
  url: "https://anjosdajuda.org/doe",
  recipient: {
    "@type": "NGO",
    name: "Anjos d'Ajuda",
    url: "https://anjosdajuda.org",
    taxID: "20.699.396/0001-14",
  },
};

export default function DoePage() {
  const d = site.doacao;
  const intl = [
    ["Banco", d.internacional.banco],
    ["Conta", d.internacional.conta],
    ["IBAN", d.internacional.iban],
    ["SWIFT / BIC", d.internacional.swift],
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(donateSchema) }} />

      <section className="page-hero">
        <div className="wrap page-hero__grid" style={{ alignItems: "start" }}>
          <div>
            <span className="eyebrow">Doação</span>
            <h1>Sem doações, os mutirões param.</h1>
            <p className="lead">
              A Anjos d&apos;Ajuda funciona 100% com doações e trabalho voluntário. Cada mutirão de castração, cada
              vacina e cada animal em lar temporário dependem de pessoas como você.
            </p>
            <div style={{ marginTop: 28, maxWidth: 520 }}>
              <MetaMutirao />
            </div>
          </div>
          <div className="form-card" id="cartao">
            <h2 style={{ fontSize: "1.3rem" }}>Doar com cartão</h2>
            <DonationWidget />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="t-formas">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Outras formas de doar</span>
            <h2 id="t-formas">Prefere transferir diretamente?</h2>
          </div>
          <div className="cols cols--2">
            <div className="card">
              <h3>PIX</h3>
              <p className="muted">Transferência instantânea, sem taxa.</p>
              <p className="small muted" style={{ margin: 0 }}>
                Chave PIX ({d.pix_tipo})
              </p>
              <CopyButton text={d.pix_chave} />
              <p className="small muted" style={{ marginTop: 8 }}>
                Confira se o favorecido é <strong>{d.pix_favorecido}</strong> antes de confirmar.
              </p>
            </div>
            <div className="card">
              <h3>Transferência internacional</h3>
              <p className="muted">For visitors from abroad · IBAN / SWIFT.</p>
              {intl.map(([k, v]) => (
                <div key={k} style={{ marginBottom: 10 }}>
                  <p className="small muted" style={{ margin: 0 }}>
                    {k}
                  </p>
                  <CopyButton text={v} />
                </div>
              ))}
            </div>
          </div>

          <div className="split split--top" style={{ marginTop: 64 }}>
            <div>
              <span className="eyebrow">O que sua doação faz</span>
              <h2>Valores de referência</h2>
              <p className="muted">Custos informados pela ONG.</p>
              <div className="amounts">
                {d.valores.map((v) => (
                  <div className="amount" key={v.valor}>
                    <strong>{brl(v.valor)}</strong>
                    <span>{v.descricao}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <span className="eyebrow">Para onde vai</span>
              <h2>Prioridade: castração</h2>
              <ul className="checklist">
                <li>
                  <strong>Castração</strong> — mutirões com veterinários voluntários, a intervenção mais eficaz contra o
                  abandono.
                </li>
                <li>
                  <strong>Alimentação</strong> — ração para os animais sob responsabilidade da ONG enquanto aguardam
                  adoção.
                </li>
                <li>
                  <strong>Casos extremos</strong> — custos veterinários emergenciais quando não há outra saída.
                </li>
              </ul>
              <p>
                <Link className="arrow-link" href="/transparencia">
                  Ver transparência e prestação de contas
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="wrap">
          <div className="callout">
            <div>
              <h2>É empresa? Apadrinhe castrações todo mês.</h2>
              <p>O Apadrinhamento PET dá previsibilidade aos mutirões e reconhecimento à sua marca.</p>
            </div>
            <div>
              <Link className="btn btn--light" href="/apadrinhamento">
                Conhecer o programa
              </Link>
            </div>
          </div>
          <p className="small muted" style={{ marginTop: 20 }}>
            ONG Anjos d&apos;Ajuda · CNPJ 20.699.396/0001-14 · Associação sem fins lucrativos. Doações a associações
            registradas podem ser dedutíveis — consulte seu contador.
          </p>
        </div>
      </section>
    </>
  );
}
