import type { MetadataRoute } from "next";

// Set NEXT_PUBLIC_SITE_URL on Vercel/hosting to override without code changes
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://subarno-portfolio.vercel.app";

export default function robots(): MetadataRoute.Robots {
  const approvedBots = [
    // Traditional search & indexing
    "Googlebot",
    "Googlebot-Image",
    "Googlebot-Video",
    "Storebot-Google",
    "bingbot",
    "msnbot",
    "adidxbot",
    "BingPreview",
    "YandexBot",
    "YandexImages",
    "Baiduspider",
    "Baiduspider-image",
    "DuckDuckBot",
    "Applebot",
    "Slurp",
    "BraveBot",
    "Qwantify",
    // Social / link preview crawlers
    "facebookexternalhit",
    "LinkedInBot",
    "Twitterbot",
    "WhatsApp",
    "TelegramBot",
    "Slackbot",
    "Discordbot",
    "Pinterestbot",
    // AI search, answer engines & agentic crawlers
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "ClaudeBot",
    "Claude-Web",
    "anthropic-ai",
    "Google-Extended",
    "GoogleOther",
    "PerplexityBot",
    "Perplexity-User",
    "Applebot-Extended",
    "Meta-ExternalAgent",
    "Meta-ExternalFetcher",
    "FacebookBot",
    "Amazonbot",
    "cohere-ai",
    "cohere-training-data-crawler",
    "YouBot",
    "CCBot",
    "DuckAssistBot",
    "MistralAI-User",
    "Bytespider",
    "Diffbot",
    "PetalBot",
  ];

  return {
    rules: [
      {
        userAgent: "*",
        // Keep /_next/ allowed so search & AI renderers can fetch JS/CSS bundles
        allow: ["/", "/llms.txt", "/llms-full.txt"],
        disallow: ["/api/", "/private/"],
      },
      ...approvedBots.map((userAgent) => ({
        userAgent,
        allow: ["/", "/llms.txt", "/llms-full.txt"],
      })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
