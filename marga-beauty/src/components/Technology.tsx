"use client";

import { Fragment } from "react";
import { content } from "@/content";
import { TextReveal } from "./TextReveal";

/**
 * "Tecnologia di Ultima Generazione": aparelhos Germaine de Capuccini Expert Lab
 * com as fotos enviadas pela Marga (18/12). Só nomes, sem descrições inventadas.
 */
export function Technology() {
  const t = content.technologies;

  return (
    <section id="tecnologia" className="techno" data-snap>
      <div className="techno__inner">
        <div className="techno__text">
          <TextReveal stagger={0.015}>
            <h2 className="section-title">
              {t.title[0]}
              <br />
              {t.title[1]}
            </h2>
          </TextReveal>
          <div className="techno__brand">
            <p>{t.brand}</p>
            <p className="techno__label">{t.label}</p>
          </div>
          <div>
            {t.devices.map((device, i) => (
              <Fragment key={device.name}>
                {i !== 0 && <div className="techno__divider" aria-hidden="true" />}
                <h3 className="techno__device">{device.name}</h3>
              </Fragment>
            ))}
            <div className="techno__divider" aria-hidden="true" />
          </div>
        </div>
        <div className="techno__grid">
          {t.devices.map((device) => (
            <figure key={device.name} className="techno__cell techno__cell--device">
              <img src={device.image} alt={device.alt} loading="lazy" decoding="async" />
              <figcaption>{device.name}</figcaption>
            </figure>
          ))}
          {t.photos.map((photo) => (
            <figure key={photo.src} className="techno__cell">
              <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
