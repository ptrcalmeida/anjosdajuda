export const SITE_URL = "https://anjosdajuda.org";
export const WHATSAPP = "5573999214880";
export const EMAIL = "anjosdajuda@gmail.com";

export function waLink(text: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
}

export function brl(value: number) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
}

/** Custo de referência de uma castração para a ONG. */
export const CUSTO_CASTRACAO = 190;
