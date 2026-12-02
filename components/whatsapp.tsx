"use client";

import { useEffect, useState } from "react";
import { WA_GERAL, whatsappLink } from "@/lib/config";
import { captureAttribution, track } from "@/lib/tracking";
import { IconWhatsApp } from "./icons";

/** Guarda a origem da campanha e registra todo clique em link do WhatsApp (clique_whatsapp). */
export function Rastreio() {
  useEffect(() => {
    captureAttribution();
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a[href^="https://wa.me"]') as HTMLAnchorElement | null;
      if (a) track("clique_whatsapp", { local: a.dataset.local || "pagina" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}

/** Botão flutuante de WhatsApp: só no celular, em todas as dobras. */
export function WhatsAppFlutuante() {
  // Aparece depois do hero (que já tem os próprios links de WhatsApp) e some sobre o simulador,
  // para não cobrir os campos do formulário.
  const [visivel, setVisivel] = useState(false);
  useEffect(() => {
    const hero = document.querySelector(".hero");
    const sim = document.querySelector("#simulador .simulador__painel");
    const estado = { hero: true, sim: false };
    const atualizar = () => setVisivel(!estado.hero && !estado.sim);
    const ioHero = new IntersectionObserver(([e]) => {
      estado.hero = e.isIntersecting;
      atualizar();
    }, { rootMargin: "-55% 0px 0px 0px" });
    const ioSim = new IntersectionObserver(([e]) => {
      estado.sim = e.isIntersecting;
      atualizar();
    });
    if (hero) ioHero.observe(hero);
    else estado.hero = false;
    if (sim) ioSim.observe(sim);
    atualizar();
    return () => {
      ioHero.disconnect();
      ioSim.disconnect();
    };
  }, []);
  return (
    <a
      className={`wa-flutuante${visivel ? " is-visivel" : ""}`}
      href={whatsappLink(WA_GERAL)}
      target="_blank"
      rel="noopener noreferrer"
      data-local="flutuante"
    >
      <IconWhatsApp />
      <span>Tire suas dúvidas no WhatsApp</span>
    </a>
  );
}
