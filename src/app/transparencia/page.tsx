import type { Metadata } from "next";
import Link from "next/link";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { mutiroesRealizados } from "@/lib/mutiroes";
import { brl } from "@/lib/site";
import transparencia from "@/data/transparencia.json";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Transparência — ONG Anjos d'Ajuda, Arraial d'Ajuda (BA)",
  description:
    "Como a ONG Anjos d'Ajuda usa as doações: distribuição dos recursos, resultados dos mutirões de castração e prestações de contas.",
  alternates: { canonical: "/transparencia" },
};

interface Recurso {
  periodo: string;
  recebido: number;
  castracao?: number;
  alimentacao?: number;
  resgate?: number;
}
interface Documento {
  titulo: string;
  arquivo: string;
}

export default function TransparenciaPage() {
  const realizados = mutiroesRealizados();
  const totalCastracoes = realizados.reduce((s, m) => s + (m.total ?? 0), 0);
  const recursos = transparencia.recursos as Recurso[];
  const documentos = transparencia.documentos as Documento[];

  return (
    <>
      <SectionWrapper>
        <p className="text-xs font-semibold uppercase tracking-widest text-[#7E22CE] mb-3">Transparência</p>
        <h1 className="text-4xl md:text-5xl font-black text-[#1A103C] mb-5">Para onde vai cada doação</h1>
        <p className="text-lg text-[#7C6B8E] max-w-2xl leading-relaxed">
          A Anjos d&apos;Ajuda é uma associação sem fins lucrativos (CNPJ 20.699.396/0001-14), sem
          salários e sem apoio público. Aqui publicamos como os recursos são usados e os resultados
          dos mutirões.
        </p>
      </SectionWrapper>

      <section className="bg-[#FAF8FF] py-16 px-4 border-y border-[#E9D5FF]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-black text-[#1A103C] mb-8">Distribuição das doações</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {transparencia.distribuicao.map((d) => (
              <div key={d.area} className="rounded-xl bg-white border border-[#E9D5FF] p-6">
                <p className="text-5xl font-black text-[#7E22CE] mb-2">{d.percentual}%</p>
                <h3 className="font-black text-[#1A103C] mb-2">{d.area}</h3>
                <p className="text-sm text-[#7C6B8E] leading-relaxed">{d.descricao}</p>
                <div className="mt-4 h-2 rounded-full bg-[#F3E8FF]">
                  <div className="h-full rounded-full bg-[#7E22CE]" style={{ width: `${d.percentual}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionWrapper>
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-black text-[#1A103C] mb-4">Resultados dos mutirões</h2>
            {realizados.length > 0 ? (
              <>
                <p className="text-[#7C6B8E] mb-4">
                  <strong className="text-3xl font-black text-[#1A103C]">{totalCastracoes}</strong> castrações
                  em {realizados.length} {realizados.length === 1 ? "mutirão publicado" : "mutirões publicados"}.
                </p>
                <Link href="/castracao#resultados" className="font-bold text-[#7E22CE] underline">
                  Ver mutirão por mutirão →
                </Link>
              </>
            ) : (
              <p className="text-[#7C6B8E]">Os resultados de cada mutirão serão publicados aqui.</p>
            )}
          </div>
          <div>
            <h2 className="text-2xl font-black text-[#1A103C] mb-4">Prestação de contas</h2>
            {recursos.length > 0 ? (
              <ul className="grid gap-2 mb-6">
                {recursos.map((r) => (
                  <li key={r.periodo} className="rounded-lg border border-[#E9D5FF] bg-white p-4 text-sm text-[#7C6B8E]">
                    <strong className="text-[#1A103C]">{r.periodo}:</strong> {brl(r.recebido)} recebidos
                  </li>
                ))}
              </ul>
            ) : null}
            {documentos.length > 0 ? (
              <ul className="grid gap-2">
                {documentos.map((d) => (
                  <li key={d.arquivo}>
                    <a href={d.arquivo} className="font-bold text-[#7E22CE] underline" target="_blank" rel="noopener noreferrer">
                      {d.titulo} (PDF)
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
            {recursos.length === 0 && documentos.length === 0 && (
              <p className="text-[#7C6B8E]">
                Os relatórios de prestação de contas serão publicados aqui. Dúvidas sobre o uso dos
                recursos? Escreva para{" "}
                <a href="mailto:anjosdajuda@gmail.com" className="text-[#7E22CE] underline">
                  anjosdajuda@gmail.com
                </a>
                .
              </p>
            )}
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
