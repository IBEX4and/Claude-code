import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Endereço antigo (versão em português) da política de privacidade.
  async redirects() {
    // Um endereço só para o Google: www e o endereço da Vercel vão para o domínio oficial.
    const toMain = (host: string) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host }],
      destination: "https://margabrazilianbeauty.com/:path*",
      permanent: true,
    });
    return [
      { source: "/privacidade", destination: "/privacy", permanent: true },
      toMain("www.margabrazilianbeauty.com"),
      toMain("marga-beauty.vercel.app"),
    ];
  },
};

export default nextConfig;
