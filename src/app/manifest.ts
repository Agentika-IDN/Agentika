import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Agentika — Platform AI untuk UMKM Indonesia",
    short_name: "Agentika",
    description: "Otomatisasi kerja & side hustle dengan AI untuk UMKM Indonesia.",
    start_url: "/",
    display: "standalone",
    background_color: "#080B12",
    theme_color: "#FD9F07",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  }
}
