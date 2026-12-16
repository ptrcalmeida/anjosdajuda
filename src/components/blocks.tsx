// Blocos reaproveitados nas páginas, com o HTML/CSS do protótipo aprovado (anjos.css).
import Image from "next/image";
import Link from "next/link";
import { proximosMutiroes, mutiroesRealizados, meta, type Mutirao } from "@/lib/mutiroes";
import { brl, CUSTO_CASTRACAO, waLink, WHATSAPP_MUTIRAO } from "@/lib/site";
import { featuredPets, petMeta, type Pet } from "@/lib/pets";
import site from "@/data/site.json";
import parceiros from "@/data/parceiros.json";
import balanco from "@/data/balanco.json";
import castracao from "@/data/castracao.json";

const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

function parse(d: string) {
  return new Date(`${d}T12:00:00-03:00`);
}
function dataLonga(d: string) {
  const s = parse(d).toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "America/Bahia" });
  return s.charAt(0).toUpperCase() + s.slice(1);
}
function dataCurta(d: string) {
  return parse(d).toLocaleDateString("pt-BR", { timeZone: "America/Bahia" });
}

const STATUS: Record<string, [string, string]> = {
  abertas: ["Inscrições abertas", "badge--ok"],
  esgotadas: ["Vagas esgotadas", "badge--warn"],
  em_breve: ["Inscrições em breve", "badge--muted"],
};

function MutiraoCard({ m }: { m: Mutirao }) {
  const d = parse(m.data);
  const [label, cls] = STATUS[m.situacao] ?? STATUS.em_breve;
  return (
    <article className="mutirao">
      <div className="mutirao__date">
        <span className="mutirao__day">{d.getDate()}</span>
        <span className="mutirao__month">
          {MESES[d.getMonth()]} {d.getFullYear()}
        </span>
      </div>
      <div>
        <span className={`badge ${cls}`}>{label}</span>
        <h3>Mutirão de castração</h3>
        <p className="muted small" style={{ margin: "0 0 8px" }}>
          {dataLonga(m.data)}
        </p>
        <ul className="mutirao__meta">
          {m.horario && (
            <li>
              <strong>Horário:</strong> {m.horario}
            </li>
          )}
          {m.local && (
            <li>
              <strong>Local:</strong> {m.local}
            </li>
          )}
          {m.vagas ? <li>{m.vagas} vagas</li> : null}
        </ul>
      </div>
      <div>
        {m.situacao === "esgotadas" ? (
          <a
            className="btn btn--ghost"
            href={waLink(`Olá! Quero entrar na lista de espera do mutirão de ${dataCurta(m.data)}.`, WHATSAPP_MUTIRAO)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Lista de espera
          </a>
        ) : (
          <Link className="btn btn--primary" href="/castracao#inscricao">
            Fazer pré-inscrição
          </Link>
        )}
      </div>
    </article>
  );
}

/** Próximo(s) mutirão(ões). Sem data cadastrada, mostra "Data em definição". */
export function MutiraoProximo({ limit = 1 }: { limit?: number }) {
  const futuros = proximosMutiroes().slice(0, limit);
  if (!futuros.length) {
    return (
      <article className="mutirao mutirao--empty">
        <div>
          <span className="badge badge--muted">Próximo mutirão</span>
          <h3 style={{ marginTop: 8 }}>Data em definição</h3>
          <p className="muted" style={{ margin: 0 }}>
            Faça a pré-inscrição e avisaremos você pelo WhatsApp assim que a data for confirmada.
          </p>
        </div>
        <div>
          <Link className="btn btn--primary" href="/castracao#inscricao">
            Quero ser avisado
          </Link>
        </div>
      </article>
    );
  }
  return (
    <div style={{ display: "grid", gap: 16 }}>
      {futuros.map((m) => (
        <MutiraoCard key={m.data} m={m} />
      ))}
    </div>
  );
}

export function MetaMutirao() {
  if (!meta.mostrar || !meta.valor_meta) return null;
  const pct = Math.min(100, Math.round((meta.valor_arrecadado / meta.valor_meta) * 100));
  return (
    <div>
      <p className="eyebrow" style={{ margin: 0 }}>
        {meta.titulo || "Próximo mutirão"}
      </p>
      <p style={{ fontSize: "1.35rem", fontWeight: 800, color: "var(--roxo-900)", margin: "4px 0 0" }}>
        Meta: {brl(meta.valor_meta)}
      </p>
      {meta.valor_arrecadado > 0 ? (
        <>
          <div className="progress" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
            <span style={{ width: `${pct}%` }} />
          </div>
          <p className="small muted" style={{ margin: 0 }}>
            {brl(meta.valor_arrecadado)} arrecadados ({pct}%)
          </p>
        </>
      ) : (
        <p className="small muted" style={{ margin: "6px 0 0" }}>
          {brl(CUSTO_CASTRACAO)} castram um gato no mutirão; cães, a partir de R$ 260.
        </p>
      )}
    </div>
  );
}

export function ResultadosMutiroes() {
  const r = mutiroesRealizados();
  if (!r.length) {
    return (
      <p className="empty">
        Os resultados de cada mutirão — data, local e número de animais castrados — serão publicados aqui após cada ação.
      </p>
    );
  }
  const total = r.reduce((s, m) => s + (m.total ?? 0), 0);
  return (
    <>
      <p>
        <strong>{total.toLocaleString("pt-BR")} castrações</strong> registradas em {r.length}{" "}
        {r.length === 1 ? "mutirão publicado" : "mutirões publicados"} no site.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Data</th>
              <th>Local</th>
              <th>Castrações</th>
              <th>Cães</th>
              <th>Gatos</th>
            </tr>
          </thead>
          <tbody>
            {r.map((m) => (
              <tr key={m.data}>
                <td>{dataCurta(m.data)}</td>
                <td>{m.local || "—"}</td>
                <td>
                  <strong>{m.total ?? "—"}</strong>
                </td>
                <td>{m.caes ?? "—"}</td>
                <td>{m.gatos ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function comPerfis(texto: string, perfis: string[]) {
  return texto.split(/\{(\d)\}/).map((parte, i) =>
    i % 2 === 1 ? (
      <a key={i} href={`https://www.instagram.com/${perfis[Number(parte)]}/`} target="_blank" rel="noopener noreferrer">
        @{perfis[Number(parte)]}
      </a>
    ) : (
      parte
    ),
  );
}

/** Balanço anual de castrações (src/data/balanco.json), como a ONG publicou. */
export function BalancoAno() {
  const max = Math.max(...balanco.frentes.map((f) => f.quantidade));
  return (
    <div className="balanco">
      <div className="balanco__total">
        <span className="balanco__num">{balanco.total.toLocaleString("pt-BR")}</span>
        <span className="balanco__label">{balanco.titulo}</span>
      </div>
      <div>
        <p className="balanco__intro">Através da ONG Anjos d&apos;Ajuda foram castrados:</p>
        <ul className="balanco__list">
          {balanco.frentes.map((f) => (
            <li key={f.texto}>
              <div className="balanco__row">
                <strong>{f.quantidade.toLocaleString("pt-BR")} animais</strong>
                <span>{comPerfis(f.texto, f.perfis)}</span>
              </div>
              <div className="progress" aria-hidden="true">
                <span style={{ width: `${Math.round((f.quantidade / max) * 100)}%` }} />
              </div>
            </li>
          ))}
        </ul>
        <p className="balanco__meta">{balanco.meta_proximo_ano}</p>
        <p className="small muted" style={{ margin: 0 }}>
          {balanco.gratidao}
        </p>
      </div>
    </div>
  );
}

/** Tabela de custos da castração (src/data/castracao.json → custos). */
export function CustosCastracao() {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Animal</th>
            <th>No mutirão</th>
            <th>Na clínica</th>
          </tr>
        </thead>
        <tbody>
          {castracao.custos.map((c) => (
            <tr key={c.animal}>
              <td>
                <strong>{c.animal}</strong>
              </td>
              <td>{c.mutirao}</td>
              <td>{c.clinica}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Stats() {
  const ind = site.indicadores;
  const atualizado = parse(ind.atualizado_em).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "America/Bahia" });
  return (
    <>
      <div className="stats">
        {ind.itens.map((i) => (
          <div className="stat" key={i.rotulo}>
            <span className="stat__value">{i.valor}</span>
            <span className="stat__label">{i.rotulo}</span>
            {i.nota && <span className="stat__note">{i.nota}</span>}
          </div>
        ))}
      </div>
      <p className="stats-source muted">
        Atualizado em {atualizado}. {ind.fonte}
      </p>
    </>
  );
}

export function Depoimentos() {
  return (
    <div className={`cols ${site.depoimentos.length % 2 === 0 ? "cols--2" : "cols--3"}`}>
      {site.depoimentos.map((q, i) => (
        <blockquote className="quote" key={i}>
          <p>“{q.texto}”</p>
          <footer>
            {q.autor}
            <span>{q.papel}</span>
          </footer>
        </blockquote>
      ))}
    </div>
  );
}

export function PetCard({ pet }: { pet: Pet }) {
  return (
    <Link className="pet" href={`/adote/${pet.id}`}>
      <div className="pet__img">
        {pet.photo ? (
          <Image src={pet.photo} alt={`Foto de ${pet.name}`} fill sizes="(max-width: 760px) 50vw, (max-width: 1060px) 33vw, 280px" style={{ objectFit: "cover" }} />
        ) : null}
        {pet.status === "fostered" && <span className="badge badge--warn">Em processo de adoção</span>}
      </div>
      <div className="pet__body">
        <h3 className="pet__name">{pet.name}</h3>
        <p className="pet__meta">{petMeta(pet)}</p>
        <span className="pet__cta">Conhecer {pet.name} →</span>
      </div>
    </Link>
  );
}

export function PetsDestaque({ limit = 4, exclude }: { limit?: number; exclude?: string }) {
  const list = featuredPets(limit, exclude);
  if (!list.length) return <p className="empty">No momento não há animais disponíveis para adoção.</p>;
  return (
    <div className="pet-grid">
      {list.map((p) => (
        <PetCard key={p.id} pet={p} />
      ))}
    </div>
  );
}

interface Parceiro {
  nome: string;
  logo?: string;
  link?: string;
  instagram?: string;
  foto?: string;
  autorizado: boolean;
}

export function Parceiros({ empty }: { empty: string }) {
  const l = (parceiros.apadrinhadores as Parceiro[]).filter((p) => p.autorizado === true);
  if (!l.length) return <p className="empty">{empty}</p>;
  return (
    <div className={l.some((p) => p.foto) ? "partners partners--photo" : "partners"}>
      {l.map((p) => {
        const text = (
          <span className="partner__text">
            <span className="partner__name">{p.nome}</span>
            {p.instagram && (
              <span className="partner__handle">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  {Icons.instagram}
                </svg>
                @{p.instagram}
              </span>
            )}
          </span>
        );
        const inner = p.foto ? (
          <>
            <span className="partner__photo">
              <Image src={p.foto} alt={`Foto de ${p.nome}`} fill sizes="(max-width: 480px) 50vw, 240px" />
            </span>
            {text}
          </>
        ) : p.logo ? (
          <Image src={p.logo} alt={p.nome} width={160} height={64} />
        ) : (
          text
        );
        return p.link ? (
          <a
            key={p.nome}
            className="partner"
            href={p.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={p.instagram ? `${p.nome} no Instagram (abre em nova aba)` : undefined}
          >
            {inner}
          </a>
        ) : (
          <div key={p.nome} className="partner">
            {inner}
          </div>
        );
      })}
    </div>
  );
}

export function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="checklist">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}

export function Faq({ items }: { items: { pergunta: string; resposta: string }[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((q) => ({ "@type": "Question", name: q.pergunta, acceptedAnswer: { "@type": "Answer", text: q.resposta } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="faq">
        {items.map((q) => (
          <details key={q.pergunta}>
            <summary>{q.pergunta}</summary>
            <div className="faq__a">{q.resposta}</div>
          </details>
        ))}
      </div>
    </>
  );
}

/** Ícones dos cartões (traço simples, como no protótipo). */
export const Icons = {
  heart: <path d="M12 21s-7-4.4-9.3-9A5 5 0 0 1 12 6a5 5 0 0 1 9.3 6c-2.3 4.6-9.3 9-9.3 9Z" />,
  building: <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6" />,
  paw: (
    <>
      <circle cx="5" cy="10" r="2" />
      <circle cx="9" cy="5" r="2" />
      <circle cx="15" cy="5" r="2" />
      <circle cx="19" cy="10" r="2" />
      <path d="M12 11c-3 0-6 4-6 7 0 2 2 3 3 2s2-1 3-1 2 0 3 1 3 0 3-2c0-3-3-7-6-7Z" />
    </>
  ),
  people: (
    <>
      <circle cx="9" cy="7" r="3" />
      <path d="M3 21v-1a6 6 0 0 1 12 0v1M16 3.5a3 3 0 0 1 0 7M21 21v-1a6 6 0 0 0-4-5.6" />
    </>
  ),
  star: <path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9Z" />,
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </>
  ),
};

export function CardIcon({ children }: { children: React.ReactNode }) {
  return (
    <span className="card__icon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        {children}
      </svg>
    </span>
  );
}
