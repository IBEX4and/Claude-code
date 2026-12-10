import { bookingRules, business } from "@/config/business";
import { brandName, siteUrl } from "@/config/site";
import { content } from "@/content";
import { areas } from "@/content/treatments";

const dayNames = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;

/** Orari raggruppati per fascia: stessi dati mostrati nel piè di pagina. */
function openingHours() {
  const byRange = new Map<string, string[]>();
  for (const d of [1, 2, 3, 4, 5, 6, 7] as const) {
    for (const [opens, closes] of bookingRules.weeklyHours[d]) {
      const key = `${opens}-${closes}`;
      byRange.set(key, [...(byRange.get(key) ?? []), dayNames[d - 1]]);
    }
  }
  return [...byRange].map(([range, days]) => {
    const [opens, closes] = range.split("-");
    return { "@type": "OpeningHoursSpecification", dayOfWeek: days, opens, closes };
  });
}

/** Categorie e trattamenti, senza ripetere quelli presenti in Donna e Uomo. */
function catalog() {
  const categories = new Map<string, Set<string>>();
  for (const area of areas)
    for (const c of area.categories) {
      const names = categories.get(c.name) ?? new Set<string>();
      for (const g of c.groups) for (const item of g.items) names.add(item.name);
      categories.set(c.name, names);
    }
  return {
    "@type": "OfferCatalog",
    name: content.treatments.title,
    itemListElement: [...categories].map(([name, items]) => ({
      "@type": "OfferCatalog",
      name,
      itemListElement: [...items].map((item) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: item } })),
    })),
  };
}

/**
 * Scheda del centro per Google e assistenti IA (schema.org BeautySalon).
 * Solo dati già visibili sul sito: niente prezzi, durate o servizi non pubblicati.
 */
export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    "@id": `${siteUrl}/#centro`,
    name: brandName,
    description: content.meta.description,
    url: `${siteUrl}/`,
    image: `${siteUrl}/brand/og.png`,
    telephone: business.phoneDisplay,
    email: business.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address,
      postalCode: business.postalCode,
      addressLocality: business.city,
      addressRegion: business.province,
      addressCountry: "IT",
    },
    openingHoursSpecification: openingHours(),
    sameAs: [business.instagram],
    hasOfferCatalog: catalog(),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
