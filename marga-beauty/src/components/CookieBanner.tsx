"use client";

import { useEffect, useState } from "react";
import { CONSENT_KEY } from "@/config/consent";
import { content } from "@/content";

const OPEN_EVENT = "marga:cookie-preferences";

type Choice = "granted" | "denied";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** Reabre o banner (link "Preferenze cookie" no rodapé). */
export function openCookiePreferences() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

function applyConsent(choice: Choice) {
  try {
    localStorage.setItem(CONSENT_KEY, choice);
  } catch {}
  window.gtag?.("consent", "update", {
    ad_storage: choice,
    ad_user_data: choice,
    ad_personalization: choice,
    analytics_storage: choice,
  });
}

/**
 * Banner de cookies (GDPR) para a tag do Google Ads.
 * O padrão no <head> é consentimento negado (Consent Mode v2); aqui a pessoa aceita ou recusa.
 */
export function CookieBanner() {
  const t = content.cookieBanner;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(CONSENT_KEY);
    } catch {}
    if (saved !== "granted" && saved !== "denied") setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  if (!open) return null;

  const choose = (choice: Choice) => {
    applyConsent(choice);
    setOpen(false);
  };

  return (
    <div className="cookie-banner" role="dialog" aria-live="polite" aria-label="Cookie">
      <p className="cookie-banner__text">
        {t.text}{" "}
        <a href="/privacy" className="cookie-banner__link">
          {t.more}
        </a>
      </p>
      <div className="cookie-banner__actions">
        <button type="button" className="cookie-banner__btn" onClick={() => choose("denied")}>
          {t.reject}
        </button>
        <button type="button" className="cookie-banner__btn cookie-banner__btn--primary" onClick={() => choose("granted")}>
          {t.accept}
        </button>
      </div>
    </div>
  );
}
