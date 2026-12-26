import { MetadataRoute } from "next";

// ── UPDATE THIS when you deploy ──────────────────────────────────────────
const SITE_URL = "https://subarnomondal.dev";
// ─────────────────────────────────────────────────────────────────────────

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // ── All crawlers (Google, Bing, Yahoo, DuckDuckGo, Yandex, Baidu, etc.) ──
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_next/", "/private/"],
      },
      // ── Google ──
      { userAgent: "Googlebot",       allow: "/" },
      { userAgent: "Googlebot-Image", allow: "/" },
      { userAgent: "Googlebot-Video", allow: "/" },
      { userAgent: "Storebot-Google", allow: "/" },
      // ── Bing / Microsoft / Yahoo / DuckDuckGo (use Bing's index) ──
      { userAgent: "bingbot",         allow: "/" },
      { userAgent: "msnbot",          allow: "/" },
      { userAgent: "adidxbot",        allow: "/" },
      { userAgent: "BingPreview",     allow: "/" },
      // ── Yandex ──
      { userAgent: "YandexBot",       allow: "/" },
      { userAgent: "YandexImages",    allow: "/" },
      // ── Baidu ──
      { userAgent: "Baiduspider",     allow: "/" },
      { userAgent: "Baiduspider-image", allow: "/" },
      // ── DuckDuckGo ──
      { userAgent: "DuckDuckBot",     allow: "/" },
      // ── Apple — used by Spotlight, Siri Suggestions, Safari Reader ──
      { userAgent: "Applebot",        allow: "/" },
      // ── Social / Preview crawlers ──
      { userAgent: "facebookexternalhit", allow: "/" },
      { userAgent: "LinkedInBot",     allow: "/" },
      { userAgent: "Twitterbot",      allow: "/" },
      { userAgent: "WhatsApp",        allow: "/" },
      { userAgent: "TelegramBot",     allow: "/" },
      { userAgent: "Slackbot",        allow: "/" },
      { userAgent: "Discordbot",      allow: "/" },
      // ── AI crawlers ──
      { userAgent: "GPTBot",          allow: "/" },
      { userAgent: "anthropic-ai",    allow: "/" },
      { userAgent: "PerplexityBot",   allow: "/" },
      { userAgent: "YouBot",          allow: "/" },
      { userAgent: "cohere-ai",       allow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
