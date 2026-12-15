"use client";

import { useState } from "react";
import type { Pet } from "@/lib/pets";
import { waLink } from "@/lib/site";

/** Galeria com filtros. Os cartões chegam prontos do servidor (PetCard), um por animal, na mesma ordem. */
export function PetGrid({ pets, cards }: { pets: Pet[]; cards: React.ReactNode[] }) {
  const [species, setSpecies] = useState("");
  const [gender, setGender] = useState("");

  const visible = pets.map((p) => (!species || p.species === species) && (!gender || p.gender === gender));
  const count = visible.filter(Boolean).length;

  return (
    <>
      <div className="filters" role="group" aria-label="Filtrar animais">
        <div>
          <label htmlFor="f-especie">Espécie</label>
          <select id="f-especie" value={species} onChange={(e) => setSpecies(e.target.value)}>
            <option value="">Todas</option>
            <option value="Cão">Cães</option>
            <option value="Gato">Gatos</option>
          </select>
        </div>
        <div>
          <label htmlFor="f-sexo">Sexo</label>
          <select id="f-sexo" value={gender} onChange={(e) => setGender(e.target.value)}>
            <option value="">Todos</option>
            <option value="Fêmea">Fêmea</option>
            <option value="Macho">Macho</option>
          </select>
        </div>
        <p className="filters__count" aria-live="polite">
          {count} {count === 1 ? "animal" : "animais"}
        </p>
      </div>
      <div className="pet-grid">
        {cards.map((card, i) => (
          <div key={pets[i].id} style={{ display: visible[i] ? "contents" : "none" }}>
            {card}
          </div>
        ))}
      </div>
      {count === 0 && (
        <p className="empty">
          Nenhum animal com esses filtros agora. Tente outra combinação ou{" "}
          <a href={waLink("Olá! Procuro um animal para adotar com um perfil específico.")} target="_blank" rel="noopener noreferrer">
            fale com a equipe
          </a>
          .
        </p>
      )}
    </>
  );
}
