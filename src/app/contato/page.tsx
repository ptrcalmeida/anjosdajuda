import type { Metadata } from "next";
import Link from "next/link";
import { ContatoForm } from "@/components/forms/Forms";
import { waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contato — Anjos d'Ajuda, Arraial d'Ajuda (BA)",
  description:
    "Fale com a ONG Anjos d'Ajuda pelo WhatsApp (73) 99921-4880, e-mail ou Instagram. Castração, adoção, doação, voluntariado, parcerias e denúncias de maus-tratos.",
  alternates: { canonical: "/contato" },
};

const WA = (text: string) => ({ href: waLink(text), target: "_blank", rel: "noopener noreferrer" });

export default function ContatoPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Fale conosco</span>
          <h1>Como podemos ajudar?</h1>
          <p className="lead">
            O atendimento é feito por pessoas da equipe, pelo WhatsApp e por e-mail. Escolha o assunto e a mensagem já
            chega pronta.
          </p>
        </div>
      </section>

      <section className="section" aria-label="Assuntos">
        <div className="wrap">
          <div className="cols cols--3">
            <a className="card card--link" {...WA("Olá! Quero inscrever meu animal no próximo mutirão de castração.")}>
              <h3>Castrar meu animal</h3>
              <p className="muted">Inscrição nos mutirões de castração.</p>
              <span className="arrow-link">WhatsApp</span>
            </a>
            <a className="card card--link" {...WA("Olá, gostaria de adotar um animal da Anjos d'Ajuda.")}>
              <h3>Adotar</h3>
              <p className="muted">Dúvidas sobre um animal ou sobre o processo.</p>
              <span className="arrow-link">WhatsApp</span>
            </a>
            <Link className="card card--link" href="/apadrinhamento#interesse">
              <h3>Empresa parceira</h3>
              <p className="muted">Apadrinhamento PET ou doação de ração.</p>
              <span className="arrow-link">Formulário</span>
            </Link>
            <Link className="card card--link" href="/doe">
              <h3>Doar</h3>
              <p className="muted">PIX, cartão ou transferência internacional.</p>
              <span className="arrow-link">Página de doação</span>
            </Link>
            <a className="card card--link" {...WA("Olá, gostaria de me voluntariar na Anjos d'Ajuda.")}>
              <h3>Ser voluntário</h3>
              <p className="muted">Mutirões, lar temporário, transporte, escolas.</p>
              <span className="arrow-link">WhatsApp</span>
            </a>
            <a className="card card--link" {...WA("Olá, quero denunciar um caso de maus-tratos.")}>
              <h3>Denunciar maus-tratos</h3>
              <p className="muted">Maus-tratos são crime. Denuncie também à polícia.</p>
              <span className="arrow-link">WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="t-canais">
        <div className="wrap split split--top">
          <div>
            <h2 id="t-canais">Canais oficiais</h2>
            <ul className="checklist">
              <li>
                <strong>WhatsApp:</strong> <a {...WA("Olá! Vim pelo site da Anjos d'Ajuda.")}>(73) 99921-4880</a>
              </li>
              <li>
                <strong>E-mail:</strong> <a href="mailto:anjosdajuda@gmail.com">anjosdajuda@gmail.com</a>
              </li>
              <li>
                <strong>Instagram:</strong>{" "}
                <a href="https://www.instagram.com/anjosdajuda_arraial/" target="_blank" rel="noopener noreferrer">
                  @anjosdajuda_arraial
                </a>
              </li>
              <li>
                <strong>Local:</strong> Arraial d&apos;Ajuda, Porto Seguro — BA
              </li>
            </ul>
            <p className="muted small">
              A ONG não tem sede aberta ao público. Os mutirões acontecem em locais divulgados a cada edição.
            </p>
          </div>
          <div className="form-card">
            <h3>Enviar mensagem</h3>
            <ContatoForm />
          </div>
        </div>
      </section>
    </>
  );
}
