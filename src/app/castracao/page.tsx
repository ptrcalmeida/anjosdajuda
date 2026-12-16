import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BalancoAno, Checklist, CustosCastracao, Faq, MetaMutirao, MutiraoProximo, ResultadosMutiroes } from "@/components/blocks";
import { PreInscricaoForm } from "@/components/forms/Forms";
import { waLink, WHATSAPP_MUTIRAO } from "@/lib/site";
import castracao from "@/data/castracao.json";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Mutirão de castração em Arraial d'Ajuda e Porto Seguro — ONG Anjos d'Ajuda",
  description:
    "Mutirões de castração de cães e gatos para famílias de baixa renda e animais de rua em Arraial d'Ajuda, Porto Seguro (BA). Veja as datas e faça a pré-inscrição.",
  alternates: { canonical: "/castracao" },
};

export default function CastracaoPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap page-hero__grid">
          <div>
            <span className="eyebrow">Nossa principal frente</span>
            <h1>Mutirões de castração em Arraial d&apos;Ajuda</h1>
            <p className="lead">
              Castrar é a forma mais eficaz e duradoura de reduzir o abandono. Nos mutirões, cães e gatos de famílias
              de baixa renda e animais de rua da região são castrados por equipe veterinária, com apoio de voluntários
              e doadores.
            </p>
            <div className="btn-row" style={{ marginTop: 24 }}>
              <Link className="btn btn--primary" href="#inscricao">
                Fazer pré-inscrição
              </Link>
              <Link className="btn btn--ghost" href="/doe">
                Financiar uma castração
              </Link>
            </div>
          </div>
          <div className="page-hero__img">
            <Image
              src="/story/sobre-hero.jpg"
              alt="Voluntários da Anjos d'Ajuda em mutirão de castração"
              width={1200}
              height={900}
              priority
              sizes="(max-width: 860px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <section className="section" id="agenda" aria-labelledby="t-agenda">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Agenda</span>
            <h2 id="t-agenda">Próximos mutirões</h2>
          </div>
          <MutiraoProximo limit={3} />
          <div style={{ marginTop: 24, maxWidth: 560 }}>
            <MetaMutirao />
          </div>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="t-como">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Passo a passo</span>
            <h2 id="t-como">Como funciona</h2>
          </div>
          <ol className="steps">
            <li>
              <h3>Pré-inscrição</h3>
              <p>Preencha o formulário abaixo ou chame a equipe no WhatsApp.</p>
            </li>
            <li>
              <h3>Confirmação</h3>
              <p>Uma pessoa da equipe confirma a vaga e envia as orientações de preparo.</p>
            </li>
            <li>
              <h3>Dia do mutirão</h3>
              <p>Leve o animal no horário combinado. A cirurgia é feita por veterinários.</p>
            </li>
            <li>
              <h3>Pós-operatório</h3>
              <p>Siga as orientações de cuidado. Dúvidas? A equipe responde pelo WhatsApp.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="t-quem">
        <div className="wrap split split--top">
          <div>
            <span className="eyebrow">Participação</span>
            <h2 id="t-quem">Quem pode participar</h2>
            <Checklist items={castracao.publico} />
            <p className="muted small">
              As vagas são limitadas e definidas a cada mutirão. Critérios específicos são informados pela equipe no
              momento da confirmação.
            </p>
          </div>
          <div>
            <span className="eyebrow">Orientações</span>
            <h2>Antes do mutirão</h2>
            <Checklist items={castracao.orientacoes} />
          </div>
        </div>
        <div className="wrap" id="custos" style={{ marginTop: 48 }}>
          <div className="section-head">
            <span className="eyebrow">Custos</span>
            <h2>Quanto custa uma castração</h2>
            <p className="muted">
              Valores de referência por animal. Nos mutirões o custo é menor, por isso eles são a prioridade da ONG.
            </p>
          </div>
          <CustosCastracao />
        </div>
      </section>

      <section className="section section--lilac" id="inscricao" aria-labelledby="t-inscricao">
        <div className="wrap split split--top">
          <div>
            <span className="eyebrow">Pré-inscrição</span>
            <h2 id="t-inscricao">Quero castrar meu animal</h2>
            <p className="lead">
              A pré-inscrição não garante vaga: ela coloca você na lista da equipe, que entra em contato pelo WhatsApp
              para confirmar.
            </p>
            <p>Prefere conversar direto?</p>
            <a
              className="btn btn--wa"
              href={waLink("Olá! Quero inscrever meu animal no próximo mutirão de castração da Anjos d'Ajuda.", WHATSAPP_MUTIRAO)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Inscrever pelo WhatsApp
            </a>
          </div>
          <div className="form-card">
            <PreInscricaoForm />
          </div>
        </div>
      </section>

      <section className="section" id="resultados" aria-labelledby="t-resultados">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Resultados</span>
            <h2 id="t-resultados">Castrações em 2026</h2>
          </div>
          <BalancoAno />
          <h3 style={{ marginTop: 48 }}>Mutirões realizados</h3>
          <ResultadosMutiroes />
          <p style={{ marginTop: 16 }}>
            <Link className="arrow-link" href="/transparencia">
              Ver prestação de contas
            </Link>
          </p>
        </div>
      </section>

      <section className="section section--tint" id="perguntas" aria-labelledby="t-faq">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <div className="section-head">
            <span className="eyebrow">Dúvidas frequentes</span>
            <h2 id="t-faq">Perguntas sobre castração</h2>
          </div>
          <Faq items={castracao.faq} />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="callout">
            <div>
              <h2>Não tem animal para castrar? Financie uma castração.</h2>
              <p>R$ 190 castram um gato no mutirão; cães, a partir de R$ 260. Empresas podem apadrinhar castrações todo mês.</p>
            </div>
            <div className="btn-row">
              <Link className="btn btn--light" href="/doe">
                Doar
              </Link>
              <Link className="btn btn--ghost-light" href="/apadrinhamento">
                Apadrinhamento PET
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
