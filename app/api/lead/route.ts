import { NextResponse } from "next/server";
import { CIDADES_BA } from "@/lib/cidades-ba";
import { economiaEstimada } from "@/lib/config";
import {
  MAX_FILE_BYTES,
  SEGMENTOS,
  STATUS_LABEL,
  TIPOS_CONTA,
  classificar,
  labelOf,
  type Segmento,
  type TipoConta,
} from "@/lib/simulador";

export const runtime = "nodejs";

// Envia o lead (formulário, simulação e campanha) para o webhook do n8n.
// Configure LEAD_WEBHOOK_URL na Vercel. Opcional: LEAD_WEBHOOK_TOKEN (vai no header Authorization).

const str = (v: unknown, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const CIDADES = new Set(CIDADES_BA);

export async function POST(req: Request) {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ ok: false, error: "Corpo inválido" }, { status: 400 });
  }

  let raw: Record<string, unknown>;
  try {
    raw = JSON.parse(String(form.get("dados") ?? "{}"));
  } catch {
    return NextResponse.json({ ok: false, error: "Dados inválidos" }, { status: 400 });
  }

  const leadId = crypto.randomUUID();
  if (str(raw.website)) return NextResponse.json({ ok: true, leadId });

  const conta = Math.round(Number(raw.conta));
  const segmento = str(raw.segmento, 40) as Segmento;
  const tipo = str(raw.tipoConta, 20) as TipoConta | "";
  const cidade = str(raw.cidade, 120);
  const nome = str(raw.nome, 120);
  const empresa = str(raw.empresa, 160);
  const phone = str(raw.whatsapp, 30).replace(/\D/g, "");
  const email = str(raw.email, 200).toLowerCase();

  const missing: string[] = [];
  if (!Number.isFinite(conta) || conta < 1 || conta > 1_000_000) missing.push("conta");
  if (!SEGMENTOS.some((o) => o.value === segmento)) missing.push("segmento");
  if (!CIDADES.has(cidade)) missing.push("cidade");
  if (segmento !== "residencia" && !TIPOS_CONTA.some((o) => o.value === tipo)) missing.push("tipoConta");
  if (nome.length < 2) missing.push("nome");
  if (phone.length < 10 || phone.length > 11) missing.push("whatsapp");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) missing.push("email");
  if (raw.consentimento !== true) missing.push("consentimento");

  const status = classificar(conta, segmento, tipo);
  if (status === "qualificado" && empresa.length < 2) missing.push("empresa");
  if (missing.length) {
    return NextResponse.json({ ok: false, error: "Campos inválidos", campos: missing }, { status: 422 });
  }

  const file = form.get("conta_arquivo");
  let anexo: { nome: string; tipo: string; tamanho: number; base64: string } | null = null;
  if (file instanceof File && file.size > 0) {
    if (file.size > MAX_FILE_BYTES) {
      return NextResponse.json({ ok: false, error: "Arquivo acima de 4 MB" }, { status: 413 });
    }
    anexo = {
      nome: file.name.slice(0, 200),
      tipo: file.type || "application/octet-stream",
      tamanho: file.size,
      base64: Buffer.from(await file.arrayBuffer()).toString("base64"),
    };
  }

  const origem = (raw.origem && typeof raw.origem === "object" ? raw.origem : {}) as Record<string, unknown>;
  const o = (k: string) => str(origem[k], 500) || null;
  const economia = economiaEstimada(conta);

  const payload = {
    lead_id: leadId,
    enviado_em: new Date().toISOString(),
    fonte: "lp-acender",
    status: { slug: status, nome: STATUS_LABEL[status] },
    residencial: status === "residencial",
    simulacao: {
      conta_mensal: conta,
      segmento: { slug: segmento, nome: labelOf(SEGMENTOS, segmento) },
      cidade,
      uf: "BA",
      tipo_conta: tipo ? { slug: tipo, nome: labelOf(TIPOS_CONTA, tipo) } : null,
      economia_estimada_mes: status === "qualificado" ? economia : null,
      economia_estimada_ano: status === "qualificado" ? economia * 12 : null,
    },
    contato: {
      nome,
      empresa: empresa || null,
      whatsapp: phone,
      whatsapp_e164: `+55${phone}`,
      email,
    },
    consentimento_contato: true,
    campanha: {
      utm_source: o("utm_source"),
      utm_medium: o("utm_medium"),
      utm_campaign: o("utm_campaign"),
      utm_term: o("utm_term"),
      utm_content: o("utm_content"),
      utm_id: o("utm_id"),
      gclid: o("gclid"),
      gbraid: o("gbraid"),
      wbraid: o("wbraid"),
      fbclid: o("fbclid"),
      msclkid: o("msclkid"),
      landing_url: o("landing_url"),
      referrer: o("referrer"),
      primeira_visita: o("first_seen_at"),
    },
    anexo,
    user_agent: req.headers.get("user-agent")?.slice(0, 300) ?? null,
  };

  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) {
    console.warn(
      "[lead] LEAD_WEBHOOK_URL não configurada. Lead:",
      JSON.stringify({ ...payload, anexo: anexo && { ...anexo, base64: `(${anexo.tamanho} bytes)` } }),
    );
    return NextResponse.json({ ok: true, leadId, status, encaminhado: false });
  }

  try {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (process.env.LEAD_WEBHOOK_TOKEN) headers.Authorization = `Bearer ${process.env.LEAD_WEBHOOK_TOKEN}`;
    const res = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) {
      console.error("[lead] Webhook respondeu", res.status, await res.text().catch(() => ""));
      return NextResponse.json({ ok: false, error: "Destino indisponível" }, { status: 502 });
    }
  } catch (err) {
    console.error("[lead] Falha ao chamar o webhook", err);
    return NextResponse.json({ ok: false, error: "Destino indisponível" }, { status: 502 });
  }

  return NextResponse.json({ ok: true, leadId, status, encaminhado: true });
}
