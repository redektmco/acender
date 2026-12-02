"use client";

// Origem da campanha: guardada na primeira página vista da sessão,
// para não se perder se o visitante navegar por âncoras ou recarregar.

const KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "utm_id",
  "gclid",
  "gbraid",
  "wbraid",
  "fbclid",
  "msclkid",
] as const;

const STORAGE_KEY = "acender:origem";

export type Attribution = Partial<Record<(typeof KEYS)[number], string>> & {
  landing_url?: string;
  referrer?: string;
  first_seen_at?: string;
};

export function captureAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  let stored: Attribution = {};
  try {
    stored = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    stored = {};
  }
  const params = new URLSearchParams(window.location.search);
  const fresh: Attribution = {};
  for (const key of KEYS) {
    const v = params.get(key);
    if (v) fresh[key] = v.slice(0, 200);
  }
  // Só uma campanha diferente da guardada substitui a origem (recarregar a mesma URL não conta).
  const hasCampaign =
    Object.keys(fresh).length > 0 && KEYS.some((k) => (fresh[k] ?? undefined) !== (stored[k] ?? undefined));
  const result: Attribution =
    hasCampaign || !stored.landing_url
      ? {
          ...fresh,
          landing_url: window.location.href.slice(0, 500),
          referrer: document.referrer.slice(0, 500) || undefined,
          first_seen_at: new Date().toISOString(),
        }
      : stored;
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(result));
  } catch {
    /* navegação privada: segue sem persistir */
  }
  return result;
}

type Win = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  fbq?: (...args: unknown[]) => void;
};

export type TrackEvent =
  | "simulacao_iniciada"
  | "simulacao_concluida"
  | "lead_qualificado"
  | "lead_desqualificado"
  | "clique_whatsapp";

/** Envia o evento ao dataLayer (GTM) e, se existirem, ao gtag e ao pixel da Meta. */
export function track(event: TrackEvent, detail: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const w = window as Win;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...detail });
  w.gtag?.("event", event, detail);
  if (event === "lead_qualificado") {
    w.dataLayer.push({ event: "generate_lead", ...detail });
    w.gtag?.("event", "generate_lead", detail);
    w.fbq?.("track", "Lead", { content_category: "qualificado" });
  } else if (event === "lead_desqualificado") {
    w.fbq?.("trackCustom", "LeadDesqualificado", detail);
  } else if (event === "clique_whatsapp") {
    w.fbq?.("track", "Contact");
  }
}
