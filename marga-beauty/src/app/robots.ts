import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site";

// Libera todos os robôs (Google, Bing e assistentes de IA). Só a API fica de fora.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
