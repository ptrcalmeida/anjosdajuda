import petsData from "@/data/pets.json";

export interface Pet {
  id: string;
  name: string;
  species: string;
  gender: string;
  age: number | null;
  age_label?: string;
  neutered?: boolean;
  /** Padrão: vacinado. `null` = não informado; `false` = vacinação pendente. */
  vaccinated?: boolean | null;
  description: string;
  photo: string | null;
  /** Fotos extras, mostradas só na página do animal (ex.: irmãos no mesmo anúncio). */
  photos?: string[];
  status: string;
  featured: boolean;
}

export const pets = petsData as Pet[];
/** Animais que aparecem na galeria: disponíveis e em processo de adoção. */
export const listedPets = pets.filter((p) => p.status === "available" || p.status === "fostered");
export const availablePets = pets.filter((p) => p.status === "available");
export const adoptedPets = pets.filter((p) => p.status === "adopted");

export function petAge(pet: Pet) {
  return pet.age_label ?? (pet.age !== null ? (pet.age === 1 ? "1 ano" : `${pet.age} anos`) : "Idade desconhecida");
}

export function petMeta(pet: Pet) {
  return [pet.species, pet.gender, petAge(pet)].filter(Boolean).join(" · ");
}

export function featuredPets(limit: number, exclude?: string) {
  const featured = availablePets.filter((p) => p.featured && p.id !== exclude);
  const rest = availablePets.filter((p) => !p.featured && p.id !== exclude);
  return [...featured, ...rest].slice(0, limit);
}
