import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Space_Grotesk, Geist_Mono } from "next/font/google";
import "./globals.css";

// Set NEXT_PUBLIC_SITE_URL on Vercel/hosting to override without editing code
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://subarno-portfolio.vercel.app";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  style: ["normal", "italic"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#08090d",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

// Only emit verification meta tags when real tokens are supplied via env vars
const verification: Metadata["verification"] = {
  ...(process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION }
    : {}),
  ...(process.env.NEXT_PUBLIC_YANDEX_VERIFICATION
    ? { yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION }
    : {}),
  other: {
    ...(process.env.NEXT_PUBLIC_BING_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION }
      : {}),
    ...(process.env.NEXT_PUBLIC_BAIDU_VERIFICATION
      ? { "baidu-site-verification": process.env.NEXT_PUBLIC_BAIDU_VERIFICATION }
      : {}),
  },
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Subarno Mondal (Rivu) — AI/ML Engineer | IEM Kolkata",
    template: "%s | Subarno Mondal",
  },
  description:
    "Subarno 'Rivu' Mondal — AI/ML Engineer & B.Tech CSE student at IEM Kolkata. Creator of CLIO, CursorPilot & LTIMindtree 2025 Runner-Up interview AI.",
  alternates: {
    canonical: "/",
    languages: {
      "en-IN": "/",
      "en-US": "/",
      "en-GB": "/",
    },
    types: {
      "text/plain": `${SITE_URL}/llms.txt`,
    },
  },
  keywords: [
    "Subarno Mondal",
    "Subarno",
    "Rivu",
    "Rivu Mondal",
    "Rivu portfolio",
    "Rivu AI",
    "Rivu IEM",
    "Subarno Rivu",
    "Subarno Rivu Mondal",
    "Hiyoku016",
    "subarnomondal",
    "Subarno Mondal portfolio",
    "Subarno Mondal IEM Kolkata",
    "IEM Kolkata",
    "Institute of Engineering and Management",
    "IEM Kolkata AI ML",
    "CLIO",
    "CLIO VTuber AI",
    "CursorPilot",
    "CursorPilot Windows",
    "AI Browser",
    "Desktop AI Agent",
    "AI Virtual Interview Simulator",
    "IronForge Gym",
    "AI Engineer",
    "Machine Learning Engineer",
    "AI/ML Intern",
    "Deep Learning Engineer",
    "NLP Engineer",
    "Computer Vision Engineer",
    "Generative AI",
    "LLM Engineer",
    "RAG",
    "AI Agent Developer",
    "MCP Server",
    "Model Context Protocol",
    "Ollama",
    "OpenRouter",
    "ONNX",
    "WebAssembly",
    "Chrome DevTools Protocol",
    "Playwright",
    "FER-2013",
    "Software Engineer",
    "Software Developer",
    "Full Stack Developer",
    "Python",
    "Java",
    "TypeScript",
    "SQL",
    "PyTorch",
    "CNN",
    "Sentence Transformers",
    "Gemini API",
    "Next.js",
    "React",
    "Vite",
    "Node.js",
    "Express",
    "Socket.IO",
    "MongoDB",
    "Redis",
    "MySQL",
    "PWA",
    "Docker",
    "Jest",
    "GitHub Actions",
    "WebRTC",
    "Electron",
    "Three.js",
    "VRM",
    "Tailwind CSS",
    "Framer Motion",
    "3D Portfolio",
    "Interactive Portfolio",
    "B.Tech CSE",
    "2027 Batch",
    "LTIMindtree Ideathon",
    "Open to work",
  ],
  authors: [{ name: "Subarno Mondal", url: SITE_URL }],
  creator: "Subarno Mondal",
  publisher: "Subarno Mondal",
  openGraph: {
    type: "profile",
    locale: "en_IN",
    alternateLocale: ["en_US", "en_GB"],
    url: SITE_URL,
    title: "Subarno Mondal (Rivu) — AI/ML Engineer | Software Developer",
    description:
      "B.Tech CSE (AI/ML) at IEM Kolkata. Creator of CLIO, CursorPilot, AI Virtual Interview Simulator (92% alignment, LTIMindtree Runner-Up), and IronForge Gym.",
    siteName: "Subarno Mondal Portfolio",
    firstName: "Subarno",
    lastName: "Mondal",
    username: "subarnomondal",
    gender: "male",
  },
  twitter: {
    card: "summary_large_image",
    site: "@hiyoku016",
    creator: "@hiyoku016",
    title: "Subarno Mondal (Rivu) — AI/ML Engineer | Software Developer",
    description:
      "B.Tech CSE (AI/ML) at IEM Kolkata. Creator of CLIO, CursorPilot, and AI Virtual Interview Simulator. Open to internships and entry-level roles.",
  },
  applicationName: "Subarno Mondal Portfolio",
  category: "technology",
  classification: "portfolio",
  referrer: "origin-when-cross-origin",
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  ...(Object.keys(verification).some((k) => {
    const v = verification[k as keyof typeof verification];
    return typeof v === "string" || (v && typeof v === "object" && Object.keys(v).length > 0);
  })
    ? { verification }
    : {}),
};

// Linked Schema.org @graph for Google, Bing, Yandex, DuckDuckGo & AI/Agentic answer engines
const jsonLdGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Subarno Mondal",
      givenName: "Subarno",
      familyName: "Mondal",
      gender: "Male",
      alternateName: ["Rivu", "Rivu Mondal", "Subarno Rivu Mondal", "সুবর্ণ মণ্ডল", "Hiyoku016", "subarnomondal"],
      disambiguatingDescription:
        "Subarno Mondal (nickname Rivu; Bengali: সুবর্ণ মণ্ডল), male AI/ML Engineer and B.Tech CSE (AI/ML) student at IEM Kolkata, creator of CLIO and CursorPilot.",
      homeLocation: {
        "@type": "Place",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Kolkata",
          addressRegion: "West Bengal",
          addressCountry: "IN",
        },
      },
      image: `${SITE_URL}/pfp.jpg`,
      jobTitle: [
        "AI/ML Engineer",
        "Software Developer",
        "Full-Stack Developer",
        "Computer Science & Engineering Student",
      ],
      description:
        "B.Tech CSE (AI/ML) student at IEM Kolkata building multimodal AI/ML pipelines, privacy-first local desktop agents (CLIO), autonomous CDP browsers (CursorPilot), and full-stack web apps. First Runner-Up at LTIMindtree Ideathon 2025.",
      affiliation: {
        "@type": "EducationalOrganization",
        name: "Institute of Engineering and Management, Kolkata",
        url: "https://iemcal.com",
      },
      alumniOf: {
        "@type": "EducationalOrganization",
        name: "Institute of Engineering and Management, Kolkata",
      },
      url: SITE_URL,
      sameAs: [
        "https://github.com/subarnomondal",
        "https://www.linkedin.com/in/subarno-mondal-6a067228a/",
        "https://x.com/hiyoku016",
        "https://www.instagram.com/username_not_found_v.2.3/",
      ],
      knowsAbout: [
        "Artificial Intelligence",
        "Machine Learning",
        "Deep Learning",
        "Natural Language Processing",
        "Computer Vision",
        "Generative AI",
        "Retrieval-Augmented Generation (RAG)",
        "AI Agents",
        "Model Context Protocol (MCP)",
        "Large Language Models",
        "Ollama",
        "OpenRouter",
        "ONNX",
        "WebAssembly (WASM)",
        "Python",
        "Java",
        "TypeScript",
        "SQL",
        "PyTorch",
        "Node.js",
        "Express",
        "Socket.IO",
        "WebRTC",
        "Electron",
        "Chrome DevTools Protocol",
        "Playwright",
        "Three.js",
        "VRM",
        "Next.js",
        "React",
        "Vite",
        "Tailwind CSS",
        "Framer Motion",
        "Progressive Web Apps (PWA)",
        "MongoDB",
        "Redis",
        "MySQL",
        "Docker",
        "Jest",
        "GitHub Actions",
        "Cryptography",
        "Database Design",
        "Graph Theory",
        "Operating Systems",
      ],
      hasOccupation: {
        "@type": "Occupation",
        name: "AI/ML Engineer & Software Developer",
        skills:
          "Python, Java, TypeScript, SQL, PyTorch, CNN, NLP, Sentence Transformers, Gemini API, OpenRouter, Ollama, RAG, ONNX / WASM, MCP, Node.js, Express, Socket.IO, MongoDB, Redis, MySQL, React, Next.js, Vite, Tailwind CSS, PWA, Docker, Jest, GitHub Actions, WebRTC, Electron, Three.js",
      },
      award: "First Runner-Up — LTIMindtree Ideathon 2025, AI Domain",
      hasCredential: [
        "Requirement Specifications for Autonomous Systems — University of Colorado Boulder (Coursera)",
        "Applied Cryptography Specialization",
        "AI Foundations: Neural Networks — LinkedIn Learning",
        "IoT Foundations — LinkedIn Learning",
        "Operating Systems Fundamentals — LinkedIn Learning",
        "Intro to Quantum Computing — LinkedIn Learning",
        "Agile Software Development — LinkedIn Learning",
        "Database Foundations — LinkedIn Learning",
        "Intro to Telecommunications — LinkedIn Learning",
      ].map((name) => ({
        "@type": "EducationalOccupationalCredential",
        name,
        credentialCategory: "certificate",
      })),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Subarno Mondal (Rivu) Portfolio",
      alternateName: ["Rivu Portfolio", "Rivu Mondal", "Subarno Rivu Mondal"],
      url: SITE_URL,
      description:
        "Interactive portfolio of Subarno Mondal — AI/ML Engineer & B.Tech CSE student at IEM Kolkata.",
      author: { "@id": `${SITE_URL}/#person` },
      inLanguage: "en-IN",
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#webpage`,
      name: "Subarno Mondal (Rivu) — AI/ML Engineer & Software Developer Portfolio",
      url: SITE_URL,
      description:
        "Personal portfolio showcasing Subarno Mondal's flagship AI/ML, desktop agent, browser automation, and web engineering projects.",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#person` },
      mainEntity: { "@id": `${SITE_URL}/#person` },
      dateModified: new Date().toISOString(),
      inLanguage: "en-IN",
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
        ],
      },
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/#projects`,
      name: "Featured Projects by Subarno Mondal",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: {
            "@type": "SoftwareApplication",
            name: "AI Virtual Interview Simulator",
            applicationCategory: "EducationalApplication",
            description:
              "Academic group project — multimodal interview coach pairing FER-2013 CNN facial emotion detection with Sentence Transformers semantic answer scoring and hybrid rule-based + Gemini API coaching (92% evaluation alignment). First Runner-Up at LTIMindtree Ideathon 2025.",
            author: { "@id": `${SITE_URL}/#person` },
          },
        },
        {
          "@type": "ListItem",
          position: 2,
          item: {
            "@type": "SoftwareSourceCode",
            name: "CLIO",
            description:
              "Autonomous local desktop intelligence agent with a real-time Three.js 3D VRM VTuber avatar, FFT lip-sync, 7-day rolling memory, zero-GPU offline Regex privacy mode, and Playwright/yt-dlp automation.",
            programmingLanguage: ["Python", "TypeScript"],
            codeRepository: "https://github.com/subarnomondal/CLIO",
            author: { "@id": `${SITE_URL}/#person` },
          },
        },
        {
          "@type": "ListItem",
          position: 3,
          item: {
            "@type": "SoftwareSourceCode",
            name: "CursorPilot",
            description:
              "Autonomous AI Chromium browser built with Electron 35 (working Windows NSIS .exe installer on GitHub Releases) reading live DOM via Chrome DevTools Protocol (no screenshots) for QA crawls, 7-stage security audits, and stdio MCP tool use.",
            programmingLanguage: "TypeScript",
            codeRepository: "https://github.com/subarnomondal/CursorPilot",
            sameAs: "https://github.com/subarnomondal/CursorPilot/releases/latest",
            author: { "@id": `${SITE_URL}/#person` },
          },
        },
        {
          "@type": "ListItem",
          position: 4,
          item: {
            "@type": "WebApplication",
            name: "Web Builds & Client Sites",
            applicationCategory: "WebApplication",
            description:
              "Custom, responsive production websites built with Next.js, React, TypeScript, and Tailwind CSS — including IronForge Gym (https://ironforge-gym-eosin.vercel.app) and this interactive 3D Next.js 16 + Three.js portfolio.",
            url: SITE_URL,
            sameAs: [
              "https://github.com/subarnomondal/subarno-portfolio",
              "https://ironforge-gym-eosin.vercel.app",
              "https://github.com/subarnomondal/ironforge-gym",
            ],
            author: { "@id": `${SITE_URL}/#person` },
          },
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Who is Subarno Mondal (Rivu)?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Subarno Mondal (nickname: Rivu) is a 4th-year B.Tech CSE (AI/ML) student at IEM Kolkata (2023–2027 batch) and First Runner-Up at the LTIMindtree Ideathon 2025 in the AI Domain.",
          },
        },
        {
          "@type": "Question",
          name: "What roles is Subarno Mondal open to?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "He is open to internships and entry-level roles in AI/ML Engineering, Software Engineering, Data Science, Backend, and Full-Stack Development.",
          },
        },
        {
          "@type": "Question",
          name: "What are Subarno Mondal's flagship projects?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "CLIO (local Python desktop agent with 3D VRM VTuber avatar and zero-GPU privacy mode), CursorPilot (autonomous Electron 35 AI browser using CDP live DOM and MCP), AI Virtual Interview Simulator (92% alignment, LTIMindtree Runner-Up, academic group project), and Web Builds (IronForge Gym & this 3D Next.js 16 + Three.js portfolio).",
          },
        },
        {
          "@type": "Question",
          name: "What is CLIO by Subarno Mondal (Rivu)?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "CLIO (https://github.com/subarnomondal/CLIO) is an open-source local Python desktop AI agent built by Subarno Mondal (Rivu) featuring a real-time Three.js 3D VRM VTuber avatar, FFT lip-sync, 7-day rolling memory, zero-GPU offline Regex privacy mode, and Playwright/yt-dlp Windows automation.",
          },
        },
        {
          "@type": "Question",
          name: "What is CursorPilot and can I download it for Windows?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "CursorPilot (https://github.com/subarnomondal/CursorPilot) is an autonomous Electron 35 AI Chromium browser built by Subarno Mondal (Rivu) that controls the live DOM via Chrome DevTools Protocol (no screenshots) for QA crawls, 7-stage security audits, and stdio MCP tools. The latest Windows .exe installer is available at https://github.com/subarnomondal/CursorPilot/releases/latest.",
          },
        },
        {
          "@type": "Question",
          name: "How can recruiters or collaborators contact Subarno Mondal?",
          acceptedAnswer: {
            "@type": "Answer",
            text: `Fastest contact is WhatsApp or email via the direct contact section (${SITE_URL}/#contact), LinkedIn, GitHub (@subarnomondal), or X (@hiyoku016).`,
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${spaceGrotesk.variable} ${geistMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Subarno Mondal" />
        <meta name="format-detection" content="telephone=no" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="icon" type="image/png" sizes="16x16" href="/icon-16.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/icon-32.png" />
        <link rel="icon" type="image/png" sizes="48x48" href="/icon-48.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM Summary" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="LLM Full Profile" />
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
