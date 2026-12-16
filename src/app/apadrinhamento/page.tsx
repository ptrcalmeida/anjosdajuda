import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Checklist, Parceiros } from "@/components/blocks";
import { ApadrinhamentoForm } from "@/components/forms/Forms";
import { brl, CUSTO_CASTRACAO, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Apadrinhamento PET para empresas, hotéis e pousadas — ONG Anjos d'Ajuda",
  description:
    "Programa de apadrinhamento empresarial da ONG Anjos d'Ajuda em Arraial d'Ajuda (BA): sua empresa, hotel ou pousada financia castrações de cães e gatos todo mês.",
  alternates: { canonical: "/apadrinhamento" },
};

export default function ApadrinhamentoPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap page-hero__grid">
          <div>
            <span className="eyebrow">Apadrinhamento PET · para empresas</span>
            <h1>Sua empresa financiando castrações todo mês.</h1>
            <p className="lead">
              Hotéis, pousadas, restaurantes, marcas e comércios de Arraial d&apos;Ajuda e região podem apadrinhar a
              castração de cães e gatos com uma contribuição mensal — e mostrar que cuidam do lugar onde trabalham.
            </p>
            <div className="btn-row" style={{ marginTop: 24 }}>
              <Link className="btn btn--primary" href="#interesse">
                Quero apadrinhar
              </Link>
              <a
                className="btn btn--ghost"
                href={waLink("Olá! Represento uma empresa e quero saber mais sobre o Apadrinhamento PET da Anjos d'Ajuda.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                Conversar pelo WhatsApp
              </a>
            </div>
          </div>
          <div className="page-hero__img">
            <Image
              src="/story/protetores.jpg"
              alt="Voluntários da Anjos d'Ajuda com animais atendidos"
              width={1200}
              height={900}
              priority
              sizes="(max-width: 860px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="t-porque">
        <div className="wrap split split--top">
          <div>
            <span className="eyebrow">Por que contribuição recorrente</span>
            <h2 id="t-porque">Mutirão se planeja com previsibilidade.</h2>
            <p>
              Doações pontuais ajudam, mas um mutirão precisa de insumos, equipe e agenda definidos com antecedência.
              Uma contribuição mensal garante que as castrações aconteçam todo mês, e não só quando sobra recurso.
            </p>
            <p>O Apadrinhamento PET é destinado às castrações. Doação de ração é outra parceria, com página própria.</p>
          </div>
          <div className="card card--tint">
            <h3>Quanto vale cada contribuição</h3>
            <p style={{ fontSize: "2rem", fontWeight: 800, color: "var(--roxo-700)", margin: 0 }}>{brl(CUSTO_CASTRACAO)}</p>
            <p>
              castram <strong>1 gato no mutirão</strong>. A castração de cães custa a partir de R$ 260, conforme o
              peso. Sua empresa escolhe quantas castrações por mês quer apadrinhar.
            </p>
            <Checklist
              items={[
                `1 gato por mês = ${brl(CUSTO_CASTRACAO)}/mês`,
                `3 gatos por mês = ${brl(3 * CUSTO_CASTRACAO)}/mês`,
                `5 gatos por mês = ${brl(5 * CUSTO_CASTRACAO)}/mês`,
              ]}
            />
            <p className="small muted">A proposta final é combinada com a equipe.</p>
          </div>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="t-como">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Como funciona</span>
            <h2 id="t-como">Simples, sem burocracia.</h2>
          </div>
          <ol className="steps">
            <li>
              <h3>Manifeste interesse</h3>
              <p>Preencha o formulário abaixo ou fale pelo WhatsApp.</p>
            </li>
            <li>
              <h3>Conversa com a equipe</h3>
              <p>Definimos juntos o valor mensal e a forma de reconhecimento da sua marca.</p>
            </li>
            <li>
              <h3>Contribuição mensal</h3>
              <p>Sua empresa contribui todo mês, com recibo de cada doação.</p>
            </li>
            <li>
              <h3>Prestação de contas</h3>
              <p>Você acompanha os resultados dos mutirões na página de transparência.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="t-reconhecimento">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">O que sua empresa recebe</span>
            <h2 id="t-reconhecimento">Reconhecimento junto a quem se importa com animais.</h2>
          </div>
          <div className="cols cols--4">
            <div className="card">
              <h3>Site</h3>
              <p className="muted">Logo e link na vitrine de apadrinhadores deste site e na página inicial.</p>
            </div>
            <div className="card">
              <h3>Redes sociais</h3>
              <p className="muted">Menção nos perfis da ONG no Instagram, Facebook e YouTube.</p>
            </div>
            <div className="card">
              <h3>Mutirões</h3>
              <p className="muted">Sua marca presente nos mutirões de castração em Arraial d&apos;Ajuda.</p>
            </div>
            <div className="card">
              <h3>Documentação</h3>
              <p className="muted">Recibo de cada doação com o CNPJ da associação. Consulte seu contador sobre dedução.</p>
            </div>
          </div>
          <p className="small muted" style={{ marginTop: 16 }}>
            Logos e nomes só são publicados com autorização da empresa.
          </p>
        </div>
      </section>

      <section className="section section--lilac" aria-labelledby="t-padrinhos">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Apadrinhadores</span>
            <h2 id="t-padrinhos">Empresas que apadrinham castrações</h2>
          </div>
          <Parceiros empty="As empresas apadrinhadoras aparecerão aqui. Que tal ser a primeira?" />
        </div>
      </section>

      <section className="section" id="interesse" aria-labelledby="t-form">
        <div className="wrap split split--top">
          <div>
            <span className="eyebrow">Formulário de interesse</span>
            <h2 id="t-form">Vamos conversar?</h2>
            <p className="lead">Conte um pouco sobre sua empresa. Uma pessoa da equipe responde pelo WhatsApp.</p>
            <p className="muted">
              ONG Anjos d&apos;Ajuda · CNPJ 20.699.396/0001-14 · Associação sem fins lucrativos · Afiliada à Rede FEBRACA
            </p>
          </div>
          <div className="form-card">
            <ApadrinhamentoForm />
          </div>
        </div>
      </section>

      <section className="section section--tint" id="racao" aria-labelledby="t-racao">
        <div className="wrap split split--top">
          <div>
            <span className="eyebrow">Outra forma de parceria</span>
            <h2 id="t-racao">Parceria de doação de ração</h2>
            <p>
              Diferente do Apadrinhamento PET, esta parceria é voltada a fabricantes, distribuidores e pet shops que
              podem doar alimento para os animais sob cuidado da ONG enquanto aguardam adoção.
            </p>
            <p>
              <strong>Necessidade informada pela ONG: 400 kg de ração por mês.</strong>
            </p>
            <div className="btn-row">
              <Link className="btn btn--ghost" href="/parceria">
                Conhecer a parceria de ração
              </Link>
            </div>
          </div>
          <div className="card">
            <h3>Como funciona</h3>
            <Checklist
              items={[
                "Doações pontuais ou fixas mensais",
                "Ração para cães e gatos, adultos e filhotes",
                "Logística combinada com a equipe",
              ]}
            />
            <a
              className="arrow-link"
              href={waLink("Olá, tenho interesse em ser parceiro de doação de ração para a Anjos d'Ajuda.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              Falar sobre ração no WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
