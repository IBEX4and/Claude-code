import type { Metadata, Viewport } from "next";
import { Host_Grotesk } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { content } from "@/content";
import { siteUrl } from "@/config/site";

const sans = Host_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: content.meta.title,
  description: content.meta.description,
  openGraph: {
    title: content.meta.title,
    description: content.meta.description,
    images: [{ url: "/brand/og.png", width: 1200, height: 630, alt: "MARGA Brazilian Beauty" }],
    type: "website",
    locale: content.locale.replace("-", "_"),
  },
};

export const viewport: Viewport = {
  themeColor: "#0C202C",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={content.htmlLang} className={sans.variable}>
      <body>{children}</body>
    </html>
  );
}
