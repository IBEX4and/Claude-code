"use client";

import { content } from "@/content";
import { TextReveal } from "./TextReveal";

/** Logos das marcas com que a Marga trabalha, cada um levando ao Instagram da marca. */
export function Brands() {
  const t = content.brands;

  return (
    <section id="marchi" className="brands" data-snap>
      <TextReveal stagger={0.015}>
        <h2 className="section-title">{t.title}</h2>
      </TextReveal>
      <ul className="brands__list">
        {t.items.map((brand) => (
          <li key={brand.name}>
            <a href={brand.href} target="_blank" rel="noopener noreferrer" aria-label={t.linkAria(brand.name)}>
              <img src={brand.logo} alt={brand.name} width={brand.width} height={brand.height} loading="lazy" decoding="async" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
