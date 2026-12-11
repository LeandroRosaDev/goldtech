import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 90],
  },
  async redirects() {
    return [
      {
        // O AC02 tinha duas entradas (lâmina técnica e comercial); hoje é uma página só.
        // Mantém funcionando links e QR Codes já gerados para o endereço antigo.
        // Temporário (307): se a lâmina comercial voltar a ter página própria, basta remover.
        source: "/ac02-lamina-comercial/:resto*",
        destination: "/ac02-lamina-tecnica/:resto*",
        permanent: false,
      },
    ];
  },
  async headers() {
    return [
      {
        // Modelos 3D dos equipamentos (visualizador e realidade aumentada).
        // Cache de 1 dia: os arquivos mantêm o mesmo nome quando o modelo é atualizado.
        source: "/equipamentos/:arquivo(.*\\.glb)",
        headers: [
          { key: "Content-Type", value: "model/gltf-binary" },
          { key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" },
        ],
      },
    ];
  },
};

export default nextConfig;
