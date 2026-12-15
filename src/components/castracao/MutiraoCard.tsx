import Link from "next/link";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import { proximosMutiroes, formatDate, SITUACAO_LABEL, meta } from "@/lib/mutiroes";
import { brl, CUSTO_CASTRACAO } from "@/lib/site";

/** Cartão do próximo mutirão. Sem data cadastrada, mostra "Data em definição". */
export function MutiraoCard({ dark = false }: { dark?: boolean }) {
  const [proximo] = proximosMutiroes();
  const box = dark ? "bg-[#2D1A4A] border-white/10 text-white" : "bg-white border-[#E9D5FF] text-[#1A103C]";
  const muted = dark ? "text-white/70" : "text-[#7C6B8E]";

  return (
    <article className={`rounded-2xl border-2 border-dashed p-7 md:p-9 ${box}`}>
      <p className="text-xs font-bold uppercase tracking-widest text-[#C084FC] mb-3">Próximo mutirão de castração</p>
      {proximo ? (
        <>
          <h3 className="text-2xl md:text-3xl font-black mb-4 first-letter:uppercase">{formatDate(proximo.data)}</h3>
          <ul className={`grid gap-2 text-sm mb-6 ${muted}`}>
            {proximo.horario && (
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#C084FC]" aria-hidden /> Horário: {proximo.horario}
              </li>
            )}
            {proximo.local && (
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#C084FC]" aria-hidden /> Local: {proximo.local}
              </li>
            )}
            {proximo.vagas ? (
              <li className="flex items-center gap-2">
                <CalendarDays className="w-4 h-4 text-[#C084FC]" aria-hidden /> {proximo.vagas} vagas
              </li>
            ) : null}
          </ul>
          <span className="inline-block rounded-full bg-[#F3E8FF] text-[#7E22CE] text-xs font-bold px-3 py-1 mb-6">
            {SITUACAO_LABEL[proximo.situacao]}
          </span>
        </>
      ) : (
        <>
          <h3 className="text-2xl md:text-3xl font-black mb-3">Data em definição</h3>
          <p className={`mb-6 leading-relaxed ${muted}`}>
            Faça a pré-inscrição agora: a equipe avisa pelo WhatsApp assim que a data for confirmada.
          </p>
        </>
      )}

      {meta.mostrar && meta.valor_meta > 0 && (
        <p className={`text-sm mb-6 ${muted}`}>
          Meta do mutirão: <strong className={dark ? "text-white" : "text-[#1A103C]"}>{brl(meta.valor_meta)}</strong>{" "}
          = {Math.floor(meta.valor_meta / CUSTO_CASTRACAO)} castrações.
        </p>
      )}

      <div className="flex flex-col sm:flex-row gap-3">
        {proximo?.situacao === "esgotadas" ? (
          <Link href="/castracao#inscricao" className="inline-flex justify-center rounded-lg px-6 py-3 font-bold bg-[#7E22CE] text-white hover:bg-[#6B21A8] transition-colors">
            Entrar na lista de espera
          </Link>
        ) : (
          <Link href="/castracao#inscricao" className="inline-flex justify-center rounded-lg px-6 py-3 font-bold bg-[#7E22CE] text-white hover:bg-[#6B21A8] transition-colors">
            Fazer pré-inscrição
          </Link>
        )}
        <Link
          href="/doe"
          className={`inline-flex justify-center rounded-lg px-6 py-3 font-bold border-2 transition-colors ${
            dark ? "border-[#C084FC] text-[#C084FC] hover:bg-[#C084FC] hover:text-[#1A103C]" : "border-[#E9D5FF] text-[#7E22CE] hover:border-[#7E22CE]"
          }`}
        >
          Doar {brl(CUSTO_CASTRACAO)} = 1 castração
        </Link>
      </div>
    </article>
  );
}

export function MetaProgresso() {
  if (!meta.mostrar || meta.valor_meta <= 0 || meta.valor_arrecadado <= 0) return null;
  const pct = Math.min(100, Math.round((meta.valor_arrecadado / meta.valor_meta) * 100));
  return (
    <div className="rounded-xl bg-white border border-[#E9D5FF] p-6">
      <div className="flex justify-between text-sm font-semibold text-[#1A103C] mb-2">
        <span>{meta.titulo}</span>
        <span>{pct}%</span>
      </div>
      <div className="h-3 rounded-full bg-[#F3E8FF] overflow-hidden" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full bg-[#7E22CE]" style={{ width: `${pct}%` }} />
      </div>
      <p className="text-sm text-[#7C6B8E] mt-2">
        {brl(meta.valor_arrecadado)} de {brl(meta.valor_meta)}
      </p>
    </div>
  );
}
