import type { Metadata } from "next";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { CookiePreferencesButton } from "@/components/layout/CookieConsent";

export const metadata: Metadata = {
  title: "Política de privacidade — ONG Anjos d'Ajuda",
  description: "Como a ONG Anjos d'Ajuda trata dados pessoais e cookies neste site, de acordo com a LGPD.",
  alternates: { canonical: "/privacidade" },
};

export default function PrivacidadePage() {
  const h2 = "text-xl font-black text-[#1A103C] mt-10 mb-3";
  const p = "text-[#7C6B8E] leading-relaxed mb-3";
  return (
    <SectionWrapper innerClassName="max-w-3xl">
      <p className="text-xs font-semibold uppercase tracking-widest text-[#7E22CE] mb-3">LGPD</p>
      <h1 className="text-4xl font-black text-[#1A103C] mb-6">Política de privacidade</h1>
      <p className={p}>
        Esta política explica como a Associação Anjos d&apos;Ajuda (CNPJ 20.699.396/0001-14), com sede
        em Arraial d&apos;Ajuda, Porto Seguro (BA), trata dados pessoais neste site, conforme a Lei
        Geral de Proteção de Dados (Lei 13.709/2018).
      </p>

      <h2 className={h2}>Formulários e WhatsApp</h2>
      <p className={p}>
        Os formulários do site (pré-inscrição em mutirão e Apadrinhamento PET) não guardam dados no
        site. Ao enviar, o WhatsApp abre com a mensagem pronta e você decide se a envia para a ONG.
        Pedimos só o necessário para responder: nome, bairro ou cidade, informações do animal ou da
        empresa. Nunca pedimos CPF, endereço completo ou dados bancários por formulário.
      </p>
      <p className={p}>
        As conversas são usadas apenas para tratar do seu pedido e ficam restritas à equipe que cuida
        do atendimento. Elas não são compartilhadas com terceiros nem usadas para propaganda.
      </p>

      <h2 className={h2}>Doações</h2>
      <p className={p}>
        Doações por cartão são processadas pela Stripe, em ambiente próprio e seguro. A ONG não recebe
        nem armazena o número do seu cartão. Doações por PIX ou transferência mostram ao favorecido os
        dados que o seu banco envia, como em qualquer transferência.
      </p>

      <h2 className={h2}>Cookies</h2>
      <p className={p}>
        O site usa cookies do Google Analytics (estatísticas de visitas) e do Google Ads (medição de
        campanhas) somente se você aceitar no aviso de cookies. Se recusar, nenhum desses cookies é
        ativado e o site funciona normalmente. Você pode mudar sua escolha a qualquer momento:
      </p>
      <CookiePreferencesButton className="rounded-lg px-5 py-2.5 text-sm font-bold border-2 border-[#E9D5FF] text-[#7E22CE] hover:border-[#7E22CE] transition-colors" />

      <h2 className={h2}>Fotos</h2>
      <p className={p}>
        Fotos de pessoas só são publicadas com autorização. Se você aparece em alguma foto e quer que
        ela seja retirada, fale com a gente.
      </p>

      <h2 className={h2}>Seus direitos</h2>
      <p className={p}>
        Você pode pedir a qualquer momento para saber quais dados seus a ONG tem, corrigi-los ou
        apagá-los. Escreva para{" "}
        <a href="mailto:anjosdajuda@gmail.com" className="text-[#7E22CE] underline">
          anjosdajuda@gmail.com
        </a>{" "}
        ou chame no WhatsApp (73) 99921-4880.
      </p>

      <p className="text-sm text-[#7C6B8E] mt-10">Última atualização: dezembro de 2026.</p>
    </SectionWrapper>
  );
}
