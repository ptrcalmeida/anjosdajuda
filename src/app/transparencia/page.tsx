import type { Metadata } from "next";
import { BalancoAno, Parceiros, ResultadosMutiroes } from "@/components/blocks";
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
  const recursos = transparencia.recursos as Recurso[];
  const documentos = transparencia.documentos as Documento[];

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Transparência</span>
          <h1>Para onde vai cada doação.</h1>
          <p className="lead">
            A Anjos d&apos;Ajuda é uma associação sem fins lucrativos (CNPJ 20.699.396/0001-14), sem salários e sem
            apoio público. Aqui publicamos como os recursos são usados e os resultados dos mutirões.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="t-mut">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Castrações</span>
            <h2 id="t-mut">Castrações em 2026</h2>
          </div>
          <BalancoAno />
          <h3 style={{ marginTop: 48 }}>Mutirões realizados</h3>
          <ResultadosMutiroes />
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="t-dist">
        <div className="wrap split split--top">
          <div>
            <span className="eyebrow">Destinação</span>
            <h2 id="t-dist">Como usamos as doações</h2>
            <p className="muted">Sem sede própria e sem salários administrativos: o dinheiro vai para o trabalho em campo.</p>
          </div>
          <div>
            {transparencia.distribuicao.map((d) => (
              <div className="bar-row" key={d.area}>
                <strong>{d.percentual}%</strong>
                <div>
                  <b>{d.area}</b>
                  <div className="progress">
                    <span style={{ width: `${d.percentual}%` }} />
                  </div>
                  <span className="small muted">{d.descricao}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="t-rec">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Recursos</span>
            <h2 id="t-rec">Recursos recebidos e aplicados</h2>
          </div>
          {recursos.length ? (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Período</th>
                    <th>Recebido</th>
                    <th>Castração</th>
                    <th>Alimentação</th>
                    <th>Casos extremos</th>
                  </tr>
                </thead>
                <tbody>
                  {recursos.map((r) => (
                    <tr key={r.periodo}>
                      <td>{r.periodo}</td>
                      <td>
                        <strong>{brl(r.recebido)}</strong>
                      </td>
                      <td>{r.castracao != null ? brl(r.castracao) : "—"}</td>
                      <td>{r.alimentacao != null ? brl(r.alimentacao) : "—"}</td>
                      <td>{r.resgate != null ? brl(r.resgate) : "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="empty">
              Os valores recebidos e sua destinação serão publicados aqui a cada período de prestação de contas.
            </p>
          )}
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="t-doc">
        <div className="wrap split split--top">
          <div>
            <span className="eyebrow">Documentos</span>
            <h2 id="t-doc">Prestações de contas</h2>
            {documentos.length ? (
              <ul className="checklist">
                {documentos.map((d) => (
                  <li key={d.arquivo}>
                    <a href={d.arquivo} target="_blank" rel="noopener noreferrer">
                      {d.titulo} (PDF)
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="empty">Os relatórios e prestações de contas em PDF ficarão disponíveis aqui.</p>
            )}
          </div>
          <div>
            <span className="eyebrow">Parceiros</span>
            <h2>Empresas apadrinhadoras</h2>
            <Parceiros empty="Nenhuma empresa apadrinhadora publicada ainda." />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="muted">
            ONG Anjos d&apos;Ajuda · Associação sem fins lucrativos · CNPJ 20.699.396/0001-14 · Afiliada à Rede FEBRACA.
            Dúvidas sobre as contas? Escreva para <a href="mailto:anjosdajuda@gmail.com">anjosdajuda@gmail.com</a>.
          </p>
        </div>
      </section>
    </>
  );
}
