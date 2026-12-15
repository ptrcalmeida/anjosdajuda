import Link from "next/link";
import { MutiraoCard } from "@/components/castracao/MutiraoCard";

export default function CastracaoHighlight() {
  return (
    <section className="bg-[#FAF8FF] py-20 px-4 border-b border-[#E9D5FF]">
      <div className="max-w-6xl mx-auto grid gap-10 md:grid-cols-2 md:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#7E22CE] mb-3">Nossa principal frente</p>
          <h2 className="text-3xl md:text-4xl font-black text-[#1A103C] mb-5 leading-tight">
            Cada castração evita dezenas de animais nas ruas.
          </h2>
          <p className="text-lg text-[#7C6B8E] leading-relaxed mb-4">
            Uma única fêmea não castrada pode gerar até 67 filhotes em seis anos. Por isso a
            Anjos d&apos;Ajuda organiza mutirões de castração para cães e gatos de famílias de baixa
            renda e animais de rua de Arraial d&apos;Ajuda e região.
          </p>
          <Link href="/castracao" className="font-bold text-[#7E22CE] underline underline-offset-4 hover:no-underline">
            Como funcionam os mutirões →
          </Link>
        </div>
        <MutiraoCard />
      </div>
    </section>
  );
}
