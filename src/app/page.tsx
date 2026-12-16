import Image from "next/image";
import Link from "next/link";
import { CardIcon, Depoimentos, Icons, MutiraoProximo, Parceiros, PetsDestaque, Stats } from "@/components/blocks";
import balanco from "@/data/balanco.json";
import { availablePets } from "@/lib/pets";
import { waLink } from "@/lib/site";

// Regera a página uma vez por dia, para mutirões passados saírem da agenda.
export const revalidate = 86400;

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero__media">
          <Image
            src="/story/castracao.jpg"
            alt="Voluntários da Anjos d'Ajuda durante um mutirão de castração"
            fill
            priority
            sizes="100vw"
            style={{ objectFit: "cover" }}
          />
        </div>
        <div className="wrap hero__inner">
          <span className="eyebrow">Arraial d&apos;Ajuda · Porto Seguro · Desde 2013</span>
          <h1>
            Castração é um ato de amor.
            <span className="sr-only"> ONG de proteção animal em Arraial d&apos;Ajuda, Bahia</span>
          </h1>
          <p className="lead">
            A ONG Anjos d&apos;Ajuda combate o abandono animal pela raiz: mutirões de castração, educação e
            adoção responsável. Há 13 anos, com doações e trabalho voluntário.
          </p>
          <div className="btn-row">
            <Link className="btn btn--light" href="/castracao#inscricao">
              Quero castrar meu animal
            </Link>
            <Link className="btn btn--ghost-light" href="/doe">
              Doar para o mutirão
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--tight section--lilac" aria-labelledby="t-mutirao">
        <div className="wrap">
          <h2 id="t-mutirao" className="sr-only">
            Próximo mutirão de castração
          </h2>
          <MutiraoProximo />
        </div>
      </section>

      <section className="section" aria-labelledby="t-porque">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Por que castrar</span>
            <h2 id="t-porque">Prevenir custa menos sofrimento do que resgatar.</h2>
            <p className="lead">
              Resgatar alivia o sofrimento de hoje. Castrar e educar evitam o abandono de amanhã — e o efeito se
              multiplica por anos na comunidade.
            </p>
          </div>
          <div className="cols cols--3">
            <div className="fact">
              <span className="fact__big">até 67</span>
              <span className="fact__cap">filhotes evitados por fêmea castrada, em 6 anos</span>
              <ul>
                <li>Menos animais abandonados nas ruas</li>
                <li>Menos zoonoses: raiva, leishmaniose, toxoplasmose</li>
                <li>Fauna silvestre protegida de matilhas</li>
              </ul>
            </div>
            <div className="fact">
              <span className="fact__big">90% menos</span>
              <span className="fact__cap">perambulação de machos após a castração</span>
              <ul>
                <li>Menos brigas e ataques a pessoas</li>
                <li>Menos formação de matilhas</li>
                <li>Menos acidentes de trânsito</li>
              </ul>
            </div>
            <div className="fact">
              <span className="fact__big">1 guardião</span>
              <span className="fact__cap">formado para a vida em cada ação de educação</span>
              <ul>
                <li>Menos abandono nas próximas gerações</li>
                <li>Mais adoção responsável</li>
                <li>Uma cultura de cuidado que se multiplica</li>
              </ul>
            </div>
          </div>
          <p className="sources">
            Fontes: PMC (2022) — Behavioral Consequences of Male Dog Castration · CRMV-SP · OMS · Agência Brasil
            (2023) · Pubvet — Cães ferais e impactos ambientais.
          </p>
          <p>
            <Link className="arrow-link" href="/castracao">
              Como funcionam os mutirões
            </Link>
          </p>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="t-ajudar">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Como ajudar</span>
            <h2 id="t-ajudar">Escolha o seu jeito de fazer parte.</h2>
          </div>
          <div className="cols cols--3">
            <Link className="card card--link" href="/doe">
              <CardIcon>{Icons.heart}</CardIcon>
              <h3>Doar</h3>
              <p className="muted">R$ 190 castram um gato no mutirão. PIX, cartão ou transferência internacional.</p>
              <span className="arrow-link">Fazer uma doação</span>
            </Link>
            <Link className="card card--link" href="/apadrinhamento">
              <CardIcon>{Icons.building}</CardIcon>
              <h3>Apadrinhamento PET</h3>
              <p className="muted">Para empresas, hotéis e pousadas: uma contribuição mensal que garante castrações todo mês.</p>
              <span className="arrow-link">Conhecer o programa</span>
            </Link>
            <Link className="card card--link" href="/adote">
              <CardIcon>{Icons.paw}</CardIcon>
              <h3>Adotar</h3>
              <p className="muted">{availablePets.length} animais castrados e vacinados esperam por uma família.</p>
              <span className="arrow-link">Ver animais</span>
            </Link>
            <Link className="card card--link" href="/como-ajudar#voluntariado">
              <CardIcon>{Icons.people}</CardIcon>
              <h3>Ser voluntário</h3>
              <p className="muted">Mutirões, lar temporário, transporte, escolas e comunicação.</p>
              <span className="arrow-link">Quero participar</span>
            </Link>
            <Link className="card card--link" href="/como-ajudar#apadrinhar-animal">
              <CardIcon>{Icons.star}</CardIcon>
              <h3>Apadrinhar um animal</h3>
              <p className="muted">Ajude a manter um animal em lar temporário até a adoção.</p>
              <span className="arrow-link">Saiba como</span>
            </Link>
            <a className="card card--link" href="https://www.instagram.com/anjosdajuda_arraial/" target="_blank" rel="noopener noreferrer">
              <CardIcon>{Icons.instagram}</CardIcon>
              <h3>Divulgar</h3>
              <p className="muted">Siga @anjosdajuda_arraial e compartilhe mutirões e animais para adoção.</p>
              <span className="arrow-link">Abrir o Instagram</span>
            </a>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="t-adocao">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Adoção responsável</span>
            <h2 id="t-adocao">Eles esperam por uma família.</h2>
            <p className="lead">
              Todos vieram das ruas de Arraial d&apos;Ajuda e estão em lares temporários de voluntários. Adoção para
              todo o Brasil.
            </p>
          </div>
          <PetsDestaque limit={4} />
          <p style={{ marginTop: 28 }}>
            <Link className="btn btn--ghost" href="/adote">
              Ver todos os animais
            </Link>
          </p>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="t-empresas">
        <div className="wrap">
          <div className="callout">
            <div>
              <span className="eyebrow" style={{ color: "var(--lilas-300)" }}>
                Para empresas, hotéis e pousadas
              </span>
              <h2 id="t-empresas">Sua empresa pode financiar castrações todo mês.</h2>
              <p>
                Com o Apadrinhamento PET, sua marca apoia a prevenção do abandono em Arraial d&apos;Ajuda e é
                reconhecida no site, nas redes e nos mutirões.
              </p>
            </div>
            <div>
              <Link className="btn btn--light" href="/apadrinhamento">
                Quero apadrinhar
              </Link>
            </div>
          </div>
          <div style={{ marginTop: 36 }}>
            <Parceiros empty="As empresas apadrinhadoras aparecerão aqui. Que tal ser a primeira?" />
          </div>
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="t-impacto">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Impacto</span>
            <h2 id="t-impacto">13 anos no mesmo lugar, com a mesma missão.</h2>
          </div>
          <Stats />
          <p style={{ marginTop: 20 }}>
            <Link className="arrow-link" href="/castracao#resultados" style={{ color: "var(--lilas-300)" }}>
              {`Em ${balanco.ano}, ${balanco.total.toLocaleString("pt-BR")} castrações em Arraial d'Ajuda. Veja o balanço`}
            </Link>
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="t-extremos">
        <div className="wrap split">
          <div className="split__img" style={{ position: "relative" }}>
            <Image src="/pets/nala.jpg" alt="Nala, cadela resgatada após um atropelamento" fill sizes="(max-width: 860px) 100vw, 50vw" style={{ objectFit: "cover" }} />
          </div>
          <div>
            <span className="eyebrow">Casos extremos</span>
            <h2 id="t-extremos">O resgate não é nossa missão. É nossa responsabilidade.</h2>
            <p>
              A Anjos d&apos;Ajuda não é uma ONG de resgate: nossa missão é a castração e a educação. Mas, quando o
              sofrimento é grave e não há outra saída, não desviamos o olhar.
            </p>
            <p>
              Nala foi atropelada, perdeu um membro dianteiro e ninguém ia ajudá-la. Foi resgatada, reabilitada e
              encontrou uma família.
            </p>
            <p className="muted small">
              A ONG não tem sede própria: os animais resgatados ficam em lares temporários de voluntários, por isso
              cada caso é avaliado pela equipe. Maus-tratos são crime e também podem ser denunciados à polícia.
            </p>
            <Link className="arrow-link" href="/contato">
              Como acionar a ONG
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="t-depo">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Quem conhece, apoia</span>
            <h2 id="t-depo">O que dizem voluntários e apoiadores.</h2>
          </div>
          <Depoimentos />
        </div>
      </section>

      <section className="section section--lilac" aria-labelledby="t-contato">
        <div className="wrap split">
          <div>
            <span className="eyebrow">Fale com a gente</span>
            <h2 id="t-contato">Atendimento feito por pessoas, não por robôs.</h2>
            <p className="lead">
              Respondemos pelo WhatsApp, e-mail e Instagram. Diga o que você precisa e a mensagem já chega para a
              pessoa certa.
            </p>
          </div>
          <div className="btn-row">
            <a className="btn btn--wa" href={waLink("Olá! Vim pelo site da Anjos d'Ajuda e gostaria de mais informações.")} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            <a className="btn btn--ghost" href="https://www.instagram.com/anjosdajuda_arraial/" target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <Link className="btn btn--ghost" href="/contato">
              Outras formas
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
