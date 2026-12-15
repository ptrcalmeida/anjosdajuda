import Link from "next/link";
import Image from "next/image";
import { CookiePreferencesButton } from "@/components/layout/CookieConsent";
import { waLink } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__grid">
        <div className="site-footer__brand">
          <span className="brand__logo brand__logo--lg">
            <Image src="/logo-anjos-dajuda.png" alt="Logomarca da ONG Anjos d'Ajuda" width={96} height={96} />
          </span>
          <p>
            <strong>Castração é um ato de amor.</strong>
            <br />
            Proteção animal em Arraial d&apos;Ajuda, Porto Seguro (BA), desde 2013.
          </p>
          <p className="site-footer__seal">
            <Image src="/story/febraca-selo.png" alt="" width={40} height={40} /> Organização afiliada à Rede FEBRACA
          </p>
        </div>
        <div>
          <h2 className="site-footer__title">Participe</h2>
          <ul>
            <li><Link href="/castracao">Mutirões de castração</Link></li>
            <li><Link href="/adote">Adotar um animal</Link></li>
            <li><Link href="/apadrinhamento">Apadrinhamento PET</Link></li>
            <li><Link href="/como-ajudar">Voluntariado</Link></li>
            <li><Link href="/doe">Doar</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="site-footer__title">Institucional</h2>
          <ul>
            <li><Link href="/quem-somos">Quem somos</Link></li>
            <li><Link href="/quem-somos#missao">Missão, visão e valores</Link></li>
            <li><Link href="/transparencia">Transparência</Link></li>
            <li><Link href="/parceria">Parceria de ração</Link></li>
            <li><Link href="/privacidade">Privacidade</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="site-footer__title">Contato</h2>
          <ul>
            <li>
              <a href={waLink("Olá! Vim pelo site da Anjos d'Ajuda.")} target="_blank" rel="noopener noreferrer">
                WhatsApp (73) 99921-4880
              </a>
            </li>
            <li><a href="mailto:anjosdajuda@gmail.com">anjosdajuda@gmail.com</a></li>
            <li>
              <a href="https://www.instagram.com/anjosdajuda_arraial/" target="_blank" rel="noopener noreferrer">
                Instagram @anjosdajuda_arraial
              </a>
            </li>
            <li>
              <a href="https://www.facebook.com/anjosdajudaba/" target="_blank" rel="noopener noreferrer">Facebook</a> ·{" "}
              <a href="https://www.youtube.com/@anjosdajuda7134" target="_blank" rel="noopener noreferrer">YouTube</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap site-footer__base">
        <p>ONG Anjos d&apos;Ajuda · CNPJ 20.699.396/0001-14 · Associação sem fins lucrativos · Arraial d&apos;Ajuda, Porto Seguro — BA</p>
        <p>
          <CookiePreferencesButton className="link-btn" />
        </p>
      </div>
    </footer>
  );
}
