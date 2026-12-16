import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PetsDestaque } from "@/components/blocks";
import { AdoptButton } from "@/components/pets/AdoptButton";
import { listedPets, petAge } from "@/lib/pets";
import { waLink } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return listedPets.map((p) => ({ id: p.id }));
}

function findPet(id: string) {
  return listedPets.find((p) => p.id === id);
}

export async function generateMetadata({ params }: PageProps<"/adote/[id]">): Promise<Metadata> {
  const { id } = await params;
  const pet = findPet(id);
  if (!pet) return {};
  const title = `Adote ${pet.name} — ${pet.species === "Gato" ? "gato" : "cão"} em Arraial d'Ajuda | Anjos d'Ajuda`;
  const description = pet.description.slice(0, 155);
  return {
    title,
    description,
    alternates: { canonical: `/adote/${pet.id}` },
    openGraph: {
      title: `Adote ${pet.name}`,
      description,
      images: pet.photo ? [{ url: pet.photo, alt: `Foto de ${pet.name}` }] : undefined,
    },
  };
}

export default async function PetPage({ params }: PageProps<"/adote/[id]">) {
  const { id } = await params;
  const pet = findPet(id);
  if (!pet) notFound();

  const emProcesso = pet.status === "fostered";
  const facts = [
    ["Espécie", pet.species],
    ["Sexo", pet.gender],
    ["Idade", petAge(pet)],
    ["Vacinação", pet.vaccinated === null ? "Não informado" : pet.vaccinated === false ? "Pendente" : pet.gender === "Fêmea" ? "Vacinada" : "Vacinado"],
    ["Castração", pet.neutered === false ? "Pendente" : pet.gender === "Fêmea" ? "Castrada" : "Castrado"],
    ["Adoção", "Para todo o Brasil"],
  ];

  return (
    <>
      <section className="section">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Você está em">
            <Link href="/adote">Adoção</Link> › {pet.name}
          </nav>
          <div className="pet-page">
            {pet.photos?.length && pet.photo ? (
              <div className="pet-page__fotos">
                {[pet.photo, ...pet.photos].map((src, i) => (
                  <div className="pet-page__img" key={src}>
                    <Image
                      src={src}
                      alt={`Foto ${i + 1} de ${pet.name}`}
                      width={828}
                      height={828}
                      priority={i === 0}
                      sizes="(max-width: 860px) 50vw, 25vw"
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="pet-page__img">
                {pet.photo && (
                  <Image src={pet.photo} alt={`Foto de ${pet.name}`} width={828} height={1035} priority sizes="(max-width: 760px) 100vw, 50vw" />
                )}
              </div>
            )}
            <div>
              <span className={`badge ${emProcesso ? "badge--warn" : "badge--ok"}`}>
                {emProcesso ? "Em processo de adoção" : "Disponível para adoção"}
              </span>
              <h1 style={{ marginTop: 12 }}>{pet.name}</h1>
              <p className="lead" style={{ whiteSpace: "pre-line" }}>
                {pet.description}
              </p>
              <dl className="pet-facts">
                {facts.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              {emProcesso ? (
                <>
                  <p className="notice" style={{ marginBottom: 16 }}>
                    {pet.name} está em processo de adoção. Se não der certo, volta para a galeria.
                  </p>
                  <a
                    className="btn btn--ghost"
                    href={waLink(`Olá! Vi que ${pet.name} está em processo de adoção. Quero ficar na lista caso não dê certo.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Avise-me se ficar disponível
                  </a>
                </>
              ) : (
                <>
                  <div className="btn-row">
                    <AdoptButton petId={pet.id} petName={pet.name} />
                  </div>
                  <p className="small muted" style={{ marginTop: 12 }}>
                    O contato abre o WhatsApp com uma pessoa da equipe. Adoção gratuita e responsável, com termo de
                    adoção e acompanhamento.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="t-outros">
        <div className="wrap">
          <div className="section-head">
            <h2 id="t-outros">Outros animais esperando um lar</h2>
          </div>
          <PetsDestaque limit={4} exclude={pet.id} />
          <p style={{ marginTop: 24 }}>
            <Link className="btn btn--ghost" href="/adote">
              Ver todos
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
