import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { VoluntariadoForm } from "@/components/forms/Forms";
import { waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Como ajudar a ONG Anjos d'Ajuda — doação, voluntariado, adoção e apadrinhamento",
  description:
    "Seja voluntário em Arraial d'Ajuda, doe para os mutirões de castração, adote, apadrinhe um animal ou leve sua empresa para o Apadrinhamento PET.",
  alternates: { canonical: "/como-ajudar" },
};

const funcoes = [
  ["Mutirões de castração", "Recepção, transporte e cuidados pós-operatórios. Não precisa ser veterinário."],
  ["Lar temporário", "Acolha um animal em tratamento ou aguardando adoção. É a diferença entre a rua e um futuro."],
  ["Transporte", "Leve animais ao veterinário, aos mutirões ou a encontros de adoção."],
  ["Educação nas escolas", "Participe das ações com crianças e adolescentes sobre guarda responsável."],
  ["Comunicação", "Design, fotografia, vídeo e texto para divulgar animais, mutirões e campanhas."],
  ["À distância", "Divulgação, captação de doações e apoio em tarefas online."],
];

export default function ComoAjudarPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Como ajudar</span>
          <h1>Cada gesto conta. Escolha o seu.</h1>
          <p className="lead">
            A Anjos d&apos;Ajuda funciona 100% com doações e trabalho voluntário, sem repasse público. Veja como você —
            ou sua empresa — pode fazer parte.
          </p>
        </div>
      </section>

      <section className="section" aria-label="Formas de ajudar">
        <div className="wrap">
          <div className="cols cols--3">
            <Link className="card card--link" href="/doe">
              <h3>Doar</h3>
              <p className="muted">PIX, cartão ou transferência internacional. R$ 190 castram um gato no mutirão.</p>
              <span className="arrow-link">Doar agora</span>
            </Link>
            <Link className="card card--link" href="/apadrinhamento">
              <h3>Apadrinhamento PET</h3>
              <p className="muted">Empresas, hotéis e pousadas financiando castrações todo mês.</p>
              <span className="arrow-link">Para empresas</span>
            </Link>
            <Link className="card card--link" href="#apadrinhar-animal">
              <h3>Apadrinhar um animal</h3>
              <p className="muted">Ajude a manter um animal em lar temporário até que ele seja adotado.</p>
              <span className="arrow-link">Saiba como</span>
            </Link>
            <Link className="card card--link" href="#voluntariado">
              <h3>Voluntariado</h3>
              <p className="muted">Mutirões, lar temporário, transporte, escolas e comunicação.</p>
              <span className="arrow-link">Quero ser voluntário</span>
            </Link>
            <Link className="card card--link" href="/adote">
              <h3>Adotar</h3>
              <p className="muted">Dê um lar a um animal castrado e vacinado. Adoção para todo o Brasil.</p>
              <span className="arrow-link">Ver animais</span>
            </Link>
            <Link className="card card--link" href="#divulgar">
              <h3>Divulgar</h3>
              <p className="muted">Compartilhar um mutirão ou um animal para adoção já ajuda muito.</p>
              <span className="arrow-link">Como divulgar</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--tint" id="voluntariado" aria-labelledby="t-vol">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Voluntariado</span>
            <h2 id="t-vol">Mais de 30 voluntários. Uma missão.</h2>
            <p className="lead">
              Se você mora em Arraial d&apos;Ajuda ou arredores — ou quer ajudar à distância — há uma forma de
              contribuir.
            </p>
          </div>
          <div className="cols cols--3">
            {funcoes.map(([t, d]) => (
              <div className="card" key={t}>
                <h3>{t}</h3>
                <p className="muted">{d}</p>
              </div>
            ))}
          </div>

          <div className="split split--top" style={{ marginTop: 56 }}>
            <div>
              <h3 style={{ fontSize: "1.5rem" }}>Quero ser voluntário</h3>
              <p>Conte um pouco sobre você e como quer ajudar. Uma pessoa da equipe responde pelo WhatsApp.</p>
              <a
                className="btn btn--wa"
                href={waLink("Olá, gostaria de me voluntariar na Anjos d'Ajuda.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                Prefiro falar pelo WhatsApp
              </a>
            </div>
            <div className="form-card">
              <VoluntariadoForm />
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="apadrinhar-animal" aria-labelledby="t-apa">
        <div className="wrap split">
          <div className="split__img" style={{ position: "relative" }}>
            <Image
              src="/story/voluntarios-grupo.jpg"
              alt="Voluntários da Anjos d'Ajuda com animais"
              fill
              sizes="(max-width: 860px) 100vw, 50vw"
              style={{ objectFit: "cover" }}
            />
          </div>
          <div>
            <span className="eyebrow">Apadrinhamento de animais</span>
            <h2 id="t-apa">Apadrinhe um animal até ele encontrar uma família.</h2>
            <p>
              Os animais que aguardam adoção vivem em lares temporários de voluntários, que arcam com alimentação e
              cuidados do próprio bolso. Ao apadrinhar um deles, você ajuda a cobrir esses custos.
            </p>
            <p>Escolha um animal na galeria e fale com a equipe para combinar a forma de apoio.</p>
            <div className="btn-row">
              <Link className="btn btn--primary" href="/adote">
                Escolher um animal
              </Link>
              <a
                className="btn btn--ghost"
                href={waLink("Olá! Quero apadrinhar um animal da Anjos d'Ajuda.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                Falar com a equipe
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--lilac" id="divulgar" aria-labelledby="t-div">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Divulgação</span>
            <h2 id="t-div">Compartilhar também salva.</h2>
            <p className="lead">
              Cada animal tem uma página própria para compartilhar. Mutirões e campanhas são divulgados no Instagram.
            </p>
          </div>
          <div className="btn-row">
            <a className="btn btn--primary" href="https://www.instagram.com/anjosdajuda_arraial/" target="_blank" rel="noopener noreferrer">
              Seguir @anjosdajuda_arraial
            </a>
            <a className="btn btn--ghost" href="https://www.facebook.com/anjosdajudaba/" target="_blank" rel="noopener noreferrer">
              Facebook
            </a>
            <a className="btn btn--ghost" href="https://www.youtube.com/@anjosdajuda7134" target="_blank" rel="noopener noreferrer">
              YouTube
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
