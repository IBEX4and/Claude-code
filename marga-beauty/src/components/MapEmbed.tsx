"use client";

import { useState } from "react";
import { business, fullAddress, mapsEmbedUrl } from "@/config/business";
import { content } from "@/content";
import { MapPinIcon } from "./Icons";

/**
 * Mapa do Google com o endereço do salão.
 * Só carrega depois do clique: o Google Maps grava cookies próprios, e a
 * política de privacidade diz que o site não usa cookies de terceiros sem ação da pessoa.
 */
export function MapEmbed() {
  const t = content.footer.map;
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="footer__map">
      {loaded ? (
        <iframe
          src={mapsEmbedUrl()}
          title={t.title(business.name)}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <button type="button" className="footer__map-placeholder" onClick={() => setLoaded(true)}>
          <MapPinIcon size={28} />
          <span className="footer__map-address">{fullAddress()}</span>
          <span className="footer__map-load">{t.load}</span>
          <span className="footer__map-note">{t.note}</span>
        </button>
      )}
    </div>
  );
}
