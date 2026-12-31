"use client";

import { useEffect } from "react";

/** Conversão "Contatto" do Google Ads (snippet gerado no painel, 31/12/2026). */
const CONTATTO_SEND_TO = "AW-18632642057/DA8ACMrP-M8dEImc3rRF";

/** Links que abrem o WhatsApp: wa.me / api.whatsapp.com e o atalho "#agendar" (vira WhatsApp em Experience.tsx). */
const WHATSAPP_LINK = 'a[href*="wa.me/"], a[href*="whatsapp.com/"], a[href="#agendar"]';

/** Ignora um segundo disparo do mesmo gesto (duplo clique, click + auxclick). */
const DEDUPE_MS = 1000;

/**
 * Dispara a conversão "Contatto" uma única vez por clique em qualquer botão/link de WhatsApp do site.
 * Um só listener no documento (fase de captura), então nenhum componente precisa chamar nada
 * e o evento não é contado duas vezes. Todos os links de WhatsApp abrem em outra aba, então não
 * é preciso segurar a navegação com event_callback como no snippet original.
 */
export function WhatsappConversion() {
  useEffect(() => {
    let last = 0;
    const onClick = (event: MouseEvent) => {
      // Clique esquerdo ou do meio (abrir em nova aba também leva ao WhatsApp).
      if (event.button !== 0 && event.button !== 1) return;
      const link = (event.target as Element | null)?.closest?.(WHATSAPP_LINK);
      if (!link) return;
      const now = Date.now();
      if (now - last < DEDUPE_MS) return;
      last = now;
      window.gtag?.("event", "conversion", { send_to: CONTATTO_SEND_TO });
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onClick, true);
    };
  }, []);

  return null;
}
