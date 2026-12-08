import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 90],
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
