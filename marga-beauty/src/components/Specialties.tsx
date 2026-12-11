"use client";

import { Fragment } from "react";
import { content } from "@/content";
import { TextReveal } from "./TextReveal";

/**
 * "Le Nostre Specialità": lista simples, sem foto ao passar o mouse
 * (pedido do Gustavo, 11/12: as fotos disponíveis não representam bem a Marga).
 */
export function Specialties() {
  const t = content.specialties;

  return (
    <section id="especialidades" className="specialties" data-snap>
      <div className="specialties__inner">
        <div className="specialties__list">
          <TextReveal stagger={0.015}>
            <h2 className="section-title">
              {t.title[0]}
              <br />
              {t.title[1]}
            </h2>
          </TextReveal>
          <div>
            {t.items.map((item, i) => (
              <Fragment key={item.title}>
                {i !== 0 && <div className="specialties__divider" aria-hidden="true" />}
                <div className="specialties__row">
                  <TextReveal splitBy="lines">
                    <h3>{item.title}</h3>
                  </TextReveal>
                  <TextReveal splitBy="lines">
                    <p>{item.meta}</p>
                  </TextReveal>
                </div>
              </Fragment>
            ))}
            <div className="specialties__divider" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
