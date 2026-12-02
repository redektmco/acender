// Perguntas, opções e regras de qualificação do simulador (Dobra 6 do doc da agência).

export const SEGMENTOS = [
  { value: "acougue", label: "Açougue" },
  { value: "mercado", label: "Mercado ou mercadinho" },
  { value: "padaria", label: "Padaria" },
  { value: "restaurante", label: "Restaurante ou lanchonete" },
  { value: "industria", label: "Pequena indústria ou fábrica" },
  { value: "outro", label: "Outro comércio" },
  { value: "residencia", label: "Residência" },
] as const;

export const TIPOS_CONTA = [
  { value: "baixa", label: "Sim" },
  { value: "alta", label: "Não, é alta tensão (Grupo A)" },
  { value: "nao-sei", label: "Não sei" },
] as const;

export type Segmento = (typeof SEGMENTOS)[number]["value"];
export type TipoConta = (typeof TIPOS_CONTA)[number]["value"];

export type Status = "qualificado" | "conta-baixa" | "grupo-a" | "residencial";

export const STATUS_LABEL: Record<Status, string> = {
  qualificado: "Lead qualificado",
  "conta-baixa": "Desqualificado: conta abaixo de R$ 300",
  "grupo-a": "Desqualificado: alta tensão (Grupo A)",
  residencial: "Residencial",
};

export function classificar(conta: number, segmento: Segmento, tipo: TipoConta | ""): Status {
  if (segmento === "residencia") return "residencial";
  if (tipo === "alta") return "grupo-a";
  if (conta < 300) return "conta-baixa";
  return "qualificado";
}

export const labelOf = (list: readonly { value: string; label: string }[], v: string) =>
  list.find((o) => o.value === v)?.label ?? v;

export const MAX_FILE_BYTES = 4 * 1024 * 1024;
export const ACCEPTED_FILES = "image/jpeg,image/png,image/webp,image/heic,image/heif,application/pdf";
