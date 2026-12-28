import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Subarno Mondal — AI/ML Engineer & Software Developer",
    short_name: "Subarno // M",
    description:
      "Portfolio of Subarno 'Rivu' Mondal — B.Tech CSE (AI/ML) at IEM Kolkata, First Runner-Up at LTIMindtree Ideathon 2025. Open to AI/ML and Software Engineering roles.",
    id: "/",
    lang: "en",
    start_url: "/",
    display: "standalone",
    background_color: "#08090d",
    theme_color: "#08090d",
    categories: ["technology", "portfolio", "developer"],
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
