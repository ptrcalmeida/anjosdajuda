"use client";

// Formulários do site. Nenhum guarda dados: todos abrem o WhatsApp da ONG com a
// mensagem pronta (o número de quem envia já chega junto, por isso não é pedido).
import { WhatsAppForm } from "@/components/ui/WhatsAppForm";
import { WHATSAPP_MUTIRAO } from "@/lib/site";

export function PreInscricaoForm() {
  return (
    <WhatsAppForm
      id="pre-inscricao-mutirao"
      numero={WHATSAPP_MUTIRAO}
      intro="Olá! Quero fazer a pré-inscrição no mutirão de castração da Anjos d'Ajuda."
      submitLabel="Enviar pré-inscrição"
      consentText="Autorizo a ONG Anjos d'Ajuda a usar estes dados apenas para organizar o mutirão e falar comigo."
      fields={[
        [
          { name: "nome", label: "Seu nome", required: true, autoComplete: "name" },
          { name: "bairro", label: "Bairro ou localidade", required: true },
        ],
        { name: "situacao", label: "Situação do animal", type: "select", options: ["Animal da família", "Animal de rua / comunitário"], required: true },
        [
          { name: "caes", label: "Quantos cães?", type: "number", defaultValue: "0" },
          { name: "gatos", label: "Quantos gatos?", type: "number", defaultValue: "0" },
        ],
        {
          name: "observacoes",
          label: "Algo que a equipe precisa saber?",
          type: "textarea",
          maxLength: 800,
          placeholder: "Ex.: fêmea com filhotes, animal arisco, melhor horário para contato",
        },
      ]}
    />
  );
}

export function ApadrinhamentoForm() {
  return (
    <WhatsAppForm
      id="apadrinhamento-pet"
      intro="Olá! Tenho interesse em ser parceiro da Anjos d'Ajuda."
      submitLabel="Enviar interesse"
      consentText="Autorizo o uso destes dados para a ONG entrar em contato sobre a parceria."
      fields={[
        [
          { name: "empresa", label: "Empresa", required: true, autoComplete: "organization" },
          {
            name: "ramo",
            label: "Tipo de negócio",
            type: "select",
            options: ["Hotel ou pousada", "Restaurante ou bar", "Comércio", "Marca ou indústria", "Pet shop ou clínica", "Outro"],
          },
        ],
        { name: "nome", label: "Seu nome", required: true, autoComplete: "name" },
        {
          name: "interesse",
          label: "Interesse",
          type: "select",
          required: true,
          options: ["Apadrinhamento PET (contribuição mensal para castrações)", "Doação de ração", "Outra parceria"],
        },
        { name: "mensagem", label: "Mensagem", type: "textarea" },
      ]}
    />
  );
}

export function VoluntariadoForm() {
  return (
    <WhatsAppForm
      id="voluntariado"
      intro="Olá! Quero ser voluntário(a) na Anjos d'Ajuda."
      submitLabel="Enviar"
      consentText="Autorizo o uso destes dados para a ONG falar comigo sobre voluntariado."
      fields={[
        { name: "nome", label: "Nome", required: true, autoComplete: "name" },
        { name: "cidade", label: "Onde você mora?", required: true, maxLength: 80, placeholder: "Ex.: Arraial d'Ajuda, Porto Seguro, outra cidade" },
        {
          name: "ajuda",
          label: "Como quer ajudar?",
          type: "checkboxes",
          options: ["Mutirões de castração", "Lar temporário", "Transporte", "Educação nas escolas", "Comunicação e redes sociais", "À distância"],
        },
        { name: "mensagem", label: "Algo mais?", type: "textarea", maxLength: 800, placeholder: "Disponibilidade, experiência, ideias" },
      ]}
    />
  );
}

export function ContatoForm() {
  return (
    <WhatsAppForm
      id="contato"
      intro="Olá! Vim pelo site da Anjos d'Ajuda."
      submitLabel="Enviar mensagem"
      consentText="Autorizo o uso destes dados para responderem minha mensagem."
      fields={[
        [
          { name: "nome", label: "Nome", required: true, autoComplete: "name" },
          {
            name: "assunto",
            label: "Assunto",
            type: "select",
            defaultValue: "Dúvida geral",
            options: ["Dúvida geral", "Castração", "Adoção", "Doação", "Voluntariado", "Imprensa", "Outro"],
          },
        ],
        { name: "mensagem", label: "Mensagem", type: "textarea", required: true, maxLength: 1500 },
      ]}
    />
  );
}
