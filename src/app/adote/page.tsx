import type { Metadata } from "next";
import Image from "next/image";
import { PetCard } from "@/components/blocks";
import { PetGrid } from "@/components/pets/PetGrid";
import { adoptedPets, availablePets } from "@/lib/pets";

export const metadata: Metadata = {
  title: "Adote um Cão ou Gato — Anjos d'Ajuda, Arraial d'Ajuda (BA)",
  description:
    "Adote um cão ou gato resgatado em Arraial d'Ajuda, Bahia. Todos os animais são castrados e vacinados. Adoção responsável para todo o Brasil.",
  alternates: { canonical: "/adote" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Como adotar um animal da Anjos d'Ajuda?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Navegue pela galeria, encontre o animal que tocou seu coração e clique em 'Quero adotar' para falar com a equipe pelo WhatsApp.",
      },
    },
    {
      "@type": "Question",
      name: "Os animais são castrados e vacinados?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sim. Os animais disponíveis para adoção são vacinados e castrados; quando a castração ainda está pendente, isso aparece na página do animal.",
      },
    },
    {
      "@type": "Question",
      name: "A adoção é para todo o Brasil?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sim. Realizamos adoções responsáveis para todo o Brasil, com assinatura de termo de adoção e acompanhamento pós-adoção.",
      },
    },
    {
      "@type": "Question",
      name: "Existe algum custo para adotar?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A adoção em si é gratuita. Pedimos apenas compromisso com o bem-estar do animal e a assinatura do termo de adoção responsável.",
      },
    },
  ],
};

export default function AdotePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Adoção responsável</span>
          <h1>Adote um cão ou gato em Arraial d&apos;Ajuda</h1>
          <p className="lead">
            <strong>{availablePets.length} animais</strong> esperam por uma família. Todos vieram das ruas de Arraial
            d&apos;Ajuda e estão em lares temporários de voluntários, que cuidam deles com recursos próprios.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="t-galeria">
        <div className="wrap">
          <h2 id="t-galeria" className="sr-only">
            Animais disponíveis
          </h2>
          <PetGrid pets={availablePets} cards={availablePets.map((p) => <PetCard key={p.id} pet={p} />)} />
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="t-como">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Como adotar</span>
            <h2 id="t-como">Quatro passos, sempre com uma pessoa da equipe.</h2>
          </div>
          <ol className="steps">
            <li>
              <h3>Escolha um animal</h3>
              <p>Navegue pela galeria e abra a página de quem tocou seu coração.</p>
            </li>
            <li>
              <h3>Entre em contato</h3>
              <p>Clique em “Quero adotar” e fale com a equipe pelo WhatsApp.</p>
            </li>
            <li>
              <h3>Conversa e avaliação</h3>
              <p>Um bate-papo rápido para garantir que o animal vai para o lar certo.</p>
            </li>
            <li>
              <h3>Adoção responsável</h3>
              <p>Assinatura do termo de adoção e acompanhamento depois da adoção.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="t-adotados">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Finais felizes</span>
            <h2 id="t-adotados">Mais de 700 adoções desde 2013</h2>
            <p className="lead">
              Abaixo, os {adoptedPets.length} animais adotados acompanhados pelo site desde 2026 — uma pequena parte
              dessa história.
            </p>
          </div>
          <div className="adopted-grid">
            {adoptedPets.map((p) => (
              <div className="adopted" key={p.id}>
                {p.photo ? <Image src={p.photo} alt="" width={104} height={104} loading="lazy" /> : <span className="adopted__ph" aria-hidden="true" />}
                {p.name}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
