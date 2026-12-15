"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { UrgencyBar } from "./UrgencyBar";

const NAV_LINKS = [
  { href: "/castracao", label: "Castração" },
  { href: "/adote", label: "Adote" },
  { href: "/apadrinhamento", label: "Apadrinhamento PET" },
  { href: "/como-ajudar", label: "Como ajudar" },
  { href: "/quem-somos", label: "Quem somos" },
  { href: "/contato", label: "Contato" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <UrgencyBar />
      <header className="site-header">
        <div className="wrap site-header__inner">
          <Link className="brand" href="/" aria-label="ONG Anjos d'Ajuda — página inicial">
            <span className="brand__logo">
              <Image src="/logo-anjos-dajuda.png" alt="" width={56} height={56} priority />
            </span>
            <span className="brand__name">
              Anjos d&apos;Ajuda<small>Arraial d&apos;Ajuda · BA</small>
            </span>
          </Link>
          <button
            className="nav-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
          >
            <span className="nav-toggle__bar" />
            <span className="sr-only">{open ? "Fechar menu" : "Abrir menu"}</span>
          </button>
          <nav className={`nav${open ? " is-open" : ""}`} id="menu" aria-label="Menu principal">
            <ul>
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link className="btn btn--primary nav__cta" href="/doe" onClick={() => setOpen(false)}>
              Doe
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}
