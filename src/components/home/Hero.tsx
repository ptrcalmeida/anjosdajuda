import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-[88vh] flex items-center justify-center overflow-hidden">
      <Image
        src="/story/mutirao-voluntarios.jpg"
        alt="Voluntários da Anjos d'Ajuda durante um mutirão de castração"
        fill
        className="object-cover object-center"
        priority
        sizes="100vw"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-[#1A103C]/50 via-[#1A103C]/65 to-[#1A103C]/85" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 py-24 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-[#C084FC] mb-6">
          Arraial d&apos;Ajuda · Porto Seguro · Desde 2013
        </p>

        <h1
          className="text-5xl md:text-7xl font-black text-white tracking-tight leading-none mb-6"
          style={{ textShadow: "0 2px 16px rgba(0,0,0,0.4)" }}
        >
          Castração é um <span className="text-[#C084FC]">ato de amor.</span>
          <span className="sr-only"> ONG de proteção animal em Arraial d&apos;Ajuda, Bahia</span>
        </h1>

        <p
          className="text-lg md:text-xl text-white/85 max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ textShadow: "0 1px 8px rgba(0,0,0,0.5)" }}
        >
          A Anjos d&apos;Ajuda combate o abandono animal pela raiz: mutirões de
          castração, educação e adoção responsável. Há 13 anos, sem apoio
          público, só com doações e trabalho voluntário.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
          <Link
            href="/castracao#inscricao"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg px-8 py-4 text-lg font-bold bg-[#FF6B4A] text-white hover:bg-[#E55530] transition-colors"
          >
            Quero castrar meu animal
          </Link>
          <Link
            href="/doe"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg px-8 py-4 text-lg font-bold border-2 border-white text-white hover:bg-white hover:text-[#1A103C] transition-colors"
          >
            Doar para o mutirão
          </Link>
        </div>
        <Link
          href="/adote"
          className="text-sm text-white/70 hover:text-white transition-colors underline underline-offset-4"
        >
          Ou conheça quem está esperando um lar →
        </Link>
      </div>
    </section>
  );
}
