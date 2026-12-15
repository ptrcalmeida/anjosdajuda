import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap center" style={{ maxWidth: 640 }}>
        <span className="eyebrow">Erro 404</span>
        <h1>Esta página não existe mais.</h1>
        <p className="lead" style={{ margin: "0 auto 28px" }}>
          O site da Anjos d&apos;Ajuda foi renovado e alguns endereços mudaram.
        </p>
        <div className="btn-row" style={{ justifyContent: "center" }}>
          <Link className="btn btn--primary" href="/">
            Página inicial
          </Link>
          <Link className="btn btn--ghost" href="/castracao">
            Mutirões
          </Link>
          <Link className="btn btn--ghost" href="/adote">
            Adoção
          </Link>
        </div>
      </div>
    </section>
  );
}
