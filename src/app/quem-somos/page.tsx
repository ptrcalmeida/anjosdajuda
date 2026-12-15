import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CardIcon, Depoimentos, Icons, Stats } from "@/components/blocks";

export const metadata: Metadata = {
  title: "Quem Somos — ONG Anjos d'Ajuda, Arraial d'Ajuda BA",
  description:
    "Fundada em 2013 por Jeannette Eggengoor, a Anjos d'Ajuda é uma associação sem fins lucrativos de Arraial d'Ajuda (BA), afiliada à Rede FEBRACA, que combate o abandono animal com castração e educação.",
  alternates: { canonical: "/quem-somos" },
};

const valores = [
  ["Respeito à vida", "Todo animal merece dignidade, cuidado e proteção."],
  ["Responsabilidade", "Atuar na raiz do problema, buscando soluções duradouras."],
  ["Educação", "Transformar a relação entre pessoas e animais por meio da conscientização."],
  ["Solidariedade", "Unir pessoas em torno de uma causa comum."],
  ["Comprometimento", "Trabalhar com transparência, dedicação e perseverança."],
];

export default function QuemSomosPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap page-hero__grid">
          <div>
            <span className="eyebrow">Arraial d&apos;Ajuda, Bahia · Desde 2013</span>
            <h1>13 anos atacando a causa, não o sintoma.</h1>
            <p className="lead">
              A maioria das organizações de proteção animal trata as consequências do abandono. A Anjos d&apos;Ajuda
              trabalha para que ele não aconteça.
            </p>
          </div>
          <div className="page-hero__img">
            <Image
              src="/story/mutirao-voluntarios.jpg"
              alt="Voluntários da Anjos d'Ajuda em mutirão de castração"
              width={1200}
              height={900}
              priority
              sizes="(max-width: 860px) 100vw, 45vw"
            />
          </div>
        </div>
      </section>

      <section className="section" id="missao" aria-labelledby="t-mvv">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Quem somos</span>
            <h2 id="t-mvv">Missão, visão e valores</h2>
          </div>
          <div className="cols cols--2">
            <div className="card card--tint">
              <CardIcon>{Icons.heart}</CardIcon>
              <h3>Missão</h3>
              <p>
                Promover o bem-estar animal por meio da castração, educação e conscientização, combatendo o abandono e
                contribuindo para uma convivência mais responsável e respeitosa entre pessoas e animais.
              </p>
            </div>
            <div className="card card--tint">
              <CardIcon>{Icons.star}</CardIcon>
              <h3>Visão</h3>
              <p>
                Construir uma comunidade onde todos os animais sejam respeitados e protegidos, com menos abandono, mais
                responsabilidade e uma cultura permanente de cuidado e proteção animal.
              </p>
            </div>
          </div>
          <h3 style={{ fontSize: "1.5rem", margin: "48px 0 20px" }}>Valores</h3>
          <ul className="values">
            {valores.map(([t, d]) => (
              <li key={t}>
                <strong>{t}</strong>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="t-missao">
        <div className="wrap split split--top">
          <div>
            <span className="eyebrow">Nossa história</span>
            <h2 id="t-missao">Combater o abandono animal com prevenção.</h2>
            <p>
              Fundada em 2013 em Arraial d&apos;Ajuda, Porto Seguro (BA), a Anjos d&apos;Ajuda tem como prioridade a
              castração e a educação — as ferramentas que reduzem o abandono de forma permanente. Uma fêmea não
              castrada pode gerar até 67 novos animais em seis anos. É esse ciclo que quebramos.
            </p>
            <p>
              Funcionamos 100% com doações e trabalho voluntário, sem sede própria, sem salários administrativos e sem
              repasse do poder público.
            </p>
          </div>
          <div className="card">
            <span className="eyebrow">Quem fundou</span>
            <div style={{ display: "flex", gap: 18, alignItems: "center", marginBottom: 12 }}>
              <Image
                src="/story/founder.jpg"
                alt="Jeannette Eggengoor, fundadora da Anjos d'Ajuda"
                width={88}
                height={88}
                style={{ borderRadius: "50%", objectFit: "cover", objectPosition: "top", width: 88, height: 88 }}
              />
              <div>
                <h3 style={{ fontSize: "1.5rem", margin: 0 }}>Jeannette Eggengoor</h3>
                <p className="muted" style={{ margin: 0 }}>
                  Fundadora e diretora
                </p>
              </div>
            </div>
            <p>
              A Anjos d&apos;Ajuda nasceu da convicção de que o abandono animal é um problema solucionável — e de que a
              solução está nas mãos da própria comunidade.
            </p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="t-frentes">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">O que fazemos</span>
            <h2 id="t-frentes">Frentes de atuação</h2>
          </div>
          <div className="cols cols--3">
            <div className="card">
              <h3>1. Castração</h3>
              <p className="muted">
                Mutirões regulares com veterinários voluntários para castrar cães e gatos de famílias de baixa renda e
                animais de rua. Nossa principal frente.
              </p>
              <Link className="arrow-link" href="/castracao">
                Mutirões
              </Link>
            </div>
            <div className="card">
              <h3>2. Educação</h3>
              <p className="muted">
                Ações em escolas e comunidades para formar guardiões responsáveis. Uma criança que aprende a respeitar
                animais cresce sem abandonar — e ensina os pais.
              </p>
            </div>
            <div className="card">
              <h3>3. Adoção e apadrinhamento</h3>
              <p className="muted">
                Animais em lares temporários de voluntários encontram famílias em todo o Brasil. Empresas e pessoas
                apadrinham castrações e animais.
              </p>
              <Link className="arrow-link" href="/adote">
                Adoção
              </Link>
            </div>
          </div>
          <div className="notice" style={{ marginTop: 28 }}>
            <strong>Casos extremos.</strong> Não somos uma ONG de resgate. Em situações de sofrimento grave, sem outra
            saída e por ausência de suporte público, a ONG pode atuar de forma excepcional, cobrindo tratamentos
            veterinários e buscando adoção.
          </div>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="t-diferenciais">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">O que nos torna diferentes</span>
            <h2 id="t-diferenciais">Cinco razões</h2>
          </div>
          <div className="cols cols--3">
            <div className="card">
              <h3>Causa, não sintoma</h3>
              <p className="muted">
                Nosso foco é evitar que o abandono aconteça. Castração e educação são intervenções permanentes.
              </p>
            </div>
            <div className="card">
              <h3>Uma cidade, um problema possível de resolver</h3>
              <p className="muted">
                Arraial d&apos;Ajuda tem menos de 20 mil habitantes. Isso permite medir, agir e ver resultado no
                controle populacional.
              </p>
            </div>
            <div className="card">
              <h3>Independência</h3>
              <p className="muted">Nunca recebemos repasse governamental. Existimos porque a comunidade acredita na causa.</p>
            </div>
            <div className="card">
              <h3>13 anos de presença contínua</h3>
              <p className="muted">
                No mesmo lugar, com a mesma missão, desde 2013. Não somos um evento — somos uma instituição.
              </p>
            </div>
            <div className="card">
              <h3>Educação como infraestrutura</h3>
              <p className="muted">Mudar o comportamento antes do abandono é o investimento que se paga sozinho.</p>
            </div>
            <div className="card">
              <Image src="/story/febraca-selo.png" alt="" width={48} height={48} style={{ marginBottom: 12 }} />
              <h3>Rede FEBRACA</h3>
              <p className="muted">
                Organização afiliada à Federação Brasileira da Causa Animal, rede nacional de ONGs comprometidas com o
                bem-estar animal e a guarda responsável.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="t-num">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Resultados</span>
            <h2 id="t-num">Em números</h2>
          </div>
          <Stats />
        </div>
      </section>

      <section className="section" aria-labelledby="t-equipe">
        <div className="wrap split">
          <div className="split__img" style={{ position: "relative" }}>
            <Image
              src="/story/voluntarios-grupo.jpg"
              alt="Voluntários da Anjos d'Ajuda trabalhando juntos em Arraial d'Ajuda"
              fill
              sizes="(max-width: 860px) 100vw, 50vw"
              style={{ objectFit: "cover" }}
            />
          </div>
          <div>
            <span className="eyebrow">Equipe e voluntariado</span>
            <h2 id="t-equipe">Uma rede de moradores que escolheram agir.</h2>
            <p>
              Voluntários transportam animais, acolhem em lar temporário, trabalham nos mutirões e levam a causa às
              escolas. São eles que tornam possível agir onde o poder público não chega.
            </p>
            <Link className="btn btn--primary" href="/como-ajudar#voluntariado">
              Seja voluntário
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="t-2026">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <span className="eyebrow">Um alerta</span>
          <h2 id="t-2026">2026: mais filhotes abandonados do que nos últimos anos.</h2>
          <p>
            Neste ano, o volume de cães e gatos abandonados em Arraial d&apos;Ajuda superou o observado nos anos
            recentes. O resultado são mais animais nas ruas, voluntários sobrecarregados e recursos cada vez mais
            insuficientes.
          </p>
          <p>
            Bem-estar animal é uma questão de saúde pública, de educação e de gestão urbana. Castrar e educar continuam
            sendo a forma mais eficaz de mudar esse quadro.
          </p>
          <p>
            <Link className="arrow-link" href="/transparencia">
              Como usamos as doações
            </Link>
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="t-depo">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Quem conhece, apoia</span>
            <h2 id="t-depo">Depoimentos</h2>
          </div>
          <Depoimentos />
          <p className="small muted" style={{ marginTop: 24 }}>
            ONG Anjos d&apos;Ajuda · CNPJ 20.699.396/0001-14 · Associação sem fins lucrativos registrada em Arraial
            d&apos;Ajuda, Bahia.
          </p>
        </div>
      </section>
    </>
  );
}
