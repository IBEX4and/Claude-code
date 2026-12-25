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

// Google tag (gtag.js) do Google Ads — conta da Marga
const GOOGLE_TAG_ID = "AW-18632642057";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={content.htmlLang} className={sans.variable}>
      <head>
        {/* Google tag (gtag.js) */}
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_TAG_ID}`} />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GOOGLE_TAG_ID}');`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
