import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdoptButton } from "@/components/pets/AdoptButton";
import type { Pet } from "@/components/pets/PetCard";
import { petAge } from "@/components/pets/PetCard";
import petsData from "@/data/pets.json";

const pets = petsData as Pet[];
const listed = pets.filter((p) => p.status === "available" || p.status === "fostered");

export const dynamicParams = false;

export function generateStaticParams() {
  return listed.map((p) => ({ id: p.id }));
}

function findPet(id: string) {
  return listed.find((p) => p.id === id);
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

  const facts = [
    ["Espécie", pet.species],
    ["Sexo", pet.gender],
    ["Idade", petAge(pet)],
    ["Saúde", pet.neutered === false ? "Vacinado · castração pendente" : "Castrado · vacinado"],
  ];

  return (
    <section className="py-12 md:py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <nav aria-label="Caminho" className="text-sm text-[#7C6B8E] mb-6">
          <Link href="/adote" className="hover:text-[#7E22CE]">
            ← Todos os animais para adoção
          </Link>
        </nav>
        <div className="grid gap-10 md:grid-cols-2 md:items-start">
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#F3E8FF]">
            {pet.photo ? (
              <Image src={pet.photo} alt={`Foto de ${pet.name}`} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" priority />
            ) : (
              <span className="absolute inset-0 flex items-center justify-center text-9xl font-black text-[#7E22CE]/10">{pet.name[0]}</span>
            )}
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#7E22CE] mb-3">
              {pet.status === "fostered" ? "Em processo de adoção" : "Disponível para adoção"}
            </p>
            <h1 className="text-4xl md:text-5xl font-black text-[#1A103C] mb-6">{pet.name}</h1>
            <dl className="grid grid-cols-2 gap-3 mb-6">
              {facts.map(([k, v]) => (
                <div key={k} className="rounded-xl border border-[#E9D5FF] bg-white p-3">
                  <dt className="text-xs text-[#7C6B8E]">{k}</dt>
                  <dd className="font-bold text-[#1A103C]">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="text-[#2D1A4A] leading-relaxed mb-8 whitespace-pre-line">{pet.description}</p>
            <AdoptButton petId={pet.id} petName={pet.name} />
            <p className="text-xs text-[#7C6B8E] mt-3">
              A adoção é gratuita e responsável: conversa com a equipe, termo de adoção e acompanhamento.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
