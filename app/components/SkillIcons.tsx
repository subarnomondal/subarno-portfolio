import React from "react";

/* ────────────────────────────────────────────
   CUSTOM SVG CARD ILLUSTRATIONS (Skill Loadouts)
   ──────────────────────────────────────────── */

export const LanguagesEmblem = () => (
  <svg width="88" height="64" viewBox="0 0 88 64" fill="none" aria-hidden="true">
    <rect x="4" y="8" width="80" height="48" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" />
    <path d="M4 18H84" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" />
    <circle cx="12" cy="13" r="2" fill="currentColor" />
    <circle cx="20" cy="13" r="2" fill="currentColor" fillOpacity="0.55" />
    <circle cx="28" cy="13" r="2" fill="currentColor" fillOpacity="0.25" />
    <path d="M24 30L15 37L24 44" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M64 30L73 37L64 44" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M49 26L39 48" stroke="#00f0ff" strokeWidth="2.5" strokeLinecap="round" />
    <rect x="58" y="8" width="26" height="4" fill="currentColor" />
  </svg>
);

export const AiMlEmblem = () => (
  <svg width="88" height="64" viewBox="0 0 88 64" fill="none" aria-hidden="true">
    <circle cx="44" cy="32" r="22" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.2" strokeDasharray="4 4" />
    <path d="M14 18L44 10L74 22M14 18L44 32L74 22M14 46L44 32L74 44M14 46L44 54L74 44M44 10V54" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.3" />
    <circle cx="14" cy="18" r="4" fill="currentColor" />
    <circle cx="14" cy="46" r="4" fill="currentColor" />
    <circle cx="44" cy="10" r="4" fill="#d8ff2a" />
    <circle cx="44" cy="32" r="6" fill="currentColor" />
    <circle cx="44" cy="32" r="10" stroke="#ff2a6d" strokeWidth="1.4" />
    <circle cx="44" cy="54" r="4" fill="#d8ff2a" />
    <circle cx="74" cy="22" r="4" fill="currentColor" />
    <circle cx="74" cy="44" r="4" fill="#ff2a6d" />
  </svg>
);

export const WebDbEmblem = () => (
  <svg width="88" height="64" viewBox="0 0 88 64" fill="none" aria-hidden="true">
    <ellipse cx="32" cy="18" rx="22" ry="7" stroke="currentColor" strokeWidth="1.8" />
    <path d="M10 18V32C10 35.9 19.8 39 32 39C44.2 39 54 35.9 54 32V18" stroke="currentColor" strokeWidth="1.8" />
    <path d="M10 32V46C10 49.9 19.8 53 32 53C44.2 53 54 49.9 54 46V32" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.8" />
    <circle cx="66" cy="24" r="14" stroke="#00f0ff" strokeWidth="1.8" />
    <ellipse cx="66" cy="24" rx="6" ry="14" stroke="#00f0ff" strokeWidth="1.3" />
    <path d="M52 24H80" stroke="#00f0ff" strokeWidth="1.3" />
    <circle cx="66" cy="48" r="5" fill="#d8ff2a" />
    <path d="M66 38V43" stroke="#d8ff2a" strokeWidth="1.6" />
  </svg>
);

export const ToolsEmblem = () => (
  <svg width="88" height="64" viewBox="0 0 88 64" fill="none" aria-hidden="true">
    <polygon points="44,6 70,21 70,45 44,58 18,45 18,21" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
    <polygon points="44,16 60,25 60,41 44,50 28,41 28,25" stroke="#00f0ff" strokeWidth="1.8" />
    <path d="M44 6V16M70 21L60 25M70 45L60 41M44 58V50M18 45L28 41M18 21L28 25" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.2" />
    <circle cx="44" cy="33" r="6" fill="currentColor" />
    <path d="M6 12H16M72 52H82" stroke="#ff2a6d" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const HobbiesEmblem = () => (
  <svg width="88" height="64" viewBox="0 0 88 64" fill="none" aria-hidden="true">
    {/* Headphones arc + game/anime spark */}
    <path d="M22 36V30C22 17.85 31.85 8 44 8C56.15 8 66 17.85 66 30V36" stroke="#00f0ff" strokeWidth="2" strokeLinecap="round" />
    <rect x="16" y="30" width="9" height="16" rx="4" stroke="currentColor" strokeWidth="1.8" />
    <rect x="63" y="30" width="9" height="16" rx="4" stroke="currentColor" strokeWidth="1.8" />
    {/* Open book pages */}
    <path d="M44 40C38 37 31 37 26 39V54C31 52 38 52 44 55C50 52 57 52 62 54V39C57 37 50 37 44 40Z" stroke="#d8ff2a" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M44 40V55" stroke="#d8ff2a" strokeWidth="1.5" />
    {/* Center play prism */}
    <polygon points="40,18 52,25 40,32" fill="#ff2a6d" fillOpacity="0.88" />
  </svg>
);

/* ────────────────────────────────────────────
   COMPACT SKILL CHIP SVG ICONS (15×15)
   ──────────────────────────────────────────── */

const iconProps = {
  width: 15,
  height: 15,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.9,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const SkillChipIcon = ({ name }: { name: string }) => {
  switch (name) {
    case "Python":
      return (
        <svg {...iconProps}>
          <path d="M12 2C8 2 7 4 7 6v3h6v1H5c-2 0-3 1.5-3 4s1 4 3 4h2v-2.5C7 13 8.5 12 11 12h4c1.5 0 2.5-1 2.5-2.5V6c0-2.5-2-4-5.5-4z" />
          <circle cx="9.5" cy="5.5" r="1" fill="currentColor" stroke="none" />
          <path d="M12 22c4 0 5-2 5-4v-3h-6v-1h8c2 0 3-1.5 3-4s-1-4-3-4h-2v2.5c0 2.5-1.5 3.5-4 3.5H9c-1.5 0-2.5 1-2.5 2.5V18c0 2.5 2 4 5.5 4z" opacity="0.65" />
        </svg>
      );
    case "Java":
      return (
        <svg {...iconProps}>
          <path d="M5 10h11v4a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5v-4z" />
          <path d="M16 11h2a2 2 0 0 1 0 4h-2" />
          <path d="M4 21h14" />
          <path d="M9 3c-1 2 1 3 0 5M13 3c-1 2 1 3 0 5" />
        </svg>
      );
    case "TypeScript":
      return (
        <svg {...iconProps}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M7.5 11h5M10 11v6M17.5 11.8c-.4-.5-1.1-.8-1.9-.8-1 0-1.6.5-1.6 1.2 0 1.8 3.6 1.1 3.6 3 0 1-.8 1.8-2.1 1.8-.9 0-1.6-.4-2.1-1" />
        </svg>
      );
    case "SQL":
    case "MySQL":
      return (
        <svg {...iconProps}>
          <ellipse cx="12" cy="6" rx="8" ry="3" />
          <path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6" />
          <path d="M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
        </svg>
      );
    case "PyTorch":
      return (
        <svg {...iconProps}>
          <path d="M15.8 5.2l-1.4-1.4-4.7 4.7a6.5 6.5 0 1 0 9.2 9.2 6.5 6.5 0 0 0 0-9.2" />
          <circle cx="16.5" cy="7.5" r="1.3" fill="currentColor" stroke="none" />
        </svg>
      );
    case "CNN":
      return (
        <svg {...iconProps}>
          <rect x="3" y="3" width="7" height="7" />
          <rect x="14" y="5" width="7" height="7" />
          <rect x="5" y="14" width="7" height="7" />
          <path d="M10 6.5h4M8.5 10v4M17.5 12v5H12" opacity="0.65" />
        </svg>
      );
    case "NLP":
      return (
        <svg {...iconProps}>
          <path d="M4 5h16v11H8l-4 4V5z" />
          <path d="M8 9h8M8 12h5" />
        </svg>
      );
    case "Sentence Transformers":
      return (
        <svg {...iconProps}>
          <circle cx="5" cy="6" r="2" />
          <circle cx="19" cy="6" r="2" />
          <circle cx="12" cy="18" r="2" />
          <path d="M7 6h10M6.2 7.6L10.8 16.4M17.8 7.6L13.2 16.4" />
        </svg>
      );
    case "Gemini API":
      return (
        <svg {...iconProps}>
          <path d="M12 2c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10 5.2-.6 9.4-4.8 10-10z" />
        </svg>
      );
    case "Ollama":
    case "MCP":
      return (
        <svg {...iconProps}>
          <rect x="4" y="8" width="16" height="12" rx="3" />
          <path d="M12 8V4M9 13v2M15 13v2M2 13h2M20 13h2" />
        </svg>
      );
    case "HTML/CSS":
      return (
        <svg {...iconProps}>
          <path d="M4 3l1.5 15L12 21l6.5-3L20 3H4z" />
          <path d="M8 8h8l-.5 5-3.5 1.5L8.5 13" />
        </svg>
      );
    case "Next.js":
      return (
        <svg {...iconProps}>
          <circle cx="12" cy="12" r="9" />
          <path d="M9 16V8l7 10" />
          <path d="M15 8v4" />
        </svg>
      );
    case "React":
      return (
        <svg {...iconProps}>
          <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case "Tailwind CSS":
      return (
        <svg {...iconProps}>
          <path d="M3 10c1.2-3 3.4-4 6-3 2 .8 2.8 3 5 3 2.2 0 3.7-1.2 4.5-3" />
          <path d="M5.5 16c1.2-3 3.4-4 6-3 2 .8 2.8 3 5 3 2.2 0 3.7-1.2 4.5-3" />
        </svg>
      );
    case "Git & GitHub":
      return (
        <svg {...iconProps}>
          <circle cx="6" cy="6" r="2.2" />
          <circle cx="6" cy="18" r="2.2" />
          <circle cx="18" cy="9" r="2.2" />
          <path d="M6 8.2v7.6M18 11.2c0 3-3 4-12 4.6" />
        </svg>
      );
    case "Unity":
    case "Three.js":
      return (
        <svg {...iconProps}>
          <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" />
          <path d="M12 22V12M21 7l-9 5-9-5" />
        </svg>
      );
    case "Electron":
      return (
        <svg {...iconProps}>
          <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
          <circle cx="12" cy="12" r="8.5" strokeDasharray="3 3" />
          <circle cx="19" cy="7" r="1.8" fill="currentColor" stroke="none" />
        </svg>
      );
    case "Microsoft Excel":
      return (
        <svg {...iconProps}>
          <rect x="3" y="4" width="18" height="16" rx="1.5" />
          <path d="M3 10h18M9 4v16M15 10v10" />
        </svg>
      );
    case "Google Colab":
      return (
        <svg {...iconProps}>
          <path d="M8.5 7.5a5 5 0 1 0 0 9" />
          <path d="M15.5 7.5a5 5 0 1 1 0 9" />
          <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
        </svg>
      );
    case "Reading Books":
      return (
        <svg {...iconProps}>
          <path d="M12 6c-3-2-6.5-2-9-1v13c2.5-1 6-1 9 1 3-2 6.5-2 9-1V5c-2.5-1-6-1-9 1z" />
          <path d="M12 6v13" />
        </svg>
      );
    case "Watching Anime":
      return (
        <svg {...iconProps}>
          <rect x="2" y="4" width="20" height="14" rx="2" />
          <polygon points="10,8 16,11 10,14" fill="currentColor" stroke="none" />
          <path d="M8 21h8" />
        </svg>
      );
    case "Listening to Music":
      return (
        <svg {...iconProps}>
          <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
          <rect x="3" y="13" width="4" height="7" rx="1.5" />
          <rect x="17" y="13" width="4" height="7" rx="1.5" />
        </svg>
      );
    case "Gaming":
      return (
        <svg {...iconProps}>
          <rect x="2" y="7" width="20" height="10" rx="4" />
          <path d="M6 12h4M8 10v4" />
          <circle cx="15.5" cy="11" r="1" fill="currentColor" stroke="none" />
          <circle cx="18" cy="13" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "Coding for Fun":
      return (
        <svg {...iconProps}>
          <polyline points="8 7 3 12 8 17" />
          <polyline points="16 7 21 12 16 17" />
          <line x1="14" y1="5" x2="10" y2="19" />
        </svg>
      );
    case "Node.js":
    case "Express":
    case "Socket.IO":
      return (
        <svg {...iconProps}>
          <polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
        </svg>
      );
    case "MongoDB":
    case "Redis":
      return (
        <svg {...iconProps}>
          <ellipse cx="12" cy="6" rx="7.5" ry="2.8" />
          <path d="M4.5 6v6c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V6" />
          <path d="M4.5 12v6c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-6" />
        </svg>
      );
    case "Docker":
      return (
        <svg {...iconProps}>
          <rect x="4" y="10" width="4" height="4" />
          <rect x="9" y="10" width="4" height="4" />
          <rect x="9" y="5" width="4" height="4" />
          <rect x="14" y="10" width="4" height="4" />
          <path d="M2 15h20c-1 4-4 6-10 6s-9-2-10-6z" />
        </svg>
      );
    case "Vite":
    case "PWA":
    case "WebRTC":
      return (
        <svg {...iconProps}>
          <polygon points="13,2 4,14 11,14 10,22 20,10 13,10" />
        </svg>
      );
    case "Jest":
    case "GitHub Actions":
      return (
        <svg {...iconProps}>
          <path d="M12 3l8 4v6c0 4.5-3.4 7.5-8 8-4.6-.5-8-3.5-8-8V7l8-4z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case "OpenRouter":
    case "RAG":
    case "ONNX / WASM":
      return (
        <svg {...iconProps}>
          <circle cx="6" cy="12" r="2.2" />
          <circle cx="18" cy="6" r="2.2" />
          <circle cx="18" cy="18" r="2.2" />
          <path d="M8.2 11l7.6-3.8M8.2 13l7.6 3.8" />
        </svg>
      );
    default:
      return (
        <svg {...iconProps}>
          <polygon points="12,3 20,12 12,21 4,12" />
        </svg>
      );
  }
};
