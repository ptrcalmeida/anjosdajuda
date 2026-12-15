import Link from "next/link";
import { brl, CUSTO_CASTRACAO } from "@/lib/site";

export default function ApadrinhamentoCallout() {
  return (
    <section className="bg-white py-20 px-4">
      <div className="max-w-5xl mx-auto rounded-2xl bg-[#F3E8FF] border border-[#E9D5FF] p-8 md:p-12 grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#7E22CE] mb-3">Para empresas, hotéis e pousadas</p>
          <h2 className="text-3xl font-black text-[#1A103C] mb-4 leading-tight">Apadrinhamento PET</h2>
          <p className="text-[#7C6B8E] leading-relaxed">
            Sua empresa financia castrações nos mutirões e mostra, com números, o impacto que gera em
            Arraial d&apos;Ajuda. Cada {brl(CUSTO_CASTRACAO)} apadrinhados correspondem a uma castração.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <Link href="/apadrinhamento" className="inline-flex justify-center rounded-lg px-6 py-3 font-bold bg-[#7E22CE] text-white hover:bg-[#6B21A8] transition-colors">
            Conhecer o programa
          </Link>
          <Link href="/parceria" className="inline-flex justify-center rounded-lg px-6 py-3 font-bold border-2 border-[#E9D5FF] bg-white text-[#7E22CE] hover:border-[#7E22CE] transition-colors">
            Doar ração (parceria separada)
          </Link>
        </div>
      </div>
    </section>
  );
}
