import type { Metadata } from "next";
import { Barlow_Condensed, Space_Grotesk, Geist_Mono } from "next/font/google";
import "./globals.css";

// ── UPDATE THIS when you deploy ──────────────────────────────────────────
const SITE_URL = "https://subarnomondal.dev";
// ─────────────────────────────────────────────────────────────────────────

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

export const metadata: Metadata = {
  // ── metadataBase enables absolute URLs for OG images, canonical, etc. ──
  metadataBase: new URL(SITE_URL),

  title: {
    default: "Subarno Mondal — AI/ML Engineer | Software Developer | IEM Kolkata",
    template: "%s | Subarno Mondal",
  },
  description:
    "Portfolio of Subarno Mondal — B.Tech CSE student at IEM Kolkata specializing in AI/ML, NLP, Computer Vision, and Full-Stack Development. First Runner-Up at LTIMindtree Ideathon 2025. Open to internships and full-time roles in Software Engineering, AI Research, Data Science, and Machine Learning.",

  // ── Canonical URL (prevents duplicate-content penalty across all search engines) ──
  alternates: {
    canonical: "/",
    languages: {
      "en-IN": "/",
      "en-US": "/",
      "en-GB": "/",
    },
  },

  // ── Broad keyword coverage ──
  keywords: [
    "Subarno Mondal",
    "Subarno Mondal portfolio",
    "Subarno Mondal developer",
    "IEM Kolkata",
    "Institute of Engineering and Management",
    "AI Engineer",
    "Machine Learning Engineer",
    "ML Engineer",
    "AI/ML Intern",
    "AI Research Intern",
    "Deep Learning Engineer",
    "NLP Engineer",
    "Natural Language Processing",
    "Computer Vision Engineer",
    "Generative AI",
    "LLM Engineer",
    "Data Scientist",
    "Data Analyst",
    "Data Engineer",
    "Software Engineer",
    "Software Developer",
    "Backend Developer",
    "Full Stack Developer",
    "Frontend Developer",
    "Web Developer",
    "Research Intern",
    "Research Engineer",
    "Python",
    "Java",
    "SQL",
    "PyTorch",
    "TensorFlow",
    "CNN",
    "Sentence Transformers",
    "Gemini API",
    "Hugging Face",
    "Next.js",
    "React",
    "MySQL",
    "Git",
    "GitHub",
    "Artificial Intelligence",
    "Machine Learning",
    "Deep Learning",
    "Cryptography",
    "Database Design",
    "Internship",
    "Fresher",
    "Entry Level",
    "B.Tech CSE",
    "2027 Batch",
    "LTIMindtree",
    "Open to work",
  ],

  // ── Attribution ──
  authors: [{ name: "Subarno Mondal", url: SITE_URL }],
  creator: "Subarno Mondal",
  publisher: "Subarno Mondal",

  // ── Open Graph — works on Facebook, LinkedIn, Discord, Slack, WhatsApp, Telegram ──
  openGraph: {
    type: "profile",
    locale: "en_IN",
    alternateLocale: ["en_US", "en_GB"],
    url: SITE_URL,
    title: "Subarno Mondal — AI/ML Engineer | Software Developer",
    description:
      "B.Tech CSE student at IEM Kolkata. AI/ML, NLP, Computer Vision, Full-Stack. First Runner-Up LTIMindtree Ideathon 2025. Open to SWE, Data Science, and AI internships.",
    siteName: "Subarno Mondal Portfolio",
    firstName: "Subarno",
    lastName: "Mondal",
    username: "subarnomondal",
    gender: "male",
  },

  // ── Twitter / X Card ──
  twitter: {
    card: "summary_large_image",
    site: "@hiyoku016",
    creator: "@hiyoku016",
    title: "Subarno Mondal — AI/ML Engineer | Software Developer",
    description:
      "B.Tech CSE student at IEM Kolkata. Specialises in AI/ML, NLP, and Computer Vision. Open to internships and entry-level roles.",
  },

  // ── App / Browser-level tags ──
  // theme-color: Chrome, Edge, Safari, Samsung Internet toolbar colour
  // apple-mobile-web-app: Safari "Add to Home Screen" behaviour
  applicationName: "Subarno Mondal Portfolio",
  category: "technology",
  classification: "portfolio",
  referrer: "origin-when-cross-origin",

  // ── Robots — all search engines ──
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
    // Bing, Yahoo, DuckDuckGo (bingbot), Yandex, Baidu all respect standard directives
  },

  // ── Verification placeholders (add real tokens after deployment) ──
  verification: {
    google:  "REPLACE_WITH_GOOGLE_SEARCH_CONSOLE_TOKEN",
    yandex:  "REPLACE_WITH_YANDEX_WEBMASTER_TOKEN",
    other: {
      // Bing Webmaster Tools
      "msvalidate.01": "REPLACE_WITH_BING_WEBMASTER_TOKEN",
      // Baidu verification
      "baidu-site-verification": "REPLACE_WITH_BAIDU_TOKEN",
    },
  },
};

// ── Structured Data (JSON-LD) ─────────────────────────────────────────────
// Schema.org is read by Google, Bing, Yahoo, Yandex, DuckDuckGo, and AI engines
const jsonLdPerson = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: "Subarno Mondal",
  alternateName: "Rivu",
  jobTitle: [
    "AI/ML Engineer",
    "Software Developer",
    "Data Scientist",
    "Computer Science & Engineering Student",
  ],
  description:
    "B.Tech CSE student at IEM Kolkata specialising in Artificial Intelligence, Machine Learning, NLP, and Computer Vision. First Runner-Up at LTIMindtree Ideathon 2025. Open to internships and full-time roles in software engineering, AI/ML, and data science.",
  affiliation: {
    "@type": "EducationalOrganization",
    name: "Institute of Engineering and Management, Kolkata",
    url: "https://iemcal.com",
  },
  email: "subarnomonda042@gmail.com",
  telephone: "+91-8420224011",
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
    "Large Language Models",
    "PyTorch",
    "Python",
    "Java",
    "SQL",
    "Next.js",
    "React",
    "REST APIs",
    "Cryptography",
    "Database Design",
    "Graph Theory",
    "Agile Development",
    "Systems Analysis",
    "IoT",
    "Quantum Computing",
    "Data Science",
    "Backend Development",
    "Full Stack Development",
  ],
  hasOccupation: {
    "@type": "Occupation",
    name: "Software Engineer / AI-ML Engineer",
    occupationLocation: { "@type": "Country", name: "India" },
    skills: "Python, PyTorch, NLP, CNN, Sentence Transformers, SQL, Next.js, React, Git",
  },
  alumniOf: {
    "@type": "EducationalOrganization",
    name: "Institute of Engineering and Management, Kolkata",
  },
  award: "First Runner-Up — LTIMindtree Ideathon 2025, AI Domain",
};

// WebSite schema — enables Sitelinks Search Box on Google, Bing, and Yandex
const jsonLdWebsite = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "Subarno Mondal Portfolio",
  url: SITE_URL,
  description:
    "Portfolio of Subarno Mondal — AI/ML Engineer and B.Tech CSE student at IEM Kolkata.",
  author: { "@id": `${SITE_URL}/#person` },
  inLanguage: "en-IN",
};

// WebPage schema — helps all search engines understand the page purpose
const jsonLdWebpage = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${SITE_URL}/#webpage`,
  name: "Subarno Mondal — AI/ML Engineer & CSE Student Portfolio",
  url: SITE_URL,
  description:
    "Personal portfolio page of Subarno Mondal, showcasing AI/ML projects, technical skills, education, and contact details.",
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#person` },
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
        {/* ── Browser & search engine meta tags ── */}
        {/* Chrome, Edge, Samsung Internet — toolbar / tab colour */}
        <meta name="theme-color" content="#08090d" />
        {/* Edge / IE tile colour */}
        <meta name="msapplication-TileColor" content="#08090d" />
        <meta name="msapplication-navbutton-color" content="#08090d" />
        {/* Safari / iOS "Add to Home Screen" */}
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Subarno Mondal" />
        {/* Firefox / generic */}
        <meta name="color-scheme" content="dark" />
        {/* Format detection — prevent iOS auto-linking numbers */}
        <meta name="format-detection" content="telephone=no" />

        {/* ── JSON-LD structured data (all major search engines) ── */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdPerson) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebsite) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebpage) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
