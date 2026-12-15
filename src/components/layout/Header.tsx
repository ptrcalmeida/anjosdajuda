"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { UrgencyBar } from "./UrgencyBar";

const NAV_LINKS = [
  { href: "/castracao", label: "Castração" },
  { href: "/adote", label: "Adote" },
  { href: "/apadrinhamento", label: "Apadrinhamento PET" },
  { href: "/voluntarie", label: "Como ajudar" },
  { href: "/sobre", label: "Quem somos" },
  { href: "/contato", label: "Contato" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#E9D5FF]">
      <UrgencyBar />
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label="ONG Anjos d'Ajuda — página inicial">
          <Image
            src="/logo-anjos-dajuda.png"
            alt=""
            width={44}
            height={44}
            className="rounded-full"
            priority
          />
          <span className="leading-tight">
            <span className="block text-sm font-black text-[#1A103C] tracking-tight whitespace-nowrap">Anjos d&apos;Ajuda</span>
            <span className="block text-[11px] text-[#7C6B8E] whitespace-nowrap">Arraial d&apos;Ajuda · BA</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-5" aria-label="Principal">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`text-sm font-medium whitespace-nowrap transition-colors hover:text-[#7E22CE] ${
                isActive(link.href) ? "text-[#7E22CE]" : "text-[#7C6B8E]"
              } ${link.href === "/castracao" ? "font-bold text-[#1A103C]" : ""}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            href="/doe"
            className="inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm bg-[#FF6B4A] text-white font-semibold hover:bg-[#E55530] transition-colors"
          >
            Doe agora
          </Link>
        </div>

        <button
          className="lg:hidden p-2 text-[#2D1A4A]"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav className="lg:hidden border-t border-[#E9D5FF] bg-white px-4 py-4 flex flex-col gap-4" aria-label="Principal">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className="text-base font-medium text-[#2D1A4A] hover:text-[#7E22CE]"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/doe"
            className="inline-flex items-center justify-center rounded-lg px-6 py-3 bg-[#FF6B4A] text-white font-semibold text-base hover:bg-[#E55530] transition-colors"
            onClick={() => setMobileOpen(false)}
          >
            Doe agora
          </Link>
        </nav>
      )}
    </header>
  );
}
