import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { ApadrinhamentoForm } from "@/components/castracao/ApadrinhamentoForm";
import { brl, CUSTO_CASTRACAO, waLink } from "@/lib/site";
import parceiros from "@/data/parceiros.json";

export const metadata: Metadata = {
  title: "Apadrinhamento PET para empresas, hotéis e pousadas — ONG Anjos d'Ajuda",
  description:
    "Programa de apadrinhamento empresarial da ONG Anjos d'Ajuda em Arraial d'Ajuda (BA): sua empresa, hotel ou pousada financia castrações de cães e gatos todo mês.",
  alternates: { canonical: "/apadrinhamento" },
};

interface Apadrinhador {
  nome: string;
  logo?: string;
  link?: string;
  autorizado: boolean;
}

const steps = [
  { n: "1", title: "Manifeste interesse", body: "Preencha o formulário abaixo ou fale pelo WhatsApp." },
  { n: "2", title: "Conversa com a equipe", body: "Definimos juntos o valor mensal e a forma de reconhecimento da sua marca." },
  { n: "3", title: "Contribuição mensal", body: "Sua empresa contribui todo mês, com recibo de cada doação." },
  { n: "4", title: "Prestação de contas", body: "Você acompanha os resultados dos mutirões na página de transparência." },
];

const beneficios = [
  { title: "Site", body: "Logo e link na vitrine de apadrinhadores desta página." },
  { title: "Redes sociais", body: "Menção nos perfis da ONG no Instagram, Facebook e YouTube." },
  { title: "Mutirões", body: "Sua marca presente nos mutirões de castração em Arraial d'Ajuda." },
  { title: "Documentação", body: "Recibo de cada doação com o CNPJ da associação. Consulte seu contador sobre dedução." },
];

export default function ApadrinhamentoPage() {
  const apadrinhadores = (parceiros.apadrinhadores as Apadrinhador[]).filter((p) => p.autorizado === true);

  return (
    <>
      <section className="bg-[#1A103C] px-4 py-20">
        <div className="max-w-6xl mx-auto grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#C084FC] mb-3">Apadrinhamento PET · para empresas</p>
            <h1 className="text-4xl md:text-5xl font-black text-white mb-5 leading-tight">
              Sua empresa financiando castrações todo mês.
            </h1>
            <p className="text-lg text-white/70 leading-relaxed mb-8">
              Hotéis, pousadas, restaurantes, marcas e comércios de Arraial d&apos;Ajuda e região podem
              apadrinhar a castração de cães e gatos com uma contribuição mensal e mostrar que cuidam do
              lugar onde trabalham.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="#interesse" className="inline-flex justify-center rounded-lg px-6 py-3 font-bold bg-[#FF6B4A] text-white hover:bg-[#E55530] transition-colors">
                Quero apadrinhar
              </Link>
              <a
                href={waLink("Olá! Represento uma empresa e quero saber mais sobre o Apadrinhamento PET da Anjos d'Ajuda.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center rounded-lg px-6 py-3 font-bold border-2 border-[#C084FC] text-[#C084FC] hover:bg-[#C084FC] hover:text-[#1A103C] transition-colors"
              >
                Conversar pelo WhatsApp
              </a>
            </div>
          </div>
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
            <Image src="/story/protetores.jpg" alt="Voluntários da Anjos d'Ajuda com animais atendidos" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" priority />
          </div>
        </div>
      </section>

      <SectionWrapper>
        <div className="grid gap-10 md:grid-cols-2 md:items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#7E22CE] mb-3">Por que contribuição recorrente</p>
            <h2 className="text-3xl font-black text-[#1A103C] mb-5">Mutirão se planeja com previsibilidade.</h2>
            <p className="text-[#7C6B8E] leading-relaxed mb-4">
              Doações pontuais ajudam, mas um mutirão precisa de insumos, equipe e agenda definidos com
              antecedência. Uma contribuição mensal garante que as castrações aconteçam todo mês, e não só
              quando sobra recurso.
            </p>
            <p className="text-[#7C6B8E] leading-relaxed">
              O Apadrinhamento PET é destinado às castrações. Doação de ração é outra parceria, com
              página própria.
            </p>
          </div>
          <div className="rounded-2xl bg-[#F3E8FF] border border-[#E9D5FF] p-7">
            <h3 className="font-black text-[#1A103C] mb-2">Quanto vale cada contribuição</h3>
            <p className="text-4xl font-black text-[#7E22CE] mb-2">{brl(CUSTO_CASTRACAO)}</p>
            <p className="text-[#7C6B8E] mb-4">
              é o custo de referência de <strong className="text-[#1A103C]">1 castração completa</strong>. Sua
              empresa escolhe quantas castrações por mês quer apadrinhar.
            </p>
            <ul className="grid gap-2 text-sm text-[#2D1A4A]">
              {[1, 3, 5].map((n) => (
                <li key={n} className="flex gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#7E22CE] mt-0.5" aria-hidden />
                  {n} {n === 1 ? "castração" : "castrações"} por mês = {brl(n * CUSTO_CASTRACAO)}/mês
                </li>
              ))}
            </ul>
            <p className="text-xs text-[#7C6B8E] mt-4">A proposta final é combinada com a equipe.</p>
          </div>
        </div>
      </SectionWrapper>

      <section className="bg-[#FAF8FF] py-16 px-4 border-y border-[#E9D5FF]">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#7E22CE] mb-6 text-center">Como funciona</p>
          <ol className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {steps.map((s) => (
              <li key={s.n}>
                <span className="block text-4xl font-black text-[#E9D5FF] leading-none mb-3">{s.n}</span>
                <h3 className="font-black text-[#1A103C] text-sm mb-1">{s.title}</h3>
                <p className="text-xs text-[#7C6B8E] leading-relaxed">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <SectionWrapper>
        <p className="text-xs font-semibold uppercase tracking-widest text-[#7E22CE] mb-3">O que sua empresa recebe</p>
        <h2 className="text-3xl font-black text-[#1A103C] mb-8">Reconhecimento junto a quem se importa com animais.</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {beneficios.map((b) => (
            <div key={b.title} className="rounded-xl border border-[#E9D5FF] bg-white p-6">
              <h3 className="font-black text-[#1A103C] mb-2">{b.title}</h3>
              <p className="text-sm text-[#7C6B8E] leading-relaxed">{b.body}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-[#7C6B8E] mt-4">Logos e nomes só são publicados com autorização da empresa.</p>
      </SectionWrapper>

      <section className="bg-[#F3E8FF] py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-black text-[#1A103C] mb-6">Empresas que apadrinham castrações</h2>
          {apadrinhadores.length > 0 ? (
            <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {apadrinhadores.map((p) => (
                <li key={p.nome} className="rounded-xl bg-white border border-[#E9D5FF] p-4 flex items-center justify-center text-center min-h-24">
                  {p.link ? (
                    <a href={p.link} target="_blank" rel="noopener noreferrer" className="font-bold text-[#1A103C]">
                      {p.logo ? <Image src={p.logo} alt={p.nome} width={140} height={70} className="object-contain" /> : p.nome}
                    </a>
                  ) : p.logo ? (
                    <Image src={p.logo} alt={p.nome} width={140} height={70} className="object-contain" />
                  ) : (
                    <span className="font-bold text-[#1A103C]">{p.nome}</span>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="rounded-xl border-2 border-dashed border-[#E9D5FF] bg-white p-8 text-center text-[#7C6B8E]">
              As empresas apadrinhadoras aparecerão aqui. Que tal ser a primeira?
            </p>
          )}
        </div>
      </section>

      <section id="interesse" className="py-20 px-4 scroll-mt-24">
        <div className="max-w-6xl mx-auto grid gap-10 md:grid-cols-2 md:items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#7E22CE] mb-3">Formulário de interesse</p>
            <h2 className="text-3xl font-black text-[#1A103C] mb-4">Vamos conversar?</h2>
            <p className="text-[#7C6B8E] leading-relaxed mb-4">
              Conte um pouco sobre sua empresa. Uma pessoa da equipe responde pelo WhatsApp.
            </p>
            <p className="text-sm text-[#7C6B8E]">
              ONG Anjos d&apos;Ajuda · CNPJ 20.699.396/0001-14 · Associação sem fins lucrativos · Afiliada à Rede FEBRACA
            </p>
            <p className="text-sm text-[#7C6B8E] mt-6">
              Quer doar ração?{" "}
              <Link href="/parceria" className="font-bold text-[#7E22CE] underline">
                Conheça a parceria de ração
              </Link>
              .
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-[#E9D5FF] p-6 md:p-8">
            <ApadrinhamentoForm />
          </div>
        </div>
      </section>
    </>
  );
}
