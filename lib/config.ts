// Configuração da LP. Valores de contato vêm de variáveis de ambiente na Vercel.

/** WhatsApp comercial da ACENDER, só dígitos com DDI e DDD (ex.: 5571999999999). */
export const WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "557184501663").replace(/\D/g, "");

export const PRIVACY_URL = process.env.NEXT_PUBLIC_PRIVACY_URL || "";
export const TERMS_URL = process.env.NEXT_PUBLIC_TERMS_URL || "";
export const INSTAGRAM_URL = "https://www.instagram.com/cbenergia.acender/";
export const LINKEDIN_URL = "https://br.linkedin.com/company/cb-engenharia-de-energia";

/** Rodapé: preencher quando a ACENDER enviar os dados. Linhas vazias não aparecem. */
export const EMPRESA = {
  razaoSocial: process.env.NEXT_PUBLIC_RAZAO_SOCIAL || "CB SERVICOS DE ENGENHARIA DE ENERGIA LTDA - ME",
  cnpj: process.env.NEXT_PUBLIC_CNPJ || "44.360.906/0001-92",
  endereco: process.env.NEXT_PUBLIC_ENDERECO || "RUA JOAO EVANGELISTA SOBRINHO 35, Centro, Ipira - BA",
};

// Simulador. Fórmula sugerida no doc da agência, a validar com a ACENDER antes de publicar:
// economia = (conta − R$ 100) × 20%. Os R$ 100 representam a parte da conta que não é
// compensada (custo de disponibilidade e iluminação pública).
export const SIM = {
  minimoConta: 300,
  parcelaNaoCompensada: 100,
  percentualEconomia: 0.2,
  sliderMin: 100,
  sliderMax: 6000,
  sliderStep: 50,
  sugerido: 800,
} as const;

export function economiaEstimada(conta: number): number {
  const base = Math.max(0, conta - SIM.parcelaNaoCompensada);
  return Math.round(base * SIM.percentualEconomia);
}

export const brl = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

export function whatsappLink(text: string): string {
  const q = `text=${encodeURIComponent(text)}`;
  return WHATSAPP_NUMBER ? `https://wa.me/${WHATSAPP_NUMBER}?${q}` : `https://wa.me/?${q}`;
}

export const WA_GERAL = "Olá! Vim pelo site da ACENDER e quero saber quanto minha empresa pode economizar na conta de energia.";
