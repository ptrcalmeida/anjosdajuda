"use client";

import { WhatsAppForm } from "@/components/ui/WhatsAppForm";

export function ApadrinhamentoForm() {
  return (
    <WhatsAppForm
      id="apadrinhamento-pet"
      intro="Olá! Tenho interesse no Apadrinhamento PET da Anjos d'Ajuda."
      submitLabel="Enviar interesse pelo WhatsApp"
      fields={[
        { name: "empresa", label: "Empresa", required: true, autoComplete: "organization" },
        {
          name: "ramo",
          label: "Tipo de negócio",
          type: "select",
          options: ["Hotel ou pousada", "Restaurante ou bar", "Comércio", "Marca ou indústria", "Pet shop ou clínica", "Outro"],
        },
        { name: "nome", label: "Seu nome", required: true, autoComplete: "name" },
        { name: "castracoes", label: "Castrações por mês (estimativa)", type: "select", options: ["1", "2 a 3", "4 a 5", "Mais de 5", "Ainda não sei"] },
        { name: "mensagem", label: "Mensagem", type: "textarea" },
      ]}
    />
  );
}
