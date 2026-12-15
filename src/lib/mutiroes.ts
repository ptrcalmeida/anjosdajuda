import data from "@/data/mutiroes.json";

export type SituacaoMutirao = "em_breve" | "abertas" | "esgotadas" | "realizado";

export interface Mutirao {
  data: string; // AAAA-MM-DD
  horario?: string;
  local?: string;
  vagas?: number;
  situacao: SituacaoMutirao;
  total?: number;
  caes?: number;
  gatos?: number;
}

export interface MetaMutirao {
  titulo: string;
  valor_meta: number;
  valor_arrecadado: number;
  mostrar: boolean;
}

const mutiroes = data.mutiroes as Mutirao[];
export const meta = data.meta as MetaMutirao;

function parseDate(d: string) {
  return new Date(`${d}T12:00:00-03:00`);
}

export function formatDate(d: string) {
  return parseDate(d).toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "America/Bahia",
  });
}

export function proximosMutiroes(): Mutirao[] {
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  return mutiroes
    .filter((m) => m.situacao !== "realizado" && parseDate(m.data) >= hoje)
    .sort((a, b) => a.data.localeCompare(b.data));
}

export function mutiroesRealizados(): Mutirao[] {
  return mutiroes
    .filter((m) => m.situacao === "realizado")
    .sort((a, b) => b.data.localeCompare(a.data));
}

export const SITUACAO_LABEL: Record<SituacaoMutirao, string> = {
  em_breve: "Inscrições em breve",
  abertas: "Inscrições abertas",
  esgotadas: "Vagas esgotadas",
  realizado: "Realizado",
};
