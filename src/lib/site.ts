export const SITE_URL = "https://anjosdajuda.org";
export const WHATSAPP = "5573999214880";
/** WhatsApp da pré-inscrição e da lista de espera dos mutirões de castração. */
export const WHATSAPP_MUTIRAO = "5573982248902";
export const EMAIL = "anjosdajuda@gmail.com";

export function waLink(text: string, numero: string = WHATSAPP) {
  return `https://wa.me/${numero}?text=${encodeURIComponent(text)}`;
}

export function brl(value: number) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
}

/** Custo de uma castração de gato/gata no mutirão (cães: a partir de R$ 260; ver castracao.json → custos). */
export const CUSTO_CASTRACAO = 190;
