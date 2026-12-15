"use client";

import { WhatsAppForm } from "@/components/ui/WhatsAppForm";

export function PreInscricaoForm() {
  return (
    <WhatsAppForm
      id="pre-inscricao-mutirao"
      intro="Olá! Quero fazer a pré-inscrição no mutirão de castração da Anjos d'Ajuda."
      submitLabel="Enviar pré-inscrição pelo WhatsApp"
      fields={[
        { name: "nome", label: "Seu nome", required: true, autoComplete: "name" },
        { name: "bairro", label: "Bairro / cidade", required: true },
        { name: "especie", label: "Espécie", type: "select", options: ["Cão", "Gato"], required: true },
        { name: "sexo", label: "Sexo do animal", type: "select", options: ["Fêmea", "Macho", "Não sei"], required: true },
        { name: "quantidade", label: "Quantos animais", type: "select", options: ["1", "2", "3", "4 ou mais"], required: true },
        { name: "observacoes", label: "Observações (idade, saúde, animal de rua…)", type: "textarea" },
      ]}
    />
  );
}
