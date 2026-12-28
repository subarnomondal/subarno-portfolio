import type { MetadataRoute } from "next";

// Set NEXT_PUBLIC_SITE_URL on Vercel/hosting to override without code changes
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://subarno-portfolio.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
      images: [
        `${SITE_URL}/pfp.jpg`,
        `${SITE_URL}/opengraph-image`,
        `${SITE_URL}/project-interview-ai.jpg`,
        `${SITE_URL}/project-clio.jpg`,
        `${SITE_URL}/project-cursorpilot.jpg`,
        `${SITE_URL}/project-web-builds.jpg`,
      ],
    },
  ];
}
