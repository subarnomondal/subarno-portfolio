"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import LoadingScreen from "./components/LoadingScreen";
import ScrollEngine from "./components/ScrollEngine";
import TiltCard from "./components/TiltCard";
import TypeWriter from "./components/TypeWriter";
import HeroCitySvg from "./components/HeroCitySvg";
import InterviewSimSvg from "./components/InterviewSimSvg";
import { WebBuildsSvg, ClioOrbSvg, CursorPilotSvg } from "./components/MissionArtSvgs";
import ProjectMapSvg from "./components/ProjectMapSvg";
import ChapterDial from "./components/ChapterDial";
import {
  LanguagesEmblem,
  AiMlEmblem,
  WebDbEmblem,
  ToolsEmblem,
  HobbiesEmblem,
  SkillChipIcon,
} from "./components/SkillIcons";

const HeroScene = dynamic(() => import("./components/HeroScene"), {
  ssr: false,
});

const VTuberScene = dynamic(() => import("./components/VTuberScene"), {
  ssr: false,
});

const RivuCompanion = dynamic(() => import("./components/RivuCompanion"), {
  ssr: false,
});

// Temporarily disabled while isolating animation performance — flip to true to re-enable
const SHOW_RIVU = false;

/* ────────────────────────────────────────────
   SVG ICONS
   ──────────────────────────────────────────── */

const GitHubIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const EmailIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const PhoneIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const InstagramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const XIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .09 5.37.09 11.97c0 2.11.55 4.17 1.6 5.99L0 24l6.21-1.63a11.9 11.9 0 0 0 5.85 1.5h.01c6.6 0 11.97-5.37 11.97-11.97 0-3.2-1.25-6.2-3.52-8.42zM12.07 21.84h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.69.97.99-3.6-.23-.37a9.87 9.87 0 0 1-1.51-5.28c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.89 7c0 5.45-4.44 9.86-9.95 9.86zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
  </svg>
);

const DownloadArrowIcon = ({ size = 16 }: { size?: number }) => (
  <svg
    className="dl-icon"
    width={size}
    height={size}
    viewBox="0 0 18 18"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="square"
    strokeLinejoin="miter"
    aria-hidden="true"
  >
    <g className="dl-shaft">
      <line x1="9" y1="2.2" x2="9" y2="11.2" />
      <polyline points="4.8 7.6 9 11.8 13.2 7.6" />
    </g>
    <polyline points="2.5 13 2.5 15.8 15.5 15.8 15.5 13" />
  </svg>
);

const SOCIAL_ICONS: Record<string, React.FC> = {
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
  X: XIcon,
  Instagram: InstagramIcon,
  WhatsApp: WhatsAppIcon,
  Email: EmailIcon,
  Phone: PhoneIcon,
};

/* ────────────────────────────────────────────
   DATA — Subarno Mondal
   ──────────────────────────────────────────── */

const PROFILE = {
  firstName: "Subarno",
  lastName: "Mondal",
  nickname: "Rivu",
  fullName: "Subarno Mondal",
  role: "B.Tech CSE · AI/ML · IEM Kolkata",
  tagline:
    "Currently pursuing my B.Tech in Computer Science with a focus on AI and Machine Learning. I have a strong interest in database design, graph theory, cryptography, and systems analysis — blending precision with creativity to design solutions that are efficient and user-friendly.",
  resumeDocx: "/Subarno_Mondal_CV.docx",
  resumePdf: "/Subarno_Mondal_CV.pdf",
};

const SECTOR_ORDER = [
  "hero",
  "about",
  "skills",
  "hobbies",
  "projects",
  "education",
  "contact",
] as const;

const SECTOR_META: Record<string, { label: string; fx: string }> = {
  hero: { label: "00 // INTRO", fx: "warp" },
  about: { label: "01 // DOSSIER", fx: "slash" },
  skills: { label: "02 // ARSENAL", fx: "shutter" },
  hobbies: { label: "03 // HOBBIES", fx: "glitch" },
  projects: { label: "04 // MISSION", fx: "zoom" },
  education: { label: "05 // ARCHIVE", fx: "paper" },
  contact: { label: "06 // UPLINK", fx: "signal" },
};

const CHAPTERS = [
  { id: "hero", code: "00", label: "Intro" },
  { id: "about", code: "01", label: "Dossier" },
  { id: "skills", code: "02", label: "Arsenal" },
  { id: "hobbies", code: "03", label: "Hobbies" },
  { id: "projects", code: "04", label: "Mission" },
  { id: "education", code: "05", label: "Archive" },
  { id: "contact", code: "06", label: "Uplink" },
];

const ABOUT = {
  description: [
    "I'm Subarno Mondal (also known as Rivu), a Computer Science & Engineering student at the Institute of Engineering and Management, Kolkata with a focus on Artificial Intelligence and Machine Learning.",
    "Alongside academics, I enjoy solving technical problems and improving workflows — whether it's in backend systems, web development, or database optimization. I approach my studies with discipline and curiosity.",
    "I have built projects integrating CNN-based facial emotion detection, NLP pipelines, local-first AI agents, and autonomous browser automation. I was also the First Runner-Up at the LTIMindtree Ideathon Contest in the AI Domain.",
  ],
  university: "Institute of Engineering and Management, Kolkata",
  year: "4th Year (2023–2027)",
  stats: [
    { number: "05", label: "Featured Builds", accent: "var(--volt)" },
    { number: "09", label: "Certifications", accent: "var(--cyan)" },
    { number: "1ST", label: "Runner-Up · LTIMindtree", accent: "var(--coral)" },
  ],
};

const SKILLS = [
  {
    code: "01",
    title: "Programming Languages",
    desc: "Core engines behind AI agents, full-stack SaaS & systems.",
    accent: "var(--volt)",
    glow: "rgba(216, 255, 42, 0.16)",
    emblem: LanguagesEmblem,
    skills: ["Python", "Java", "TypeScript", "SQL"],
  },
  {
    code: "02",
    title: "AI & Machine Learning",
    desc: "Vision CNNs, NLP pipelines, RAG, local LLMs & MCP.",
    accent: "var(--cyan)",
    glow: "rgba(0, 240, 255, 0.18)",
    emblem: AiMlEmblem,
    skills: [
      "PyTorch",
      "CNN",
      "NLP",
      "Sentence Transformers",
      "Gemini API",
      "OpenRouter",
      "Ollama",
      "RAG",
      "ONNX / WASM",
      "MCP",
    ],
  },
  {
    code: "03",
    title: "Web & Databases",
    desc: "Full-stack React/Next.js apps, realtime APIs & caching.",
    accent: "var(--coral)",
    glow: "rgba(255, 42, 109, 0.16)",
    emblem: WebDbEmblem,
    skills: [
      "HTML/CSS",
      "React",
      "Next.js",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "Socket.IO",
      "MongoDB",
      "Redis",
      "MySQL",
      "PWA",
    ],
  },
  {
    code: "04",
    title: "Tools & Software",
    desc: "Containers, testing, CI/CD, 3D rigs & desktop shipping.",
    accent: "var(--volt)",
    glow: "rgba(216, 255, 42, 0.16)",
    emblem: ToolsEmblem,
    skills: [
      "Git & GitHub",
      "Docker",
      "Jest",
      "GitHub Actions",
      "WebRTC",
      "Electron",
      "Three.js",
      "Unity",
      "Google Colab",
    ],
  },
];

const HOBBIES = [
  {
    code: "01",
    title: "Reading Books",
    mood: "DEEP FOCUS",
    note: "Stories, big ideas & quiet deep-focus sessions.",
    accent: "var(--volt)",
    glow: "rgba(216, 255, 42, 0.22)",
  },
  {
    code: "02",
    title: "Watching Anime",
    mood: "ART & MOTION",
    note: "Art direction, pacing & motion that inspires my UI.",
    accent: "var(--cyan)",
    glow: "rgba(0, 240, 255, 0.22)",
  },
  {
    code: "03",
    title: "Listening to Music",
    mood: "NIGHT FLOW",
    note: "Soundtracks that fuel late-night building streaks.",
    accent: "var(--coral)",
    glow: "rgba(255, 42, 109, 0.22)",
  },
  {
    code: "04",
    title: "Gaming",
    mood: "REFLEX & DESIGN",
    note: "Game worlds, mechanics & snappy interactive feel.",
    accent: "var(--volt)",
    glow: "rgba(216, 255, 42, 0.22)",
  },
  {
    code: "05",
    title: "Coding for Fun",
    mood: "SANDBOX LAB",
    note: "Late-night experiments, tiny tools & weird ideas.",
    accent: "var(--cyan)",
    glow: "rgba(0, 240, 255, 0.22)",
  },
];

interface MissionItem {
  code: string;
  date: string;
  title: string;
  subtitle: string;
  badge: string;
  accent: string;
  desc: string;
  highlights: string[];
  tags: string[];
  github?: string;
  live?: string;
  liveLabel?: string;
  download?: string;
  stars?: number;
  image?: string;
  alt?: string;
  liveHologram?: boolean;
  isMap?: boolean;
  isClassified?: boolean;
  isEnd?: boolean;
}

const MISSIONS: MissionItem[] = [
  {
    code: "00",
    date: "START HERE",
    title: "Rivu's Project Map",
    subtitle: "Guided Tour · Hosted by CLIO",
    badge: "5 BUILDS",
    accent: "var(--cyan)",
    isMap: true,
    desc: "Overview map linking Subarno 'Rivu' Mondal's flagship AI/ML, desktop agent, browser automation, web, and stealth SaaS builds from 2025 to 2026.",
    highlights: [
      "Click any sector pin above to jump straight to that mission",
      "Or keep scrolling — CLIO explains every build step by step",
    ],
    tags: ["AI/ML", "Desktop Agents", "Web Apps", "Open Source"],
    github: "https://github.com/subarnomondal",
  },
  {
    code: "01",
    date: "AUG — DEC 2025",
    title: "AI Virtual Interview Simulator",
    subtitle: "Academic Group Project · LTIMindtree Runner-Up",
    badge: "92% ALIGNMENT",
    accent: "var(--volt)",
    liveHologram: true,
    desc: "Multimodal interview coach pairing FER-2013 CNN facial emotion detection with Sentence Transformers semantic answer scoring and hybrid rule-based + Gemini API feedback.",
    highlights: [
      "Real-time facial emotion detection trained on FER-2013",
      "Speech-to-text pipeline with semantic answer scoring",
      "Hybrid rule-based + Gemini API coaching (92% alignment)",
    ],
    tags: ["Python", "PyTorch", "CNN", "NLP", "Gemini API"],
  },
  {
    code: "02",
    date: "DEC 2026",
    title: "CLIO",
    subtitle: "Python · Local AGI Desktop & VTuber Engine",
    badge: "PRIVACY-FIRST",
    accent: "var(--cyan)",
    image: "/svg/project-clio.svg",
    alt: "Custom vector artwork representing CLIO localized AI voice desktop assistant",
    stars: 2,
    desc: "Autonomous local desktop intelligence agent with a real-time Three.js 3D VRM VTuber avatar, persistent 7-day rolling memory, and Windows system automation via voice and text.",
    highlights: [
      "3D VRM avatar with FFT lip-sync, eye gaze & spring hair physics",
      "LLM-directed emotions, gestures, and idle sleep cycles",
      "Strict Privacy Mode: offline Regex LTM scanner (zero GPU)",
      "OpenRouter / Groq / OpenAI + Playwright & yt-dlp automation",
    ],
    tags: ["Python", "Three.js", "VRM", "MCP", "Voice"],
    github: "https://github.com/subarnomondal/CLIO",
  },
  {
    code: "03",
    date: "DEC 2026",
    title: "CursorPilot",
    subtitle: "Electron 35 · Windows Installer & AI Browser",
    badge: "WIN .EXE · NO SCREENSHOTS",
    accent: "var(--volt)",
    image: "/svg/project-cursorpilot.svg",
    alt: "Custom vector artwork representing CursorPilot autonomous AI Chromium browser agent",
    stars: 1,
    desc: "Autonomous AI Chromium browser for Windows desktop (NSIS .exe installer) with a resizable Copilot sidebar and visible eased AI cursor—navigating, running QA crawls, and auditing security directly via live DOM and CDP.",
    highlights: [
      "Live DOM & accessibility tree via Chrome DevTools Protocol",
      "6 free-tier cloud LLMs + Ollama / LM Studio with key rotation",
      "Slash commands: /test QA crawl & 7-stage /security audit",
      "Windows one-click .exe installer, stdio MCP & JSONL logs",
    ],
    tags: ["TypeScript", "Electron", "Windows", "CDP", "Ollama"],
    github: "https://github.com/subarnomondal/CursorPilot",
    download: "https://github.com/subarnomondal/CursorPilot/releases/latest",
  },
  {
    code: "04",
    date: "PRIVATE REPO",
    title: "Project // [CLASSIFIED]",
    subtitle: "Stealth Build · Undisclosed",
    badge: "REDACTED",
    accent: "var(--coral)",
    isClassified: true,
    desc: "An unreleased, private full-stack SaaS platform currently in development — engineered for multi-tenant isolation, offline resilience, real-time sync, and strict production security. Details stay under wraps until launch.",
    highlights: [
      "Multi-tenant architecture with strict RBAC & tenant isolation",
      "Hardened auth, encrypted storage & distributed rate limiting",
      "Offline-first sync queue, automated test suites & containers",
    ],
    tags: ["React 19", "Node.js", "MongoDB", "Redis", "Docker"],
  },
  {
    code: "05",
    date: "2025 — 2026",
    title: "Web Builds & Client Sites",
    subtitle: "Production Websites · Next.js & TypeScript",
    badge: "LIVE IN PRODUCTION",
    accent: "var(--coral)",
    desc: "Custom, responsive production websites designed and shipped end to end — from dark editorial landing pages to interactive 3D web experiences.",
    highlights: [
      "IronForge Gym — responsive Next.js 14 & Framer Motion site (live below)",
      "This 3D Portfolio — Next.js 16, Three.js VRM & custom HUD choreography",
      "Responsive dark-UI engineering, SEO & fast Vercel deployments",
    ],
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/subarnomondal/subarno-portfolio",
    live: "https://ironforge-gym-eosin.vercel.app",
    liveLabel: "IronForge ↗",
  },
  {
    code: "06",
    date: "TOUR COMPLETE",
    title: "Thanks for Visiting!",
    subtitle: "End of Tour · Let's Build Together",
    badge: "OUTRO",
    accent: "var(--volt)",
    isEnd: true,
    desc: "You've seen all five builds — from multimodal AI/ML, local 3D desktop agents, and autonomous browser security to an unreleased private platform and production web builds.",
    highlights: [
      "Open to AI/ML, Software Engineering & Full-Stack roles",
      "Scroll down to Ask Questions directly via WhatsApp",
      "Or replay the tour starting back at the Project Map",
    ],
    tags: ["2027 Batch", "IEM Kolkata", "Open to Work"],
    github: "https://github.com/subarnomondal",
  },
];

const EDUCATION = [
  {
    date: "2023 — 2027",
    title: "B.Tech in Computer Science & Engineering",
    org: "Institute of Engineering and Management, Kolkata",
    desc: "Specialisation in Artificial Intelligence and Machine Learning. Coursework includes database design, graph theory, cryptography, operating systems, and systems analysis.",
  },
  {
    date: "2022",
    title: "Class XII — Science (WBCHSE)",
    org: "Bhastara Jajneswar High School",
    desc: "Science stream with Mathematics and Biology.",
  },
  {
    date: "2020",
    title: "Class X (WBBSE)",
    org: "Hanral G.B. High School",
    desc: "Developed early interest in programming and technology.",
  },
];

const EXPERIENCE = [
  {
    date: "2025",
    title: "First Runner-Up — LTIMindtree Ideathon",
    org: "LTIMindtree · AI Domain Contest",
    desc: "Presented AI-Driven Virtual Interview Simulator with NLP-based assessment to a panel of industry judges. Competed against teams across India in the AI domain category.",
  },
  {
    date: "Aug — Dec 2025",
    title: "AI/ML Project Developer",
    org: "Academic Group Project · IEM Kolkata",
    desc: "Collaborated in a student team to design and build a full-stack AI interview simulator integrating computer vision (FER-2013), NLP (Sentence Transformers), and speech-to-text with 92% evaluation alignment.",
  },
];

const CERTIFICATIONS = [
  "Requirement Specifications for Autonomous Systems — Coursera, University of Colorado Boulder",
  "Applied Cryptography Specialization — Symmetric, Asymmetric, Hash & Integrity",
  "AI Foundations: Neural Networks — LinkedIn Learning",
  "IoT Foundations — LinkedIn Learning",
  "Operating Systems Fundamentals — LinkedIn Learning",
  "Intro to Quantum Computing — LinkedIn Learning",
  "Agile Software Development — LinkedIn Learning",
  "Database Foundations — LinkedIn Learning",
  "Intro to Telecommunications — LinkedIn Learning",
];

const WHATSAPP_ROUTE = "/api/whatsapp";

const ASK_STEPS = [
  {
    key: "name" as const,
    code: "01",
    label: "What's your name?",
    type: "text",
    placeholder: "Type your name...",
    autoComplete: "name",
  },
  {
    key: "email" as const,
    code: "02",
    label: "What's your email?",
    type: "email",
    placeholder: "you@example.com",
    autoComplete: "email",
  },
  {
    key: "message" as const,
    code: "03",
    label: "What's your question?",
    type: "textarea",
    placeholder: "Ask about projects, internships, or collaborations...",
    autoComplete: "off",
  },
];

const SOCIALS = [
  { label: "WhatsApp", href: WHATSAPP_ROUTE, handle: "WhatsApp (direct)", isApi: true, external: true },
  { label: "Email", href: "/api/email", handle: "Send an email", isApi: true, external: false },
  { label: "GitHub", href: "https://github.com/subarnomondal", handle: "@subarnomondal", isApi: false, external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/subarno-mondal-6a067228a/", handle: "linkedin.com/in/subarno-mondal", isApi: false, external: true },
  { label: "X", href: "https://x.com/hiyoku016", handle: "@hiyoku016", isApi: false, external: true },
  { label: "Instagram", href: "https://www.instagram.com/username_not_found_v.2.3/", handle: "@username_not_found_v.2.3", isApi: false, external: true },
];

export default function Home() {
  const heroProgressRef = useRef(0);
  const swipeStartX = useRef<number | null>(null);
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [holdingBtn, setHoldingBtn] = useState<"nav" | "hero" | null>(null);
  const [docxFlash, setDocxFlash] = useState<"nav" | "hero" | null>(null);
  const holdTimerRef = useRef<number | null>(null);
  const flashTimerRef = useRef<number | null>(null);
  const heldRef = useRef(false);

  const triggerDownload = (href: string, filename: string) => {
    const a = document.createElement("a");
    a.href = href;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const clearResumeHold = () => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    setHoldingBtn(null);
  };

  const startResumeHold = (which: "nav" | "hero", e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    heldRef.current = false;
    clearResumeHold();
    setHoldingBtn(which);
    holdTimerRef.current = window.setTimeout(() => {
      holdTimerRef.current = null;
      heldRef.current = true;
      setHoldingBtn(null);
      setDocxFlash(which);
      if (flashTimerRef.current !== null) window.clearTimeout(flashTimerRef.current);
      flashTimerRef.current = window.setTimeout(() => setDocxFlash(null), 1200);
      triggerDownload(PROFILE.resumeDocx, "Subarno_Mondal_CV.docx");
    }, 850);
  };

  const handleResumeClick = (which: "nav" | "hero") => {
    clearResumeHold();
    if (heldRef.current) {
      heldRef.current = false;
      return;
    }
    if (which === "nav") setMobileNavOpen(false);
    triggerDownload(PROFILE.resumePdf, "Subarno_Mondal_CV.pdf");
  };

  useEffect(() => {
    return () => {
      if (holdTimerRef.current !== null) window.clearTimeout(holdTimerRef.current);
      if (flashTimerRef.current !== null) window.clearTimeout(flashTimerRef.current);
    };
  }, []);
  const [warp, setWarp] = useState<{ label: string; fx: string } | null>(null);
  const warpingRef = useRef(false);
  const wheelLockUntilRef = useRef(0);
  const stepLockRef = useRef(0);
  const [skillIdx, setSkillIdx] = useState(0);
  const [hobbyIdx, setHobbyIdx] = useState(0);
  const [hobbyPaused, setHobbyPaused] = useState(false);
  const [missionIdx, setMissionIdx] = useState(0);
  const [archiveTab, setArchiveTab] = useState(0);
  const skillIdxRef = useRef(0);
  const missionIdxRef = useRef(0);
  const archiveTabRef = useRef(0);
  const swipeStartY = useRef<number | null>(null);
  const [stepIdx, setStepIdx] = useState(0);
  const [answers, setAnswers] = useState({ name: "", email: "", message: "" });
  const [formNotice, setFormNotice] = useState<{ text: string; url?: string } | null>(null);

  const currentStep = ASK_STEPS[stepIdx];
  const isLastStep = stepIdx === ASK_STEPS.length - 1;

  const advanceOrSend = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const val = answers[currentStep.key].trim();

    if (!val) {
      setFormNotice({ text: "Please answer this question first." });
      return;
    }
    if (currentStep.key === "email" && !val.includes("@")) {
      setFormNotice({ text: "Please enter a valid email address." });
      return;
    }

    setFormNotice(null);

    if (!isLastStep) {
      setStepIdx((i) => i + 1);
      return;
    }

    const name = answers.name.trim();
    const email = answers.email.trim();
    const text = encodeURIComponent(`Hi Subarno, I'm ${name} (${email}).\n\nQuestion:\n${val}`);
    const url = `${WHATSAPP_ROUTE}?text=${text}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setFormNotice({ text: "WhatsApp chat opened with your question.", url });
  };

  const resetWizard = () => {
    setAnswers({ name: "", email: "", message: "" });
    setStepIdx(0);
    setFormNotice(null);
  };

  useEffect(() => {
    skillIdxRef.current = skillIdx;
  }, [skillIdx]);

  useEffect(() => {
    missionIdxRef.current = missionIdx;
  }, [missionIdx]);

  useEffect(() => {
    archiveTabRef.current = archiveTab;
  }, [archiveTab]);

  const selectArchiveTab = (tab: number) => {
    const next = tab === 1 ? 1 : 0;
    archiveTabRef.current = next;
    setArchiveTab(next);
  };

  const jumpToSkill = (index: number) => {
    const clamped = Math.max(0, Math.min(SKILLS.length - 1, index));
    skillIdxRef.current = clamped;
    setSkillIdx(clamped);
    if (window.innerWidth < 1024) return;
    const stage = document.getElementById("skills");
    if (!stage) return;
    const maxScroll = Math.max(stage.offsetHeight - window.innerHeight, 0);
    const ratio = SKILLS.length > 1 ? clamped / (SKILLS.length - 1) : 0;
    const stageTop = stage.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: stageTop + maxScroll * ratio, behavior: "smooth" });
  };

  const jumpToMission = (index: number) => {
    const clamped = Math.max(0, Math.min(MISSIONS.length - 1, index));
    missionIdxRef.current = clamped;
    setMissionIdx(clamped);
    if (window.innerWidth < 1024) return;
    const stage = document.getElementById("projects");
    if (!stage) return;
    const maxScroll = Math.max(stage.offsetHeight - window.innerHeight, 0);
    // Land dead-center inside slice `clamped` so ScrollEngine and CLIO stay locked 1:1
    const ratio = (clamped + 0.5) / MISSIONS.length;
    const stageTop = stage.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: stageTop + maxScroll * ratio, behavior: "smooth" });
  };

  const activeHobby = HOBBIES[hobbyIdx];

  // Gently cycle Hobbies spotlight while #hobbies is active (pauses on hover/tap or reduced motion)
  useEffect(() => {
    if (activeSection !== "hobbies" || hobbyPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setHobbyIdx((i) => (i + 1) % HOBBIES.length);
    }, 4000);
    return () => window.clearInterval(id);
  }, [activeSection, hobbyPaused]);

  const activeMission = MISSIONS[missionIdx];

  const onDeckTouchStart = (e: React.TouchEvent) => {
    swipeStartX.current = e.touches[0]?.clientX ?? null;
    swipeStartY.current = e.touches[0]?.clientY ?? null;
  };
  const onSkillTouchEnd = (e: React.TouchEvent) => {
    if (swipeStartX.current === null || swipeStartY.current === null) return;
    const t = e.changedTouches[0];
    const dx = (t?.clientX ?? swipeStartX.current) - swipeStartX.current;
    const dy = (t?.clientY ?? swipeStartY.current) - swipeStartY.current;
    swipeStartX.current = null;
    swipeStartY.current = null;
    if (Math.abs(dx) < 44 || Math.abs(dx) < Math.abs(dy) * 1.15) return;
    jumpToSkill(dx < 0 ? skillIdx + 1 : skillIdx - 1);
  };
  const onMissionTouchEnd = (e: React.TouchEvent) => {
    if (swipeStartX.current === null || swipeStartY.current === null) return;
    const t = e.changedTouches[0];
    const dx = (t?.clientX ?? swipeStartX.current) - swipeStartX.current;
    const dy = (t?.clientY ?? swipeStartY.current) - swipeStartY.current;
    swipeStartX.current = null;
    swipeStartY.current = null;
    if (Math.abs(dx) < 44 || Math.abs(dx) < Math.abs(dy) * 1.15) return;
    jumpToMission(dx < 0 ? missionIdx + 1 : missionIdx - 1);
  };

  // ANANTA-style sector cut transitions & hard scroll stops on desktop, tablet, and mobile
  useEffect(() => {
    const isMotionOk = () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDesktop = () => window.innerWidth >= 1024 && isMotionOk();

    const getSectorContext = () => {
      const vh = window.innerHeight;
      const y = window.scrollY;
      const mid = y + vh * 0.45;
      let curIdx = 0;
      for (let i = 0; i < SECTOR_ORDER.length; i++) {
        const el = document.getElementById(SECTOR_ORDER[i]);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + y;
        if (mid >= top) curIdx = i;
      }
      const curId = SECTOR_ORDER[curIdx];
      const curEl = document.getElementById(curId);
      return { curIdx, curId, curEl, rect: curEl?.getBoundingClientRect() ?? null, vh, y };
    };

    const triggerSectorCut = (id: string, enterFromEnd = false) => {
      const target = document.getElementById(id);
      if (!target || warpingRef.current) return;

      const compact = window.innerWidth < 1024;
      // Apply deck index changes inside jumpNow() (behind the solid cut curtain at 190ms)
      // so forward, back-to-front, and middle-to-front jumps never flash the next card early.
      const applyDeckState = () => {
        if (enterFromEnd && id === "skills") {
          skillIdxRef.current = SKILLS.length - 1;
          setSkillIdx(SKILLS.length - 1);
        } else if (enterFromEnd && id === "projects") {
          const last = MISSIONS.length - 1;
          missionIdxRef.current = last;
          setMissionIdx(last);
        } else if (id === "education") {
          const nextTab = enterFromEnd ? 1 : 0;
          archiveTabRef.current = nextTab;
          setArchiveTab(nextTab);
        } else if (id === "skills") {
          skillIdxRef.current = 0;
          setSkillIdx(0);
        } else if (id === "projects") {
          missionIdxRef.current = 0;
          setMissionIdx(0);
        }
      };

      // Compute destination fresh at jump time so mobile viewport bar shifts never misalign cuts
      const jumpNow = () => {
        applyDeckState();
        if (id === "hero") heroProgressRef.current = 0;
        const liveTarget = document.getElementById(id);
        let liveDestY = 0;
        if (liveTarget && id !== "hero") {
          const liveTop = liveTarget.getBoundingClientRect().top + window.scrollY;
          liveDestY = liveTop;
          if (!compact && enterFromEnd && id === "skills") {
            liveDestY = liveTop + Math.max(liveTarget.offsetHeight - window.innerHeight, 0);
          } else if (!compact && enterFromEnd && id === "projects") {
            const last = MISSIONS.length - 1;
            liveDestY =
              liveTop +
              Math.max(liveTarget.offsetHeight - window.innerHeight, 0) *
              ((last + 0.5) / MISSIONS.length);
          }
        }
        document.documentElement.dataset.warpJump = "1";
        window.scrollTo({ top: liveDestY, behavior: "instant" });
        // Force ScrollEngine to snap smoothStageP/--p/--cx/activeSection synchronously before cut opens
        window.dispatchEvent(new Event("scroll"));
      };

      if (!isMotionOk()) {
        jumpNow();
        window.requestAnimationFrame(() => delete document.documentElement.dataset.warpJump);
        return;
      }

      const meta = SECTOR_META[id] ?? { label: id.toUpperCase(), fx: "warp" };
      const leavingHero = window.scrollY < 48 && id !== "hero";
      const leadMs = leavingHero ? 280 : 0;
      warpingRef.current = true;
      stepLockRef.current = 0;
      // Hard stop: optional hero globe zoom-in + 540ms cut + arrival hold so every entrance plays out
      wheelLockUntilRef.current = performance.now() + leadMs + (compact ? 1150 : 1500);
      setMobileNavOpen(false);

      const startCut = () => {
        stepLockRef.current = 0;
        setWarp(meta);
        window.setTimeout(jumpNow, 190);
        window.setTimeout(() => {
          // Keep warpJump active through the whole cut so ScrollEngine snaps --p cleanly with zero race
          delete document.documentElement.dataset.warpJump;
          delete document.documentElement.dataset.heroPortal;
          document.getElementById("hero")?.classList.remove("is-exiting");
          if (id === "hero") heroProgressRef.current = 0;
          setWarp(null);
          warpingRef.current = false;
        }, 540);
      };

      if (leavingHero) {
        // Trigger both 3D globe portal zoom-in AND CSS shutters/content exit on every viewport
        document.documentElement.dataset.heroPortal = "1";
        document.getElementById("hero")?.classList.add("is-exiting");
        heroProgressRef.current = 1;
        window.setTimeout(startCut, leadMs);
      } else {
        startCut();
      }
    };

    const stepOrCut = (dir: 1 | -1) => {
      const { curIdx, curId, curEl, rect, vh, y } = getSectorContext();
      if (!curEl || !rect) return;
      const compact = window.innerWidth < 1024;

      // Inside #education (04 // Field Archive): flip smoothly between Logs (0) & Certifications (1)
      if (curId === "education") {
        const now = performance.now();
        if (now < stepLockRef.current) return;
        const nextTab = archiveTabRef.current + dir;
        if (nextTab >= 0 && nextTab <= 1) {
          stepLockRef.current = now + 520;
          archiveTabRef.current = nextTab;
          setArchiveTab(nextTab);
          if (Math.abs(rect.top) > (window.innerWidth < 768 ? 48 : 16)) {
            window.scrollTo({
              top: rect.top + y,
              behavior: compact && window.innerWidth >= 768 ? "instant" : "smooth",
            });
          }
          return;
        }
      }

      // Inside multi-stop decks (#skills & #projects): stop cleanly on every card/slide
      if (curId === "skills" || curId === "projects") {
        const count = curId === "skills" ? SKILLS.length : MISSIONS.length;
        const now = performance.now();
        if (now < stepLockRef.current) return;

        if (compact) {
          const curStep = curId === "skills" ? skillIdxRef.current : missionIdxRef.current;
          const nextStep = curStep + dir;
          if (nextStep >= 0 && nextStep < count) {
            stepLockRef.current = now + 420;
            if (curId === "skills") {
              skillIdxRef.current = nextStep;
              setSkillIdx(nextStep);
            } else {
              missionIdxRef.current = nextStep;
              setMissionIdx(nextStep);
            }
            if (Math.abs(rect.top) > (window.innerWidth < 768 ? 48 : 16)) {
              window.scrollTo({
                top: rect.top + y,
                behavior: compact && window.innerWidth >= 768 ? "instant" : "smooth",
              });
            }
            return;
          }
        } else {
          const maxScroll = Math.max(curEl.offsetHeight - vh, 1);
          const rawP = Math.max(0, Math.min(1, -rect.top / maxScroll));
          const curStep =
            curId === "skills"
              ? Math.round(rawP * (count - 1))
              : Math.min(count - 1, Math.floor(rawP * count));
          const nextStep = curStep + dir;

          if (nextStep >= 0 && nextStep < count) {
            stepLockRef.current = now + 780;
            const ratio =
              curId === "skills" ? nextStep / (count - 1) : (nextStep + 0.5) / count;
            const stageTop = rect.top + y;
            if (curId === "skills") {
              skillIdxRef.current = nextStep;
              setSkillIdx(nextStep);
            } else {
              missionIdxRef.current = nextStep;
              setMissionIdx(nextStep);
            }
            window.scrollTo({ top: stageTop + maxScroll * ratio, behavior: "smooth" });
            return;
          }

          // Check true scroll position (rawP) so inertia lag never traps or drops reverse scroll
          const exitDown = curId === "skills" ? 0.92 : 0.86;
          const exitUp = curId === "skills" ? 0.08 : 0.14;
          if ((dir === 1 && rawP < exitDown) || (dir === -1 && rawP > exitUp)) {
            return;
          }
        }
      }

      const nextIdx = curIdx + dir;
      if (nextIdx >= 0 && nextIdx < SECTOR_ORDER.length) {
        triggerSectorCut(SECTOR_ORDER[nextIdx], dir === -1);
      }
    };

    // Edge-aware touch guard: lets tall sections scroll internally on small phones,
    // while every viewport-fitting sector & deck edge fires the full cut animation + stop
    const canTouchStepOrCut = (dir: 1 | -1) => {
      const { curIdx, curEl, rect, vh } = getSectorContext();
      if (!curEl || !rect) return false;
      if (dir === 1 && curIdx === SECTOR_ORDER.length - 1) return false;
      if (dir === -1 && curIdx === 0) return false;
      if (window.innerWidth >= 1024) return true;
      return (
        curEl.offsetHeight <= vh + 28 ||
        (dir === 1 ? rect.bottom <= vh + 28 : rect.top >= -28)
      );
    };

    const onDocClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const anchor = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute("href") ?? "";
      if (href.length < 2) return;
      const id = href.slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      // Phones (< 768px) use native smooth anchor scrolling — zero blackout curtain wipes
      if (window.innerWidth < 768) {
        setMobileNavOpen(false);
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      triggerSectorCut(id);
    };

    let lastWheelAt = 0;
    let wheelConsumed = false;
    let lastWheelDir = 0;

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || !isDesktop()) return;
      const ta = (e.target as HTMLElement | null)?.closest("textarea");
      if (ta && ta.scrollHeight > ta.clientHeight) return;

      // Always cancel native scroll so gentle trackpad events never drift between sectors
      e.preventDefault();

      const now = performance.now();
      const gap = now - lastWheelAt;
      lastWheelAt = now;
      if (gap >= 180) wheelConsumed = false;

      if (Math.abs(e.deltaY) < 18) return;
      const dir: 1 | -1 = e.deltaY > 0 ? 1 : -1;
      if (warpingRef.current || now < wheelLockUntilRef.current) return;
      // One physical flick / momentum tail = at most ONE stage or slide
      if (wheelConsumed && gap < 180 && dir === lastWheelDir) return;

      wheelConsumed = true;
      lastWheelDir = dir;
      stepOrCut(dir);
    };

    let touchStartX = 0;
    let touchStartY = 0;
    let touchStartScrollY = 0;
    let touchActive = false;
    let touchTriggered = false;
    let touchCurIdx = 0;
    let touchFits = false;
    let touchAtTop = false;
    let touchAtBottom = false;
    let touchAxis: "none" | "x" | "y" = "none";
    let touchWatchUntil = 0;

    // Snapshot sector edge at touchstart so the VERY FIRST touchmove can preventDefault
    // before iPadOS Safari commits the gesture to native compositor scroll
    const canStartTouchCut = (dir: 1 | -1) => {
      if (dir === 1 && touchCurIdx === SECTOR_ORDER.length - 1) return false;
      if (dir === -1 && touchCurIdx === 0) return false;
      if (window.innerWidth >= 1024) return true;
      return touchFits || (dir === 1 ? touchAtBottom : touchAtTop);
    };

    const onTouchStart = (e: TouchEvent) => {
      // Phones (< 768px) use 100% native vertical scrolling; tablet portrait (768–1023px) keeps cuts
      if (window.innerWidth < 768 || !isMotionOk() || e.touches.length !== 1) {
        touchActive = false;
        touchWatchUntil = 0;
        return;
      }
      const el = e.target as HTMLElement | null;
      if (el?.closest("input, textarea, select, [contenteditable]")) {
        touchActive = false;
        touchWatchUntil = 0;
        return;
      }
      const ctx = getSectorContext();
      touchCurIdx = ctx.curIdx;
      touchFits = ctx.curEl ? ctx.curEl.offsetHeight <= ctx.vh + 48 : false;
      touchAtTop = ctx.rect ? ctx.rect.top >= -56 : false;
      touchAtBottom = ctx.rect ? ctx.rect.bottom <= ctx.vh + 56 : false;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      touchStartScrollY = window.scrollY;
      touchAxis = "none";
      touchTriggered = false;
      touchActive = true;
      touchWatchUntil = 0;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!isMotionOk()) return;
      if (warpingRef.current || performance.now() < wheelLockUntilRef.current) {
        if (e.cancelable) e.preventDefault();
        return;
      }
      if (!touchActive || e.touches.length !== 1) return;
      const dx = touchStartX - e.touches[0].clientX;
      const dy = touchStartY - e.touches[0].clientY;
      if (touchAxis === "none") {
        // Lock the very first move on viewport-fitting sectors & iPad landscape before WebKit
        // commits the gesture to native compositor scroll
        if ((window.innerWidth >= 1024 || touchFits) && e.cancelable) {
          e.preventDefault();
        }
        if (Math.abs(dx) < 3 && Math.abs(dy) < 3) return;
        touchAxis = Math.abs(dx) > Math.abs(dy) * 1.1 ? "x" : "y";
      }
      if (touchAxis === "x") return;
      const dir: 1 | -1 = dy > 0 ? 1 : -1;
      if (canStartTouchCut(dir)) {
        if (e.cancelable) e.preventDefault();
        // Fire the cut immediately once the swipe intent is clear so Safari can't swallow touchend
        if (!touchTriggered && Math.abs(dy) >= 34) {
          touchTriggered = true;
          touchActive = false;
          stepOrCut(dir);
        }
      } else if (window.innerWidth < 1024) {
        // Tall section on iPad portrait: let it scroll internally, but catch momentum crossing out
        touchWatchUntil = performance.now() + 1400;
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (!touchActive) return;
      touchActive = false;
      if (touchTriggered || !isMotionOk() || touchAxis !== "y" || e.changedTouches.length === 0) return;
      const t = e.changedTouches[0];
      const dx = touchStartX - t.clientX;
      const dy = touchStartY - t.clientY;
      if (Math.abs(dy) < 34 || Math.abs(dx) > Math.abs(dy) * 1.15) return;
      if (warpingRef.current || performance.now() < wheelLockUntilRef.current) return;
      const dir: 1 | -1 = dy > 0 ? 1 : -1;
      if (!canStartTouchCut(dir) && !canTouchStepOrCut(dir)) return;
      stepOrCut(dir);
    };

    const onTouchScrollGuard = () => {
      // Keep momentum-crossing hijack on iPad portrait (768–1023px) only;
      // on phones (< 768px), mid-fling instant scrollTo causes visible jumping.
      if (touchWatchUntil <= 0 || window.innerWidth < 768 || window.innerWidth >= 1024) return;
      const now = performance.now();
      if (now > touchWatchUntil) {
        touchWatchUntil = 0;
        return;
      }
      if (warpingRef.current || now < wheelLockUntilRef.current) return;
      const { curIdx } = getSectorContext();
      if (curIdx === touchCurIdx) return;
      touchWatchUntil = 0;
      const dir: 1 | -1 = window.scrollY >= touchStartScrollY ? 1 : -1;
      const nextIdx = Math.max(0, Math.min(SECTOR_ORDER.length - 1, touchCurIdx + dir));
      triggerSectorCut(SECTOR_ORDER[nextIdx], dir === -1);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || !isDesktop()) return;
      const el = e.target as HTMLElement | null;
      const tag = el?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || el?.isContentEditable) return;

      if (e.key === "Home" || e.key === "End") {
        e.preventDefault();
        if (e.repeat || warpingRef.current || performance.now() < wheelLockUntilRef.current) return;
        triggerSectorCut(e.key === "Home" ? SECTOR_ORDER[0] : SECTOR_ORDER[SECTOR_ORDER.length - 1]);
        return;
      }

      const dir: 1 | -1 | 0 =
        e.key === "ArrowDown" || e.key === "PageDown"
          ? 1
          : e.key === "ArrowUp" || e.key === "PageUp"
            ? -1
            : e.key === " "
              ? e.shiftKey
                ? -1
                : 1
              : 0;
      if (!dir) return;

      e.preventDefault();
      if (e.repeat || warpingRef.current || performance.now() < wheelLockUntilRef.current) return;
      stepOrCut(dir);
    };

    document.addEventListener("click", onDocClick);
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("scroll", onTouchScrollGuard, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", onDocClick);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("scroll", onTouchScrollGuard);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <>
      <LoadingScreen />
      <div
        className={`warp-top${warp ? ` is-active warp-fx--${warp.fx}` : ""}`}
        aria-hidden="true"
      >
        {warp && <span className="warp-top__label">{warp.label}</span>}
      </div>
      {SHOW_RIVU && <RivuCompanion />}
      <ScrollEngine
        heroProgressRef={heroProgressRef}
        onActiveSection={setActiveSection}
        onMissionStep={setMissionIdx}
        missionCount={MISSIONS.length}
        onSkillStep={setSkillIdx}
        skillCount={SKILLS.length}
      />

      {/* ━━━━━━━━━━━ FIXED HUD NAVBAR ━━━━━━━━━━━ */}
      <header>
        <nav
          className={`hud-nav${activeSection !== "hero" ? " hud-nav--hidden" : ""}`}
          aria-label="Primary navigation"
        >
          <div className="wrap hud-nav__inner">
            <a href="#hero" className="hud-brand" aria-label="Subarno Mondal Home">
              <span className="hud-brand__dot" aria-hidden="true" />
              SUBARNO<span className="hud-brand__sep">{"//"}</span>M
            </a>

            <ul className={`hud-links ${mobileNavOpen ? "open" : ""}`} role="list">
              {CHAPTERS.slice(1).map((c) => (
                <li key={c.id}>
                  <a
                    href={`#${c.id}`}
                    className={activeSection === c.id ? "is-active" : ""}
                    onClick={() => setMobileNavOpen(false)}
                  >
                    {c.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  className={`hud-cta resume-hold${holdingBtn === "nav" ? " is-holding" : ""}`}
                  title="Click for PDF · Hold 1s for Word (.docx)"
                  aria-label="Download Subarno Mondal's resume (PDF, hold 1s for Word DOCX)"
                  onPointerDown={(e) => startResumeHold("nav", e)}
                  onPointerUp={clearResumeHold}
                  onPointerLeave={clearResumeHold}
                  onPointerCancel={clearResumeHold}
                  onContextMenu={(e) => e.preventDefault()}
                  onClick={() => handleResumeClick("nav")}
                >
                  {docxFlash === "nav" ? "DOCX" : "Resume"}
                  <DownloadArrowIcon size={13} />
                </button>
              </li>
            </ul>

            <button
              type="button"
              className="hud-mobile-toggle"
              onClick={() => setMobileNavOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileNavOpen}
            >
              {mobileNavOpen ? "CLOSE ✕" : "MENU ☰"}
            </button>
          </div>
          <div className="hud-progress-bar" aria-hidden="true" />
        </nav>
      </header>

      {/* ━━━━━━━━━━━ RIGHT-EDGE CHAPTER RAIL / ROTARY ARC DIAL ━━━━━━━━━━━ */}
      <ChapterDial chapters={CHAPTERS} activeSection={activeSection} />

      {/* ━━━━━━━━━━━ MOBILE THUMB HUD BAR ━━━━━━━━━━━ */}
      <nav className="mobile-hud" aria-label="Mobile section navigation">
        {CHAPTERS.map((c) => (
          <a
            key={c.id}
            href={`#${c.id}`}
            className={`mobile-hud__btn ${activeSection === c.id ? "is-active" : ""}`}
            aria-label={`Jump to ${c.label}`}
          >
            {c.code}
          </a>
        ))}
        <span className="mobile-hud__pct" data-scroll-pct>00%</span>
      </nav>

      <main id="main-content">
        {/* ━━━━━━━━━━━ CHAPTER 00 — PINNED HERO ZOOM-PORTAL ━━━━━━━━━━━ */}
        <section
          className="hero-stage"
          id="hero"
          data-scroll-stage="hero"
          data-scroll-mode="pin"
          aria-labelledby="hero-heading"
        >
          <div className="hero-pin">
            <div className="hero-bg-wrap" aria-hidden="true">
              <HeroCitySvg />
            </div>

            <div className="hero-vignette" aria-hidden="true" />
            <div className="hero-grid-layer grid-texture" aria-hidden="true" />
            <HeroScene scrollProgressRef={heroProgressRef} />

            <div className="hero-watermark" aria-hidden="true">
              SUBARNO · AI/ML · SUBARNO
            </div>

            <div className="hero-shutter hero-shutter--left" aria-hidden="true" />
            <div className="hero-shutter hero-shutter--right" aria-hidden="true" />

            <div className="hero-mid-stamp" aria-hidden="true">
              <span>{"ENTERING // DOSSIER 01"}</span>
            </div>

            <div className="wrap hero-content-wrap">
              <div className="hero-content">
                <div className="hero-status" role="status">
                  <span className="hero-status__dot" aria-hidden="true" />
                  AKA {PROFILE.nickname} · Open to opportunities · 2027 Batch
                </div>

                <h1 className="hero-title" id="hero-heading">
                  {PROFILE.firstName}
                  <span className="hero-title__accent">{PROFILE.lastName}</span>
                </h1>

                <div className="hero-role-strip">
                  <span>{PROFILE.role}</span>
                </div>

                <p className="hero-tagline">
                  <TypeWriter text={PROFILE.tagline} speed={16} delay={1100} />
                </p>

                <div className="hero-actions">
                  <button
                    type="button"
                    className={`btn-volt resume-hold${holdingBtn === "hero" ? " is-holding" : ""}`}
                    id="btn-resume"
                    title="Click for PDF · Hold 1s for Word (.docx)"
                    aria-label="Download Subarno Mondal's resume (PDF, hold 1s for Word DOCX)"
                    onPointerDown={(e) => startResumeHold("hero", e)}
                    onPointerUp={clearResumeHold}
                    onPointerLeave={clearResumeHold}
                    onPointerCancel={clearResumeHold}
                    onContextMenu={(e) => e.preventDefault()}
                    onClick={() => handleResumeClick("hero")}
                  >
                    {docxFlash === "hero" ? "Word (.docx)" : "Download Resume"}
                    <DownloadArrowIcon size={16} />
                  </button>
                  <a href="#contact" className="btn-outline-cyan" id="btn-contact">
                    Contact Me
                  </a>
                </div>
              </div>
            </div>

            <div className="hero-cue" aria-hidden="true">
              <span>SYSTEM ONLINE // BUILD 2026</span>
              <div className="hero-cue__meter">
                <span className="hero-cue__line" />
                <span>Scroll to dive ↓</span>
              </div>
            </div>
          </div>
        </section>

        {/* ━━━━━━━━━━━ CHAPTER 01 — DOSSIER / ABOUT ━━━━━━━━━━━ */}
        <section
          className={`dossier-section${activeSection === "about" ? " is-live" : ""}`}
          id="about"
          data-scroll-stage="dossier"
          aria-labelledby="about-heading"
        >
          <div className="dossier-radar" aria-hidden="true" />
          <div className="wrap">
            <div className="reveal">
              <p className="kicker">
                <span className="kicker__idx">01 //</span> Agent Dossier · {PROFILE.nickname}
              </p>
              <h2 className="chapter-heading" id="about-heading">
                Who <span className="chapter-heading--stroke">I Am</span>
              </h2>
            </div>

            <div className="dossier-grid">
              <TiltCard className="dossier-frame" maxTilt={8} glowColor="rgba(0, 240, 255, 0.24)">
                <div className="dossier-portrait">
                  <Image
                    src="/pfp.jpg"
                    alt="Subarno Mondal profile picture"
                    fill
                    unoptimized
                    loading="eager"
                    sizes="(max-width: 860px) 320px, 340px"
                    className="dossier-portrait__img"
                  />
                  <div className="dossier-portrait__scrim" aria-hidden="true" />
                  <div className="dossier-portrait__scan" aria-hidden="true" />
                  <span className="dossier-reticle dossier-reticle--tl" aria-hidden="true" />
                  <span className="dossier-reticle dossier-reticle--tr" aria-hidden="true" />
                  <span className="dossier-reticle dossier-reticle--bl" aria-hidden="true" />
                  <span className="dossier-reticle dossier-reticle--br" aria-hidden="true" />
                  <div className="dossier-portrait__meta">
                    <span>CSE · AI/ML</span>
                    <span>BATCH 2023—2027</span>
                  </div>
                </div>
                <div className="dossier-idbar" aria-hidden="true">
                  <span className="dossier-idbar__status">
                    <span className="dossier-idbar__dot" />
                    ACTIVE // ONLINE
                  </span>
                  <span className="dossier-eq">
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                  </span>
                </div>
              </TiltCard>

              <div className="dossier-copy">
                <h3 className="dossier-bio-head reveal">
                  <span>{ABOUT.year}</span> · {ABOUT.university}
                </h3>
                <ul className="dossier-tags reveal reveal-delay-1" aria-label="Quick profile facts" role="list">
                  <li>RIVU</li>
                  <li>IEM &apos;27</li>
                  <li>AI/ML + AGENTS</li>
                  <li className="is-hot">OPEN TO WORK</li>
                </ul>
                {ABOUT.description.map((para, i) => (
                  <p key={i} className={`dossier-para reveal reveal-delay-${i + 1}`}>
                    {para}
                  </p>
                ))}

                <dl className="telemetry-grid" aria-label="Key statistics">
                  {ABOUT.stats.map((s) => (
                    <div
                      key={s.label}
                      className="telemetry-card"
                      style={{ ["--accent" as string]: s.accent }}
                    >
                      <dd className="telemetry-card__num" style={{ marginLeft: 0 }}>
                        {s.number}
                      </dd>
                      <dt className="telemetry-card__label">{s.label}</dt>
                      <div className="telemetry-card__bar" aria-hidden="true" />
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* ━━━━━━━━━━━ CHAPTER 02 — HORIZONTAL-SCROLL ARSENAL ━━━━━━━━━━━ */}
        <section
          className={`arsenal-stage${activeSection === "skills" ? " is-live" : ""}`}
          id="skills"
          data-scroll-stage="arsenal"
          data-scroll-mode="pin"
          style={{ ["--skill-p" as string]: SKILLS.length > 1 ? skillIdx / (SKILLS.length - 1) : 1 }}
          aria-labelledby="skills-heading"
        >
          <div className="arsenal-pin">
            <div className="arsenal-bg-num" aria-hidden="true">02</div>

            <div className="wrap arsenal-head">
              <p className="kicker">
                <span className="kicker__idx">02 //</span> Technical Arsenal
              </p>
              <h2 className="chapter-heading" id="skills-heading">
                Skill <span className="chapter-heading--stroke">Loadout</span>
              </h2>
              <nav className="mission-steps arsenal-steps" aria-label="Skill loadout units">
                {SKILLS.map((cat, idx) => (
                  <button
                    key={cat.code}
                    type="button"
                    className={`mission-step-btn ${idx === skillIdx ? "is-active" : ""}`}
                    style={{ ["--step-accent" as string]: cat.accent }}
                    onClick={() => jumpToSkill(idx)}
                    aria-current={idx === skillIdx ? "step" : undefined}
                  >
                    <span className="mission-step-btn__dot" aria-hidden="true" />
                    <span>{cat.code}</span>
                  </button>
                ))}
              </nav>
            </div>

            <div
              className="arsenal-viewport"
              onTouchStart={onDeckTouchStart}
              onTouchEnd={onSkillTouchEnd}
            >
              <div className="arsenal-track" data-h-track>
                {SKILLS.map((cat, idx) => {
                  const Emblem = cat.emblem;
                  return (
                    <div
                      key={cat.code}
                      className={`arsenal-slide${idx === skillIdx ? " is-active" : ""}`}
                      data-h-card
                    >
                      <TiltCard
                        className="arsenal-card"
                        maxTilt={6}
                        glowColor={cat.glow}
                      >
                        <div
                          role="region"
                          aria-label={cat.title}
                          style={{ ["--card-accent" as string]: cat.accent }}
                        >
                          <div className="arsenal-card__ghost" aria-hidden="true">
                            {cat.code}
                          </div>
                          <div className="arsenal-card__top">
                            <span className="arsenal-card__idx">UNIT // {cat.code}</span>
                            <span className="arsenal-card__emblem" aria-hidden="true">
                              <Emblem />
                            </span>
                          </div>
                          <h3 className="arsenal-card__title">{cat.title}</h3>
                          <p className="arsenal-card__desc">{cat.desc}</p>
                          <ul className="arsenal-chips" role="list">
                            {cat.skills.map((skill) => (
                              <li key={skill} className="arsenal-chip">
                                <span className="arsenal-chip__icon" aria-hidden="true">
                                  <SkillChipIcon name={skill} />
                                </span>
                                <span>{skill}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </TiltCard>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="wrap arsenal-rail-foot">
              <button
                type="button"
                className="btn-wizard-back"
                disabled={skillIdx === 0}
                onClick={() => jumpToSkill(skillIdx - 1)}
              >
                ← Prev
              </button>
              <div className="arsenal-meter">
                <div className="arsenal-meter__fill" />
              </div>
              <button
                type="button"
                className="btn-wizard-back"
                disabled={skillIdx === SKILLS.length - 1}
                onClick={() => jumpToSkill(skillIdx + 1)}
              >
                Next →
              </button>
              <span className="arsenal-rail-note" aria-hidden="true">
                0{skillIdx + 1} — 0{SKILLS.length}
              </span>
            </div>
          </div>
        </section>

        {/* ━━━━━━━━━━━ CHAPTER 03 — INTERACTIVE HOBBIES ENERGY DECK ━━━━━━━━━━━ */}
        <section
          className={`hobby-band${activeSection === "hobbies" ? " is-live" : ""}`}
          id="hobbies"
          data-scroll-stage="hobbies"
          style={{ ["--hobby-accent" as string]: activeHobby.accent }}
          aria-labelledby="hobbies-heading"
          onMouseEnter={() => setHobbyPaused(true)}
          onMouseLeave={() => setHobbyPaused(false)}
        >
          <div className="wrap hobby-inner">
            <div className="hobby-head reveal">
              <div>
                <p className="kicker">
                  <span className="kicker__idx">03 //</span> Beyond the Terminal
                </p>
                <h2 className="chapter-heading" id="hobbies-heading">
                  Hobbies &amp; <span className="chapter-heading--stroke">Fuel</span>
                </h2>
              </div>
              <div className="hobby-emblem" aria-hidden="true">
                <HobbiesEmblem />
              </div>
            </div>

            <div className="hobby-deck">
              <div className="hobby-selector" role="tablist" aria-label="Choose a hobby">
                {HOBBIES.map((h, i) => {
                  const isOn = i === hobbyIdx;
                  return (
                    <button
                      key={h.code}
                      type="button"
                      role="tab"
                      aria-selected={isOn}
                      className={`hobby-sel-btn${isOn ? " is-active" : ""}`}
                      style={{ ["--hobby-accent" as string]: h.accent }}
                      onClick={() => {
                        setHobbyPaused(true);
                        setHobbyIdx(i);
                      }}
                      onMouseEnter={() => setHobbyIdx(i)}
                    >
                      <span className="hobby-sel-btn__code">{h.code}</span>
                      <span className="hobby-sel-btn__icon" aria-hidden="true">
                        <SkillChipIcon name={h.title} />
                      </span>
                      <span className="hobby-sel-btn__text">
                        <strong>{h.title}</strong>
                        <small>{h.mood}</small>
                      </span>
                      <span className="hobby-sel-btn__arrow" aria-hidden="true">→</span>
                    </button>
                  );
                })}
              </div>

              <TiltCard
                className="hobby-arena"
                maxTilt={6}
                glowColor={activeHobby.glow}
              >
                <div
                  key={activeHobby.code}
                  className="hobby-arena__inner"
                  role="tabpanel"
                  style={{ ["--hobby-accent" as string]: activeHobby.accent }}
                >
                  <span className="hobby-arena__ghost" aria-hidden="true">
                    {activeHobby.code}
                  </span>

                  <div className="hobby-arena__orb" aria-hidden="true">
                    <span className="hobby-orb__ring hobby-orb__ring--a" />
                    <span className="hobby-orb__ring hobby-orb__ring--b" />
                    <span className="hobby-orb__core">
                      <SkillChipIcon name={activeHobby.title} />
                    </span>
                  </div>

                  <div className="hobby-arena__copy">
                    <span className="hobby-arena__tag">
                      MODE // {activeHobby.code} · {activeHobby.mood}
                    </span>
                    <h3 className="hobby-arena__title">{activeHobby.title}</h3>
                    <p className="hobby-arena__note">{activeHobby.note}</p>

                    <div className="hobby-arena__nav">
                      <button
                        type="button"
                        className="btn-wizard-back"
                        onClick={() => {
                          setHobbyPaused(true);
                          setHobbyIdx((i) => (i - 1 + HOBBIES.length) % HOBBIES.length);
                        }}
                      >
                        ← Prev
                      </button>
                      <span className="hobby-arena__count">
                        {activeHobby.code} / 0{HOBBIES.length}
                      </span>
                      <button
                        type="button"
                        className="btn-wizard-back"
                        onClick={() => {
                          setHobbyPaused(true);
                          setHobbyIdx((i) => (i + 1) % HOBBIES.length);
                        }}
                      >
                        Next →
                      </button>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </div>
          </div>
        </section>

        {/* ━━━━━━━━━━━ CHAPTER 04 — ONE-AT-A-TIME GUIDED MISSION SPOTLIGHT ━━━━━━━━━━━ */}
        <section
          className={`mission-stage${activeSection === "projects" ? " is-live" : ""}`}
          id="projects"
          data-scroll-stage="mission"
          data-scroll-mode="pin"
          style={{
            ["--mission-p" as string]:
              MISSIONS.length > 1 ? missionIdx / (MISSIONS.length - 1) : 1,
          }}
          aria-labelledby="projects-heading"
        >
          <div className="mission-pin">
            <div className="arsenal-bg-num" aria-hidden="true">04</div>

            <div className="wrap mission-spotlight-layout">
              <div
                className="mission-spotlight-col"
                onTouchStart={onDeckTouchStart}
                onTouchEnd={onMissionTouchEnd}
              >
                <div className="mission-head-compact">
                  <p className="kicker">
                    <span className="kicker__idx">04 //</span> Mission Map · 2025—2026
                  </p>
                  <h2 className="chapter-heading" id="projects-heading">
                    Field <span className="chapter-heading--stroke">Missions</span>
                  </h2>
                </div>

                <nav className="mission-steps" aria-label="Mission timeline steps">
                  {MISSIONS.map((m, idx) => (
                    <button
                      key={m.code}
                      type="button"
                      className={`mission-step-btn ${idx === missionIdx ? "is-active" : ""}`}
                      style={{ ["--step-accent" as string]: m.accent }}
                      onClick={() => jumpToMission(idx)}
                      aria-current={idx === missionIdx ? "step" : undefined}
                    >
                      <span className="mission-step-btn__dot" aria-hidden="true" />
                      <span>{m.code}</span>
                    </button>
                  ))}
                </nav>

                <TiltCard className="mission-single-card" maxTilt={3}>
                  <article
                    key={activeMission.code}
                    className="mission-single-inner"
                    style={{ ["--card-accent" as string]: activeMission.accent }}
                    aria-label={activeMission.title}
                  >
                    <div className="mission-single-visual">
                      {activeMission.isMap ? (
                        <ProjectMapSvg onJump={jumpToMission} />
                      ) : activeMission.isClassified ? (
                        <div className="mission-classified-banner" role="img" aria-label="Classified private stealth project">
                          <span className="mission-classified-banner__lock" aria-hidden="true">
                            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                              <rect x="4" y="11" width="16" height="10" rx="2" />
                              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                              <circle cx="12" cy="16" r="1.2" fill="currentColor" stroke="none" />
                            </svg>
                          </span>
                          <span className="mission-classified-banner__tag">
                            CLEARANCE // PRIVATE REPO
                          </span>
                          <p className="mission-classified-banner__big">
                            {"[ "}<span>REDACTED</span>{" ]"}
                          </p>
                        </div>
                      ) : activeMission.isEnd ? (
                        <div className="mission-end-banner">
                          <span className="mission-end-banner__tag">
                            TOUR // 0{MISSIONS.length - 1} OF 0{MISSIONS.length - 1} COMPLETE
                          </span>
                          <p className="mission-end-banner__big">
                            READY TO <span>BUILD?</span>
                          </p>
                          <div className="mission-end-banner__actions">
                            <a href="#contact" className="btn-volt">
                              Ask on WhatsApp →
                            </a>
                            <button
                              type="button"
                              className="btn-outline-cyan"
                              onClick={() => jumpToMission(0)}
                            >
                              Replay Map ↺
                            </button>
                          </div>
                        </div>
                      ) : activeMission.liveHologram ? (
                        <InterviewSimSvg />
                      ) : activeMission.code === "02" ? (
                        <ClioOrbSvg />
                      ) : activeMission.code === "03" ? (
                        <CursorPilotSvg />
                      ) : activeMission.code === "05" ? (
                        <WebBuildsSvg />
                      ) : (
                        <Image
                          src={activeMission.image!}
                          alt={activeMission.alt!}
                          fill
                          unoptimized
                          sizes="(max-width: 1023px) 100vw, 640px"
                          className="gh-card__img"
                        />
                      )}
                      <span className="gh-card__code">
                        {activeMission.isMap
                          ? "MAP // 00"
                          : activeMission.isClassified
                            ? `PVT // ${activeMission.code}`
                            : activeMission.isEnd
                              ? `OUTRO // ${activeMission.code}`
                              : `MISSION // ${activeMission.code}`}
                      </span>
                      <span className="gh-card__stars">
                        {activeMission.stars ? `★ ${activeMission.stars}` : activeMission.badge}
                      </span>
                    </div>

                    <div className="mission-tl-card__body">
                      <div className="mission-tl-card__meta">
                        <span>
                          {activeMission.isMap ? (
                            <>
                              <span className="map-desktop-copy">{activeMission.subtitle}</span>
                              <span className="map-compact-copy">Interactive Map · 5 Featured Builds</span>
                            </>
                          ) : (
                            activeMission.subtitle
                          )}
                        </span>
                        <time className="mission-stop__date">{activeMission.date}</time>
                      </div>
                      <h3 className="mission-tl-card__title">{activeMission.title}</h3>
                      <p className="mission-tl-card__desc">{activeMission.desc}</p>
                      <ul className="mission-highlights" role="list">
                        {activeMission.highlights.map((h) => (
                          <li key={h}>
                            {activeMission.isMap && h.includes("CLIO") ? (
                              <>
                                <span className="map-desktop-copy">{h}</span>
                                <span className="map-compact-copy">
                                  Or tap Next / swipe sideways to explore every build
                                </span>
                              </>
                            ) : (
                              h
                            )}
                          </li>
                        ))}
                      </ul>
                      <div className="mission-tl-card__foot">
                        <ul className="mission-tags" role="list" aria-label="Technologies used">
                          {activeMission.tags.slice(0, 4).map((t) => (
                            <li key={t}>{t}</li>
                          ))}
                        </ul>
                        <div className="gh-card__links">
                          {activeMission.github ? (
                            <a
                              href={activeMission.github}
                              className="gh-card__link"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              GitHub →
                            </a>
                          ) : (
                            <span className="gh-card__link gh-card__link--muted">
                              {activeMission.isClassified ? "Private Repo" : "Academic · Group Project"}
                            </span>
                          )}
                          {activeMission.live && (
                            <a
                              href={activeMission.live}
                              className="gh-card__link gh-card__link--live"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {activeMission.liveLabel ?? "Live ↗"}
                            </a>
                          )}
                          {activeMission.download && (
                            <a
                              href={activeMission.download}
                              className="gh-card__link gh-card__link--live"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Win .exe ↓
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                </TiltCard>

                <div className="mission-nav-bar">
                  <button
                    type="button"
                    className="btn-wizard-back"
                    disabled={missionIdx === 0}
                    onClick={() => jumpToMission(missionIdx - 1)}
                  >
                    ← Prev
                  </button>
                  <div className="arsenal-meter">
                    <div className="arsenal-meter__fill" />
                  </div>
                  <button
                    type="button"
                    className="btn-wizard-back"
                    disabled={missionIdx === MISSIONS.length - 1}
                    onClick={() => jumpToMission(missionIdx + 1)}
                  >
                    Next →
                  </button>
                </div>
              </div>
            </div>
            <VTuberScene activeIdx={missionIdx} />
          </div>
          {/* Complete SSR index of all missions for screen readers & non-JS AI agents */}
          <div className="sr-only">
            <h3>All Featured Projects</h3>
            <ul>
              {MISSIONS.filter((m) => !m.isMap && !m.isEnd).map((m) => (
                <li key={m.code}>
                  <strong>{m.title}</strong> ({m.date}) — {m.desc}{" "}
                  Tech: {m.tags.join(", ")}.
                  {m.github ? ` GitHub: ${m.github}` : ""}
                  {m.live ? ` Live: ${m.live}` : ""}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ━━━━━━━━━━━ DIAGONAL FLIP TO PAPER-LIGHT ARCHIVE ━━━━━━━━━━━ */}
        <div className="world-wedge" aria-hidden="true" />

        {/* ━━━━━━━━━━━ CHAPTER 04 — PAPER-LIGHT ARCHIVE ━━━━━━━━━━━ */}
        <section
          className={`archive-section${activeSection === "education" ? " is-live" : ""}`}
          id="education"
          data-scroll-stage="archive"
          style={{ ["--archive-p" as string]: archiveTab }}
          aria-labelledby="education-heading"
        >
          <div className="archive-halftone halftone-paper" aria-hidden="true" />
          <div className="wrap">
            <div className="archive-head-row reveal">
              <div>
                <p className="kicker kicker--dark">05 // Field Archive</p>
                <h2 className="chapter-heading chapter-heading--dark" id="education-heading">
                  {archiveTab === 0 ? "Education & Experience" : "Verified Certifications"}
                </h2>
              </div>

              <div className="archive-tabs" role="tablist" aria-label="Archive views">
                <button
                  type="button"
                  role="tab"
                  aria-selected={archiveTab === 0}
                  className={`archive-tab${archiveTab === 0 ? " is-active" : ""}`}
                  onClick={() => selectArchiveTab(0)}
                >
                  01 // Logs
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={archiveTab === 1}
                  className={`archive-tab${archiveTab === 1 ? " is-active" : ""}`}
                  onClick={() => selectArchiveTab(1)}
                >
                  02 // Certs ({String(CERTIFICATIONS.length).padStart(2, "0")})
                </button>
              </div>
            </div>

            {archiveTab === 0 ? (
              <div key="logs" className="archive-panel archive-cols" role="tabpanel">
                <div>
                  <h3 className="archive-col-head">
                    Education <span>LOG.EDU</span>
                  </h3>
                  <ol className="spine-list" aria-label="Education history">
                    {EDUCATION.map((item) => (
                      <li key={item.title} className="spine-item">
                        <time className="spine-item__date">{item.date}</time>
                        <strong className="spine-item__title">{item.title}</strong>
                        <div className="spine-item__org">{item.org}</div>
                        <p className="spine-item__desc">{item.desc}</p>
                      </li>
                    ))}
                  </ol>
                </div>

                <div>
                  <h3 className="archive-col-head">
                    Experience &amp; Honors <span>LOG.OPS</span>
                  </h3>
                  <ol className="spine-list" aria-label="Work experience and achievements">
                    {EXPERIENCE.map((item) => (
                      <li key={item.title} className="spine-item">
                        <time className="spine-item__date">{item.date}</time>
                        <strong className="spine-item__title">{item.title}</strong>
                        <div className="spine-item__org">{item.org}</div>
                        <p className="spine-item__desc">{item.desc}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            ) : (
              <div key="certs" className="archive-panel certs-block" role="tabpanel">
                <h3 className="archive-col-head" id="certifications-heading">
                  Certifications <span>{String(CERTIFICATIONS.length).padStart(2, "0")} VERIFIED</span>
                </h3>
                <ul className="certs-grid" aria-labelledby="certifications-heading" role="list">
                  {CERTIFICATIONS.map((cert, idx) => (
                    <li key={cert} className="cert-card">
                      <span className="cert-card__code">
                        CERT // {String(idx + 1).padStart(2, "0")}
                      </span>
                      <p>{cert}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="archive-foot">
              <button
                type="button"
                className="archive-nav-btn"
                disabled={archiveTab === 0}
                onClick={() => selectArchiveTab(0)}
              >
                ← Education &amp; Exp
              </button>
              <div className="archive-meter" aria-hidden="true">
                <div className="archive-meter__fill" />
              </div>
              <button
                type="button"
                className="archive-nav-btn"
                disabled={archiveTab === 1}
                onClick={() => selectArchiveTab(1)}
              >
                Certifications →
              </button>
            </div>
          </div>
          {archiveTab === 0 && (
            <div className="sr-only">
              <h3>All Verified Certifications</h3>
              <ul>
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert}>{cert}</li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* ━━━━━━━━━━━ DIAGONAL FLIP BACK TO OBSIDIAN ━━━━━━━━━━━ */}
        <div className="world-wedge world-wedge--reverse" aria-hidden="true" />

        {/* ━━━━━━━━━━━ CHAPTER 05 — UPLINK / CONTACT ━━━━━━━━━━━ */}
        <section
          className={`uplink-section${activeSection === "contact" ? " is-live" : ""}`}
          id="contact"
          data-scroll-stage="uplink"
          aria-labelledby="contact-heading"
        >
          <div className="uplink-watermark" aria-hidden="true">
            ASK // QUESTIONS // CONNECT
          </div>

          <div className="wrap">
            <div className="reveal">
              <p className="kicker">
                <span className="kicker__idx">06 //</span> Ask Questions
              </p>
              <h2 className="chapter-heading" id="contact-heading">
                Ask <span className="chapter-heading--stroke">Questions</span>
              </h2>
            </div>

            <div className="uplink-grid">
              <form
                className="uplink-form reveal"
                onSubmit={advanceOrSend}
                aria-label="Ask questions via WhatsApp"
                noValidate
              >
                <div className="wizard-header">
                  <div className="wizard-status">
                    <span className="wizard-status__dot" aria-hidden="true" />
                    <span>WHATSAPP // DIRECT</span>
                  </div>
                  <span className="wizard-count">
                    STEP {currentStep.code} / 0{ASK_STEPS.length}
                  </span>
                </div>

                <div className="wizard-segments" aria-hidden="true">
                  {ASK_STEPS.map((s, idx) => (
                    <span
                      key={s.key}
                      className={`wizard-seg ${idx <= stepIdx || formNotice?.url ? "is-lit" : ""}`}
                    />
                  ))}
                </div>

                {formNotice?.url ? (
                  <div className="wizard-step" key="sent">
                    <p className="wizard-prompt-tag">READY TO SEND</p>
                    <p className="wizard-q">Chat opened on WhatsApp!</p>
                    <p className="form-status" role="status">
                      {formNotice.text}{" "}
                      <a
                        href={formNotice.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="wizard-link"
                      >
                        Open WhatsApp ↗
                      </a>
                    </p>
                    <div className="wizard-foot">
                      <span className="wizard-hint">Prefilled with your answers</span>
                      <button type="button" className="btn-outline-cyan" onClick={resetWizard}>
                        Ask another ↺
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="wizard-step" key={currentStep.key}>
                    {(answers.name.trim() || answers.email.trim()) && stepIdx > 0 && (
                      <div className="wizard-crumbs" aria-label="Previous answers">
                        {ASK_STEPS.slice(0, stepIdx).map((prev, idx) => (
                          <button
                            key={prev.key}
                            type="button"
                            className="wizard-crumb"
                            onClick={() => {
                              setFormNotice(null);
                              setStepIdx(idx);
                            }}
                          >
                            <span>{prev.key}:</span> {answers[prev.key]}
                          </button>
                        ))}
                      </div>
                    )}

                    <label htmlFor={`ask-${currentStep.key}`} className="wizard-q">
                      {currentStep.label}
                    </label>

                    {currentStep.type === "textarea" ? (
                      <textarea
                        id={`ask-${currentStep.key}`}
                        className="wizard-input wizard-textarea"
                        name={currentStep.key}
                        value={answers[currentStep.key]}
                        onChange={(e) =>
                          setAnswers((prev) => ({ ...prev, [currentStep.key]: e.target.value }))
                        }
                        placeholder={currentStep.placeholder}
                        required
                      />
                    ) : (
                      <input
                        id={`ask-${currentStep.key}`}
                        className="wizard-input"
                        name={currentStep.key}
                        type={currentStep.type}
                        value={answers[currentStep.key]}
                        onChange={(e) =>
                          setAnswers((prev) => ({ ...prev, [currentStep.key]: e.target.value }))
                        }
                        placeholder={currentStep.placeholder}
                        autoComplete={currentStep.autoComplete}
                        required
                      />
                    )}

                    {formNotice && (
                      <p className="form-status" role="status">
                        {formNotice.text}
                      </p>
                    )}

                    <div className="wizard-foot">
                      <span className="wizard-hint">
                        {isLastStep ? "Opens WhatsApp pre-filled" : "Press Enter ↵"}
                      </span>
                      <div className="wizard-actions">
                        {stepIdx > 0 && (
                          <button
                            type="button"
                            className="btn-wizard-back"
                            onClick={() => {
                              setFormNotice(null);
                              setStepIdx((i) => i - 1);
                            }}
                          >
                            ← Back
                          </button>
                        )}
                        <button type="submit" className="btn-volt" id="btn-send">
                          {isLastStep ? "Ask on WhatsApp →" : "Next →"}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </form>

              <address className="uplink-info reveal reveal-delay-1" style={{ fontStyle: "normal" }}>
                <h3>Let&apos;s build together</h3>
                <p>
                  Open to internships and entry-level roles in AI/ML and software
                  development. Ask a question or reach out directly below.
                </p>

                <nav className="social-row" aria-label="Contact and social media links">
                  {SOCIALS.map((s) => {
                    const Icon = SOCIAL_ICONS[s.label];
                    return (
                      <a
                        key={s.label}
                        href={s.href}
                        className="social-pill"
                        target={s.external ? "_blank" : undefined}
                        rel={
                          s.external
                            ? s.isApi
                              ? "noopener noreferrer nofollow"
                              : "noopener noreferrer"
                            : s.isApi
                              ? "nofollow"
                              : undefined
                        }
                        aria-label={s.isApi ? s.label : `${s.label}: ${s.handle}`}
                        title={s.handle}
                      >
                        <span className="social-tile__icon" aria-hidden="true">
                          {Icon ? <Icon /> : null}
                        </span>
                        <span>{s.label}</span>
                      </a>
                    );
                  })}
                </nav>
              </address>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer" role="contentinfo">
        <div className="wrap site-footer__inner">
          <span>
            © {new Date().getFullYear()} {PROFILE.fullName} · Built with{" "}
            <a href="https://nextjs.org" target="_blank" rel="noopener noreferrer">
              Next.js
            </a>
          </span>
          <a href="#hero">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
