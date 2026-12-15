import type { Metadata } from "next";
import Link from "next/link";
import { Checklist } from "@/components/blocks";
import { waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Parceria de Ração — ONG Anjos d'Ajuda, Arraial d'Ajuda BA",
  description:
    "Doe ração para a Anjos d'Ajuda — ONG de proteção animal em Arraial d'Ajuda, Bahia. Parceria com fabricantes, distribuidores e pet shops. CNPJ 20.699.396/0001-14. Precisamos de 400 kg/mês.",
  alternates: { canonical: "/parceria" },
};

const partnershipSchema = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: "Anjos d'Ajuda",
  url: "https://anjosdajuda.org",
  taxID: "20.699.396/0001-14",
  description:
    "ONG em Arraial d'Ajuda que aceita doações de ração de fabricantes, distribuidores e pet shops para alimentar animais resgatados.",
  seeks: {
    "@type": "Demand",
    name: "Doação de ração para cães e gatos",
    description:
      "400 kg de ração por mês para animais resgatados em Arraial d'Ajuda, Bahia. Parceria com marcas, distribuidores e pet shops do setor pet.",
    availableAtOrFrom: {
      "@type": "Place",
      address: { "@type": "PostalAddress", addressLocality: "Arraial d'Ajuda", addressRegion: "BA", addressCountry: "BR" },
    },
  },
};

const WA_RACAO = waLink("Olá, tenho interesse em ser parceiro de doação de ração para a Anjos d'Ajuda.");

const benefits = [
  [
    "Visibilidade nas redes sociais",
    "Sua marca mencionada nos perfis da ONG — Instagram, Facebook e YouTube — a cada doação recebida.",
  ],
  ["Reconhecimento no site", "Logo e link do parceiro publicados no site da ONG, com autorização da empresa."],
  ["Presença nos mutirões", "Sua marca nos mutirões de castração em Arraial d'Ajuda."],
  [
    "Documentação",
    "Documentação para toda doação. Doações a associações registradas podem ser abatidas no IR — consulte seu contador.",
  ],
];

export default function ParceriaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(partnershipSchema) }} />

      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Parceria corporativa · Arraial d&apos;Ajuda, Bahia</span>
          <h1>Parceria de doação de ração para ONG de proteção animal</h1>
          <p className="lead">
            A Anjos d&apos;Ajuda cuida de cães e gatos em Arraial d&apos;Ajuda desde 2013. Precisamos de{" "}
            <strong>400 kg de ração por mês</strong> e não temos nenhum doador fixo de alimento. Se a sua empresa
            trabalha com alimentação pet, esta é a parceria que faz diferença real.
          </p>
          <div className="btn-row" style={{ marginTop: 24 }}>
            <a className="btn btn--wa" href={WA_RACAO} target="_blank" rel="noopener noreferrer">
              Falar pelo WhatsApp
            </a>
            <a className="btn btn--ghost" href="mailto:anjosdajuda@gmail.com?subject=Parceria%20doa%C3%A7%C3%A3o%20de%20ra%C3%A7%C3%A3o">
              Enviar proposta por e-mail
            </a>
          </div>
        </div>
      </section>

      <section className="section" aria-label="Necessidade">
        <div className="wrap">
          <div className="cols cols--3">
            <div className="fact">
              <span className="fact__big">400 kg</span>
              <span className="fact__cap">de ração necessária por mês</span>
              <p className="muted small" style={{ margin: 0 }}>
                Cães e gatos de médio e grande porte.
              </p>
            </div>
            <div className="fact">
              <span className="fact__big">13 anos</span>
              <span className="fact__cap">de operação contínua</span>
              <p className="muted small" style={{ margin: 0 }}>
                Sem interrupções. Sem apoio público.
              </p>
            </div>
            <div className="fact">
              <span className="fact__big">0</span>
              <span className="fact__cap">doador fixo de ração</span>
              <p className="muted small" style={{ margin: 0 }}>
                Cada mês é um esforço novo. Você pode mudar isso.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="t-quem">
        <div className="wrap split split--top">
          <div>
            <span className="eyebrow">Quem somos</span>
            <h2 id="t-quem">Uma ONG real, com 13 anos de histórico em Arraial d&apos;Ajuda.</h2>
            <p>
              Fundada em 2013, a Anjos d&apos;Ajuda é uma associação sem fins lucrativos registrada (CNPJ
              20.699.396/0001-14), membro da Rede FEBRACA, com atuação contínua em castração, educação e adoção de
              animais no Sul da Bahia.
            </p>
            <p>
              Atendemos parcerias com <strong>fabricantes, distribuidores e pet shops</strong> — qualquer volume de
              doação tem impacto direto nos animais sob nossos cuidados.
            </p>
            <p>
              Quer apoiar as castrações?{" "}
              <Link href="/apadrinhamento">Conheça o Apadrinhamento PET</Link>.
            </p>
          </div>
          <div className="card">
            <h3>O que precisamos</h3>
            <Checklist
              items={[
                "Ração seca para cães adultos e filhotes (médio e grande porte)",
                "Ração seca para gatos adultos e filhotes",
                "Ração úmida para animais em recuperação",
                "Petiscos e suplementos para reabilitação",
                "Doações pontuais ou fixas mensais",
              ]}
            />
            <p className="small muted">Logística flexível: retiramos em Arraial d&apos;Ajuda ou combinamos entrega na região.</p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="t-recebe">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">O que sua empresa recebe</span>
            <h2 id="t-recebe">Visibilidade junto a quem se importa com animais.</h2>
          </div>
          <div className="cols cols--4">
            {benefits.map(([t, b]) => (
              <div className="card" key={t}>
                <h3>{t}</h3>
                <p className="muted">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="wrap">
          <div className="callout">
            <div>
              <h2>Tem interesse? Fale com a gente diretamente.</h2>
              <p>Sem burocracia — uma conversa rápida define tudo.</p>
            </div>
            <div className="btn-row">
              <a className="btn btn--light" href={WA_RACAO} target="_blank" rel="noopener noreferrer">
                WhatsApp (73) 99921-4880
              </a>
              <a className="btn btn--ghost-light" href="mailto:anjosdajuda@gmail.com?subject=Parceria%20ra%C3%A7%C3%A3o">
                E-mail
              </a>
            </div>
          </div>
          <p className="small muted" style={{ marginTop: 20 }}>
            CNPJ 20.699.396/0001-14 · Associação sem fins lucrativos · Afiliada à Rede FEBRACA
          </p>
        </div>
      </section>
    </>
  );
}
