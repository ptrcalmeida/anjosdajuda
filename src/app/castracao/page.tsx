import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { MutiraoCard, MetaProgresso } from "@/components/castracao/MutiraoCard";
import { PreInscricaoForm } from "@/components/castracao/PreInscricaoForm";
import { proximosMutiroes, mutiroesRealizados, formatDate, SITUACAO_LABEL } from "@/lib/mutiroes";
import { waLink } from "@/lib/site";
import castracao from "@/data/castracao.json";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Mutirão de castração em Arraial d'Ajuda e Porto Seguro — ONG Anjos d'Ajuda",
  description:
    "Mutirões de castração de cães e gatos para famílias de baixa renda e animais de rua em Arraial d'Ajuda, Porto Seguro (BA). Veja as datas e faça a pré-inscrição.",
  alternates: { canonical: "/castracao" },
};

const steps = [
  { n: "1", title: "Pré-inscrição", body: "Preencha o formulário abaixo ou chame a equipe no WhatsApp." },
  { n: "2", title: "Confirmação", body: "Uma pessoa da equipe confirma a vaga e envia as orientações de preparo." },
  { n: "3", title: "Dia do mutirão", body: "Leve o animal no horário combinado. A cirurgia é feita por veterinários." },
  { n: "4", title: "Pós-operatório", body: "Siga as orientações de cuidado. Dúvidas? A equipe responde pelo WhatsApp." },
];

export default function CastracaoPage() {
  const agenda = proximosMutiroes();
  const realizados = mutiroesRealizados();
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: castracao.faq.map((f) => ({
      "@type": "Question",
      name: f.pergunta,
      acceptedAnswer: { "@type": "Answer", text: f.resposta },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="bg-[#1A103C] px-4 py-20">
        <div className="max-w-6xl mx-auto grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#C084FC] mb-3">Castração</p>
            <h1 className="text-4xl md:text-5xl font-black text-white mb-5 leading-tight">
              Mutirões de castração em Arraial d&apos;Ajuda
            </h1>
            <p className="text-lg text-white/70 leading-relaxed mb-8">
              Castrar é a forma mais eficaz de reduzir o abandono. Nos mutirões, cães e gatos de
              famílias de baixa renda e animais de rua da região são castrados por equipe veterinária,
              com apoio de voluntários e doadores.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="#inscricao" className="inline-flex justify-center rounded-lg px-6 py-3 font-bold bg-[#FF6B4A] text-white hover:bg-[#E55530] transition-colors">
                Fazer pré-inscrição
              </Link>
              <a
                href={waLink("Olá! Vim pelo site e tenho uma dúvida sobre os mutirões de castração.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center rounded-lg px-6 py-3 font-bold border-2 border-[#C084FC] text-[#C084FC] hover:bg-[#C084FC] hover:text-[#1A103C] transition-colors"
              >
                Tirar dúvidas no WhatsApp
              </a>
            </div>
          </div>
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
            <Image
              src="/story/castracao.jpg"
              alt="Equipe da Anjos d'Ajuda em um mutirão de castração"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
        </div>
      </section>

      <SectionWrapper id="agenda">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#7E22CE] mb-3">Agenda</p>
            <h2 className="text-3xl font-black text-[#1A103C] mb-6">Próximos mutirões</h2>
            {agenda.length > 1 ? (
              <ul className="grid gap-3 mb-6">
                {agenda.slice(1).map((m) => (
                  <li key={m.data} className="rounded-xl border border-[#E9D5FF] bg-white p-4">
                    <p className="font-bold text-[#1A103C] first-letter:uppercase">{formatDate(m.data)}</p>
                    <p className="text-sm text-[#7C6B8E]">
                      {[m.horario, m.local, SITUACAO_LABEL[m.situacao]].filter(Boolean).join(" · ")}
                    </p>
                  </li>
                ))}
              </ul>
            ) : null}
            <MetaProgresso />
          </div>
          <MutiraoCard />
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
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-black text-[#1A103C] mb-4">Quem pode participar</h2>
            <ul className="grid gap-3">
              {castracao.publico.map((p) => (
                <li key={p} className="flex gap-3 text-[#7C6B8E]">
                  <CheckCircle2 className="w-5 h-5 shrink-0 text-[#7E22CE] mt-0.5" aria-hidden /> {p}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-black text-[#1A103C] mb-4">Antes do mutirão</h2>
            <ol className="grid gap-3 list-decimal pl-5 text-[#7C6B8E]">
              {castracao.orientacoes.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ol>
          </div>
        </div>
      </SectionWrapper>

      <section id="inscricao" className="bg-[#F3E8FF] py-20 px-4 scroll-mt-24">
        <div className="max-w-2xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#7E22CE] mb-3">Pré-inscrição</p>
          <h2 className="text-3xl font-black text-[#1A103C] mb-3">Quero castrar meu animal</h2>
          <p className="text-[#7C6B8E] mb-8">
            A pré-inscrição não garante vaga. A equipe responde pelo WhatsApp para confirmar a data e
            enviar as orientações.
          </p>
          <div className="rounded-2xl bg-white border border-[#E9D5FF] p-6 md:p-8">
            <PreInscricaoForm />
          </div>
        </div>
      </section>

      {realizados.length > 0 && (
        <SectionWrapper id="resultados">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#7E22CE] mb-3">Resultados</p>
          <h2 className="text-3xl font-black text-[#1A103C] mb-6">Mutirões realizados</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-[#7C6B8E]">
                <tr className="border-b border-[#E9D5FF]">
                  <th className="py-3 pr-4">Data</th>
                  <th className="py-3 pr-4">Castrações</th>
                  <th className="py-3 pr-4">Cães</th>
                  <th className="py-3">Gatos</th>
                </tr>
              </thead>
              <tbody className="text-[#1A103C]">
                {realizados.map((m) => (
                  <tr key={m.data} className="border-b border-[#E9D5FF]">
                    <td className="py-3 pr-4">{new Date(`${m.data}T12:00:00`).toLocaleDateString("pt-BR")}</td>
                    <td className="py-3 pr-4 font-bold">{m.total ?? "—"}</td>
                    <td className="py-3 pr-4">{m.caes ?? "—"}</td>
                    <td className="py-3">{m.gatos ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionWrapper>
      )}

      <SectionWrapper id="perguntas">
        <h2 className="text-3xl font-black text-[#1A103C] mb-6">Perguntas frequentes</h2>
        <div className="grid gap-3 max-w-3xl">
          {castracao.faq.map((f) => (
            <details key={f.pergunta} className="group rounded-xl border border-[#E9D5FF] bg-white p-5">
              <summary className="cursor-pointer font-bold text-[#1A103C] list-none flex justify-between gap-4">
                {f.pergunta}
                <span className="text-[#7E22CE] group-open:rotate-45 transition-transform" aria-hidden>+</span>
              </summary>
              <p className="mt-3 text-[#7C6B8E] leading-relaxed">{f.resposta}</p>
            </details>
          ))}
        </div>
      </SectionWrapper>

      <section className="bg-[#1A103C] py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-black text-white mb-4">Não tem animal para castrar?</h2>
          <p className="text-white/60 mb-8">Você ou sua empresa podem financiar as castrações do próximo mutirão.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/doe" className="inline-flex justify-center rounded-lg px-8 py-3 font-bold bg-[#FF6B4A] text-white hover:bg-[#E55530] transition-colors">
              Doar R$ 190 = 1 castração
            </Link>
            <Link href="/apadrinhamento" className="inline-flex justify-center rounded-lg px-8 py-3 font-bold border-2 border-[#C084FC] text-[#C084FC] hover:bg-[#C084FC] hover:text-[#1A103C] transition-colors">
              Apadrinhamento PET para empresas
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
