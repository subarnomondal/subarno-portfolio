"use client";

/**
 * MissionArtSvgs — Flagship animated cyberpunk HUD holograms for Field Missions 02–04.
 * Matches InterviewSimSvg's visual density, glow filters, procedural rings, and waveforms,
 * using deterministic SSR-safe rounded coordinates. Honors `prefers-reduced-motion` via `.isim-svg *`.
 */

/* ── Shared Procedural Geometry (Deterministic / SSR-Safe) ── */
const ringTicks = (cx: number, cy: number, count: number, rIn: number, rOut: number, majorEvery = 4) =>
  Array.from({ length: count }, (_, i) => {
    const a = (i * Math.PI * 2) / count - Math.PI / 2;
    const major = i % majorEvery === 0;
    const r1 = major ? rIn - 6 : rIn;
    return {
      i,
      major,
      x1: +(cx + Math.cos(a) * r1).toFixed(1),
      y1: +(cy + Math.sin(a) * r1).toFixed(1),
      x2: +(cx + Math.cos(a) * rOut).toFixed(1),
      y2: +(cy + Math.sin(a) * rOut).toFixed(1),
    };
  });

const WB_DOTS = [
  { cx: 112, cy: 132, color: "#ff2a6d", delay: "0s" },
  { cx: 126, cy: 132, color: "#d8ff2a", delay: "-0.4s" },
  { cx: 140, cy: 132, color: "#00f0ff", delay: "-0.8s" },
];
const WB_TICKS = ringTicks(400, 214, 24, 96, 106, 4);

const CLIO_EQ = Array.from({ length: 38 }, (_, i) => {
  const a = (i * Math.PI * 2) / 38 - Math.PI / 2;
  const amp = 14 + Math.abs(Math.sin(i * 0.72) * 28) + Math.abs(Math.cos(i * 1.28) * 14);
  const r1 = 90;
  return {
    i,
    x1: +(310 + Math.cos(a) * r1).toFixed(1),
    y1: +(225 + Math.sin(a) * r1).toFixed(1),
    x2: +(310 + Math.cos(a) * (r1 + amp)).toFixed(1),
    y2: +(225 + Math.sin(a) * (r1 + amp)).toFixed(1),
    color: i % 5 === 0 ? "#d8ff2a" : i % 7 === 0 ? "#ff2a6d" : "#00f0ff",
    delay: `${(-(i * 0.08) % 1.5).toFixed(2)}s`,
  };
});
const CLIO_TICKS = ringTicks(310, 225, 28, 152, 164, 4);
const CLIO_HORIZON = Array.from({ length: 18 }, (_, i) => {
  const h = 10 + Math.abs(Math.sin(i * 0.68)) * 30;
  return {
    i,
    x: 526 + i * 12,
    y1: +(346 - h).toFixed(1),
    y2: +(346 + h).toFixed(1),
    color: i % 3 === 0 ? "#d8ff2a" : i % 4 === 0 ? "#ff2a6d" : "#00f0ff",
    delay: `${(-(i * 0.11) % 1.3).toFixed(2)}s`,
  };
});

const CP_TICKS = ringTicks(222, 276, 24, 58, 68, 3);
const CP_AUDIT = Array.from({ length: 7 }, (_, i) => ({
  i,
  x: 112 + i * 38,
  color: i < 5 ? "#d8ff2a" : i === 5 ? "#00f0ff" : "#ff2a6d",
  delay: `${(-(i * 0.22) % 1.5).toFixed(2)}s`,
}));

export function WebBuildsSvg() {
  return (
    <div className="isim-stage" aria-hidden="true">
      <svg
        className="isim-svg"
        viewBox="0 0 800 450"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="wb-bg" cx="50%" cy="46%" r="68%">
            <stop offset="0%" stopColor="#1b1328" />
            <stop offset="50%" stopColor="#0c0e18" />
            <stop offset="100%" stopColor="#05060b" />
          </radialGradient>
          <radialGradient id="wb-aura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.28" />
            <stop offset="52%" stopColor="#ff2a6d" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#000" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="wb-bar" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ff2a6d" />
            <stop offset="52%" stopColor="#d8ff2a" />
            <stop offset="100%" stopColor="#00f0ff" />
          </linearGradient>
          <pattern id="wb-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M32 0H0V32" stroke="#00f0ff" strokeOpacity="0.06" strokeWidth="1" />
          </pattern>
          <filter id="wb-glow" x="-45%" y="-45%" width="190%" height="190%">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect width="800" height="450" fill="url(#wb-bg)" />
        <rect width="800" height="450" fill="url(#wb-grid)" />
        <circle cx="400" cy="218" r="220" fill="url(#wb-aura)" className="mart-breathe" />

        {/* Perspective deployment deck grid */}
        <g stroke="#00f0ff" strokeOpacity="0.12" strokeWidth="1.1">
          <line x1="0" y1="358" x2="800" y2="358" />
          <line x1="0" y1="388" x2="800" y2="388" />
          <line x1="0" y1="422" x2="800" y2="422" />
          <line x1="400" y1="292" x2="40" y2="450" />
          <line x1="400" y1="292" x2="210" y2="450" />
          <line x1="400" y1="292" x2="400" y2="450" />
          <line x1="400" y1="292" x2="590" y2="450" />
          <line x1="400" y1="292" x2="760" y2="450" />
        </g>

        {/* Faint rotating telemetry ring behind the browser stack */}
        <g className="mart-spin-orb">
          <circle cx="400" cy="214" r="142" stroke="#d8ff2a" strokeOpacity="0.16" strokeWidth="1.4" strokeDasharray="34 22" />
          {WB_TICKS.map((t) => (
            <line
              key={t.i}
              x1={t.x1}
              y1={t.y1}
              x2={t.x2}
              y2={t.y2}
              stroke={t.major ? "#00f0ff" : "#ff2a6d"}
              strokeOpacity={t.major ? 0.45 : 0.25}
              strokeWidth={t.major ? 2 : 1}
            />
          ))}
        </g>

        {/* Dashed telemetry links connecting the 3 live web panes */}
        <g stroke="#00f0ff" strokeOpacity="0.52" strokeWidth="1.6" strokeDasharray="8 7" className="isim-data-flow">
          <path d="M236 168 L280 148" />
          <path d="M520 148 L564 176" />
          <path d="M220 318 L292 342 L508 342 L580 318" />
        </g>

        {/* Back-left pane: dark editorial landing page (IronForge Gym sample) */}
        <g className="mart-lift" filter="url(#wb-glow)">
          <rect x="86" y="114" width="210" height="202" rx="8" fill="#0b0d16" stroke="#ff2a6d" strokeOpacity="0.82" strokeWidth="2" />
          <line x1="86" y1="146" x2="296" y2="146" stroke="#ff2a6d" strokeOpacity="0.35" strokeWidth="1.2" />
          {WB_DOTS.map((d) => (
            <circle key={d.cx} cx={d.cx} cy={d.cy} r="3.6" fill={d.color} className="mart-pulse" style={{ animationDelay: d.delay }} />
          ))}
          <rect x="108" y="168" width="112" height="16" rx="2" fill="#d8ff2a" fillOpacity="0.85" />
          <rect x="108" y="194" width="156" height="8" rx="2" fill="#ff2a6d" fillOpacity="0.45" />
          <rect x="108" y="210" width="132" height="8" rx="2" fill="#e2e8f0" fillOpacity="0.22" />
          <rect x="108" y="236" width="76" height="60" rx="4" fill="#171929" stroke="#ff2a6d" strokeOpacity="0.55" strokeWidth="1.2" />
          <rect x="194" y="236" width="76" height="60" rx="4" fill="#171929" stroke="#00f0ff" strokeOpacity="0.4" strokeWidth="1.2" />
          <rect x="118" y="274" width="56" height="10" rx="2" fill="#d8ff2a" fillOpacity="0.7" />
        </g>

        {/* Back-right pane: responsive mobile/UI card grid */}
        <g className="mart-lift" style={{ animationDelay: "-1.6s" }} filter="url(#wb-glow)">
          <rect x="526" y="128" width="188" height="202" rx="8" fill="#0b0d16" stroke="#00f0ff" strokeOpacity="0.82" strokeWidth="2" />
          <line x1="526" y1="158" x2="714" y2="158" stroke="#00f0ff" strokeOpacity="0.35" strokeWidth="1.2" />
          <circle cx="548" cy="143" r="3.4" fill="#00f0ff" />
          <circle cx="561" cy="143" r="3.4" fill="#d8ff2a" />
          <rect x="548" y="178" width="66" height="58" rx="4" fill="#121827" stroke="#00f0ff" strokeOpacity="0.55" strokeWidth="1.2" />
          <rect x="626" y="178" width="66" height="58" rx="4" fill="#121827" stroke="#d8ff2a" strokeOpacity="0.55" strokeWidth="1.2" />
          <rect x="548" y="248" width="144" height="30" rx="4" fill="#121827" stroke="#ff2a6d" strokeOpacity="0.55" strokeWidth="1.2" />
          <rect x="560" y="259" width="84" height="8" rx="2" fill="#d8ff2a" fillOpacity="0.65" />
          <rect x="548" y="290" width="94" height="10" rx="2" fill="#00f0ff" fillOpacity="0.35" />
        </g>

        {/* Center hero browser window: this interactive 3D portfolio */}
        <g className="mart-lift" filter="url(#wb-glow)">
          <rect x="248" y="72" width="304" height="266" rx="10" fill="#080b14" stroke="#d8ff2a" strokeWidth="2.4" />
          <rect x="248" y="72" width="304" height="34" rx="10" fill="#111728" />
          <rect x="248" y="96" width="304" height="10" fill="#111728" />
          <line x1="248" y1="106" x2="552" y2="106" stroke="url(#wb-bar)" strokeWidth="2.2" />
          <circle cx="270" cy="89" r="4.2" fill="#ff2a6d" />
          <circle cx="286" cy="89" r="4.2" fill="#d8ff2a" />
          <circle cx="302" cy="89" r="4.2" fill="#00f0ff" />
          <rect x="322" y="81" width="150" height="16" rx="4" fill="#080b14" stroke="#00f0ff" strokeOpacity="0.38" strokeWidth="1" />
          <rect x="334" y="87" width="82" height="4" rx="2" fill="#00f0ff" fillOpacity="0.65" />

          {/* Wireframe 3D globe core inside hero viewport */}
          <circle cx="400" cy="204" r="56" stroke="#00f0ff" strokeOpacity="0.72" strokeWidth="1.8" />
          <ellipse cx="400" cy="204" rx="56" ry="22" stroke="#d8ff2a" strokeOpacity="0.65" strokeWidth="1.5" className="mart-spin-orb" />
          <ellipse cx="400" cy="204" rx="22" ry="56" stroke="#ff2a6d" strokeOpacity="0.58" strokeWidth="1.4" />
          <circle cx="400" cy="204" r="8" fill="#d8ff2a" className="mart-pulse" />

          {/* Crisp UI headline & CTA bars */}
          <rect x="274" y="130" width="96" height="12" rx="2" fill="#d8ff2a" fillOpacity="0.9" />
          <rect x="274" y="150" width="66" height="7" rx="2" fill="#e2e8f0" fillOpacity="0.35" />
          <rect x="274" y="280" width="108" height="28" rx="4" fill="#d8ff2a" fillOpacity="0.88" />
          <rect x="394" y="280" width="132" height="28" rx="4" fill="#0c1220" stroke="#00f0ff" strokeWidth="1.5" />
          <rect x="292" y="291" width="72" height="6" rx="2" fill="#080b14" />
          <rect x="416" y="291" width="88" height="6" rx="2" fill="#00f0ff" fillOpacity="0.8" />
        </g>

        {/* Bottom live deploy status pill */}
        <g>
          <rect x="294" y="370" width="212" height="30" rx="15" fill="#0a0e19" stroke="#00f0ff" strokeOpacity="0.6" strokeWidth="1.5" />
          <circle cx="316" cy="385" r="4.5" fill="#d8ff2a" className="mart-ripple" />
          <circle cx="316" cy="385" r="4" fill="#d8ff2a" />
          <text
            x="332"
            y="389"
            fill="#e8f4ff"
            fontSize="11"
            fontWeight="700"
            fontFamily="var(--font-mono)"
            letterSpacing="1.6"
          >
            DEPLOYED // VERCEL
          </text>
        </g>

        <rect x="0" y="0" width="800" height="3" fill="#00f0ff" fillOpacity="0.68" className="isim-scanner" />
        <path d="M24 54V24H54M746 24H776V54M776 396V426H746M54 426H24V396" stroke="#ff2a6d" strokeWidth="2.5" className="isim-brackets" />
      </svg>
    </div>
  );
}

export function ClioOrbSvg() {
  return (
    <div className="isim-stage" aria-hidden="true">
      <svg
        className="isim-svg"
        viewBox="0 0 800 450"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="clio-bg2" cx="38%" cy="50%" r="68%">
            <stop offset="0%" stopColor="#10324d" />
            <stop offset="50%" stopColor="#09101d" />
            <stop offset="100%" stopColor="#04060b" />
          </radialGradient>
          <radialGradient id="clio-orb2" cx="44%" cy="40%" r="54%">
            <stop offset="0%" stopColor="#d8ff2a" stopOpacity="0.98" />
            <stop offset="36%" stopColor="#00f0ff" stopOpacity="0.78" />
            <stop offset="72%" stopColor="#ff2a6d" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#00f0ff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="clio-rib" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.15" />
            <stop offset="45%" stopColor="#00f0ff" stopOpacity="0.95" />
            <stop offset="75%" stopColor="#d8ff2a" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#ff2a6d" stopOpacity="0.88" />
          </linearGradient>
          <pattern id="clio-grid2" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M32 0H0V32" stroke="#00f0ff" strokeOpacity="0.065" strokeWidth="1" />
          </pattern>
          <filter id="clio-glow" x="-45%" y="-45%" width="190%" height="190%">
            <feGaussianBlur stdDeviation="3.2" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect width="800" height="450" fill="url(#clio-bg2)" />
        <rect width="800" height="450" fill="url(#clio-grid2)" />
        <polygon points="40,0 240,0 520,450 320,450" fill="#00f0ff" fillOpacity="0.045" className="mart-drift-x" />
        <line x1="0" y1="225" x2="800" y2="225" stroke="#00f0ff" strokeOpacity="0.14" strokeDasharray="6 8" />

        {/* Triple flowing voice ribbons bridging Orb -> Hologram Panes */}
        <g filter="url(#clio-glow)">
          <path d="M310 225 C400 130 470 310 560 156 C630 100 700 185 770 150" stroke="url(#clio-rib)" strokeWidth="2.8" className="isim-wave-a" />
          <path d="M310 225 C390 310 470 120 560 224 C640 280 700 190 770 232" stroke="#00f0ff" strokeOpacity="0.65" strokeWidth="1.9" className="isim-wave-b" />
          <path d="M310 225 C410 180 480 265 560 195 C640 160 710 245 770 205" stroke="#ff2a6d" strokeOpacity="0.58" strokeWidth="1.5" strokeDasharray="10 8" className="isim-data-flow" />
        </g>

        {/* 38-bar radial FFT spectrum around voice orb */}
        <g strokeLinecap="round" filter="url(#clio-glow)">
          {CLIO_EQ.map((b) => (
            <line
              key={b.i}
              x1={b.x1}
              y1={b.y1}
              x2={b.x2}
              y2={b.y2}
              stroke={b.color}
              strokeWidth="3"
              className="ns-eq-bar"
              style={{ animationDelay: b.delay }}
            />
          ))}
        </g>

        {/* Outer compass ticks & 3 counter-rotating acoustic orbital rings */}
        <g className="mart-spin-clio">
          <circle cx="310" cy="225" r="172" stroke="#00f0ff" strokeOpacity="0.2" strokeWidth="1.4" strokeDasharray="24 14" />
          {CLIO_TICKS.map((t) => (
            <line
              key={t.i}
              x1={t.x1}
              y1={t.y1}
              x2={t.x2}
              y2={t.y2}
              stroke={t.major ? "#d8ff2a" : "#00f0ff"}
              strokeOpacity={t.major ? 0.9 : 0.42}
              strokeWidth={t.major ? 2.2 : 1.1}
            />
          ))}
        </g>
        <g className="mart-spin-clio-rev" filter="url(#clio-glow)">
          <circle cx="310" cy="225" r="134" stroke="#d8ff2a" strokeOpacity="0.55" strokeWidth="2.2" strokeDasharray="48 18" />
          <circle cx="310" cy="225" r="78" stroke="#ff2a6d" strokeOpacity="0.82" strokeWidth="2" strokeDasharray="18 8" />
          <circle cx="310" cy="91" r="5" fill="#d8ff2a" />
          <circle cx="444" cy="225" r="4" fill="#ff2a6d" />
        </g>

        {/* 3D breathing hologram iris core */}
        <g className="mart-breathe" filter="url(#clio-glow)">
          <circle cx="310" cy="225" r="64" fill="url(#clio-orb2)" />
          <polygon points="310,180 349,202 349,248 310,270 271,248 271,202" stroke="#d8ff2a" strokeWidth="2.2" fill="#080c15" fillOpacity="0.72" />
          <circle cx="310" cy="225" r="22" fill="#08090d" stroke="#00f0ff" strokeWidth="2.5" />
          <circle cx="310" cy="225" r="8" fill="#d8ff2a" />
        </g>

        {/* Floating right holographic telemetry & FFT deck */}
        <g>
          <rect x="514" y="76" width="236" height="128" fill="#080e1a" fillOpacity="0.82" stroke="#00f0ff" strokeWidth="1.8" />
          <line x1="514" y1="100" x2="750" y2="100" stroke="#00f0ff" strokeOpacity="0.45" />
          <circle cx="529" cy="88" r="3.5" fill="#d8ff2a" />
          <circle cx="543" cy="88" r="3.5" fill="#00f0ff" />
          <circle cx="557" cy="88" r="3.5" fill="#ff2a6d" />
          <polyline
            points="530,176 554,142 578,162 606,118 634,158 662,130 692,168 728,144"
            stroke="#00f0ff"
            strokeWidth="2.4"
            filter="url(#clio-glow)"
            className="mart-ecg"
          />
          <rect x="530" y="182" width="110" height="6" fill="#d8ff2a" className="mart-pulse" />
          <rect x="652" y="182" width="80" height="6" fill="#ff2a6d" className="mart-pulse" style={{ animationDelay: "-0.8s" }} />
        </g>

        <g>
          <rect x="514" y="294" width="236" height="96" fill="#080e1a" fillOpacity="0.82" stroke="#d8ff2a" strokeOpacity="0.7" strokeWidth="1.6" />
          <line x1="514" y1="346" x2="750" y2="346" stroke="#00f0ff" strokeOpacity="0.18" />
          {CLIO_HORIZON.map((b) => (
            <line key={b.i} x1={b.x} y1={b.y1} x2={b.x} y2={b.y2} stroke={b.color} strokeWidth="4.5" strokeLinecap="round" className="mart-eq" style={{ animationDelay: b.delay }} />
          ))}
        </g>

        {/* Left compact status node */}
        <g>
          <rect x="40" y="54" width="124" height="74" fill="#080e1a" fillOpacity="0.8" stroke="#ff2a6d" strokeOpacity="0.65" strokeWidth="1.5" />
          <rect x="54" y="70" width="76" height="7" fill="#d8ff2a" className="mart-pulse" />
          <rect x="54" y="88" width="94" height="5" fill="#00f0ff" fillOpacity="0.5" />
          <rect x="54" y="102" width="66" height="5" fill="#ff2a6d" fillOpacity="0.7" className="mart-pulse" />
        </g>

        <rect x="0" y="0" width="800" height="3" fill="#00f0ff" fillOpacity="0.72" className="isim-scanner" />
        <path d="M24 54V24H54M746 24H776V54M776 396V426H746M54 426H24V396" stroke="#00f0ff" strokeWidth="2.5" className="isim-brackets" />
      </svg>
    </div>
  );
}

export function CursorPilotSvg() {
  return (
    <div className="isim-stage" aria-hidden="true">
      <svg
        className="isim-svg"
        viewBox="0 0 800 450"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="cp-bg2" cx="60%" cy="44%" r="72%">
            <stop offset="0%" stopColor="#14233d" />
            <stop offset="52%" stopColor="#090d16" />
            <stop offset="100%" stopColor="#04060a" />
          </radialGradient>
          <radialGradient id="cp-sonar" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ff2a6d" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#ff2a6d" stopOpacity="0" />
          </radialGradient>
          <pattern id="cp-dots2" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.1" fill="#00f0ff" fillOpacity="0.16" />
          </pattern>
          <filter id="cp-glow" x="-45%" y="-45%" width="190%" height="190%">
            <feGaussianBlur stdDeviation="2.8" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect width="800" height="450" fill="url(#cp-bg2)" />
        <rect width="800" height="450" fill="url(#cp-dots2)" />

        {/* Subtle angled command backdrop grid */}
        <polygon points="0,450 280,0 380,0 100,450" fill="#d8ff2a" fillOpacity="0.03" className="mart-drift-x" />

        {/* Main Chromium + Copilot Split Browser Frame */}
        <g transform="translate(76 48)">
          <rect width="648" height="354" fill="#090f1b" fillOpacity="0.9" stroke="#00f0ff" strokeOpacity="0.72" strokeWidth="2.2" />
          <rect width="648" height="40" fill="#101829" />
          <line x1="0" y1="40" x2="648" y2="40" stroke="#00f0ff" strokeOpacity="0.55" strokeWidth="1.6" />
          <circle cx="22" cy="20" r="5" fill="#ff2a6d" />
          <circle cx="40" cy="20" r="5" fill="#d8ff2a" />
          <circle cx="58" cy="20" r="5" fill="#00f0ff" />
          <rect x="86" y="10" width="332" height="20" fill="#060a12" stroke="#00f0ff" strokeOpacity="0.35" />
          <rect x="98" y="17" width="142" height="6" fill="#d8ff2a" fillOpacity="0.65" className="mart-pulse" />

          {/* Resizable Copilot AI Sidebar */}
          <rect x="456" y="40" width="192" height="314" fill="#070b14" />
          <line x1="456" y1="40" x2="456" y2="354" stroke="#d8ff2a" strokeWidth="2.8" filter="url(#cp-glow)" />
          <rect x="476" y="64" width="118" height="11" fill="#d8ff2a" className="mart-pulse" />
          <rect x="476" y="92" width="152" height="32" fill="#10192b" stroke="#00f0ff" strokeOpacity="0.55" />
          <rect x="488" y="104" width="96" height="6" fill="#00f0ff" fillOpacity="0.8" />
          <rect x="476" y="136" width="136" height="24" fill="#141326" stroke="#ff2a6d" strokeOpacity="0.65" />
          <rect x="488" y="145" width="78" height="6" fill="#ff2a6d" className="mart-pulse" />
          <rect x="476" y="174" width="152" height="86" fill="#0d1524" stroke="#00f0ff" strokeOpacity="0.4" />
          <rect x="488" y="188" width="102" height="6" fill="#00f0ff" fillOpacity="0.75" className="mart-pulse" />
          <rect x="488" y="204" width="124" height="5" fill="#00f0ff" fillOpacity="0.38" />
          <rect x="488" y="218" width="88" height="5" fill="#d8ff2a" fillOpacity="0.85" className="mart-pulse" style={{ animationDelay: "-0.7s" }} />
          <rect x="488" y="232" width="112" height="5" fill="#ff2a6d" fillOpacity="0.6" />
          <rect x="476" y="294" width="152" height="40" fill="#06080f" stroke="#d8ff2a" strokeOpacity="0.85" strokeWidth="1.6" />
          <rect x="490" y="310" width="68" height="8" fill="#d8ff2a" fillOpacity="0.75" className="mart-pulse" />

          {/* Glowing 3-tier Live DOM Tree with animated data packets */}
          <g stroke="#00f0ff" strokeWidth="2" strokeOpacity="0.8" strokeDasharray="8 6" className="isim-data-flow" filter="url(#cp-glow)">
            <line x1="112" y1="118" x2="220" y2="96" />
            <line x1="112" y1="118" x2="220" y2="174" />
            <line x1="220" y1="96" x2="352" y2="128" />
            <line x1="220" y1="174" x2="352" y2="128" />
            <line x1="220" y1="174" x2="344" y2="238" />
            <line x1="112" y1="118" x2="146" y2="246" />
            <line x1="146" y1="246" x2="344" y2="238" />
            <line x1="220" y1="96" x2="352" y2="68" />
          </g>
          <g filter="url(#cp-glow)">
            <rect x="74" y="102" width="76" height="32" fill="#101a2e" stroke="#00f0ff" strokeWidth="2" />
            <rect x="184" y="80" width="72" height="32" fill="#101a2e" stroke="#00f0ff" strokeWidth="2" />
            <rect x="184" y="158" width="72" height="32" fill="#151f24" stroke="#d8ff2a" strokeWidth="2.4" className="mart-pulse" />
            <rect x="316" y="112" width="76" height="32" fill="#101a2e" stroke="#00f0ff" strokeWidth="2" />
            <rect x="316" y="54" width="76" height="28" fill="#101a2e" stroke="#00f0ff" strokeOpacity="0.65" strokeWidth="1.6" />
            <rect x="108" y="230" width="76" height="32" fill="#1a0d19" stroke="#ff2a6d" strokeWidth="2" className="mart-pulse" />
            <rect x="306" y="222" width="76" height="32" fill="#151f24" stroke="#d8ff2a" strokeWidth="2.4" />
          </g>

          {/* Inner node indicator pips */}
          <circle cx="92" cy="118" r="3.5" fill="#00f0ff" />
          <circle cx="202" cy="96" r="3.5" fill="#00f0ff" />
          <circle cx="202" cy="174" r="3.5" fill="#d8ff2a" />
          <circle cx="334" cy="128" r="3.5" fill="#00f0ff" />
          <circle cx="126" cy="246" r="3.5" fill="#ff2a6d" />
          <circle cx="324" cy="238" r="3.5" fill="#d8ff2a" />

          {/* 7-stage live security audit progress bar */}
          <g>
            {CP_AUDIT.map((s) => (
              <rect
                key={s.i}
                x={s.x - 76}
                y={308}
                width="30"
                height="12"
                fill={s.color}
                className="mart-pulse"
                style={{ animationDelay: s.delay }}
              />
            ))}
          </g>
        </g>

        {/* 24-tick spinning security radar scanner */}
        <g>
          <circle cx="222" cy="276" r="66" fill="url(#cp-sonar)" className="mart-breathe" />
          <g className="mart-spin-cp" filter="url(#cp-glow)">
            <circle cx="222" cy="276" r="52" stroke="#ff2a6d" strokeWidth="2" strokeDasharray="16 8" />
            <path d="M222 276 L222 224 A52 52 0 0 1 267 250 Z" fill="#ff2a6d" fillOpacity="0.28" />
            {CP_TICKS.map((t) => (
              <line
                key={t.i}
                x1={t.x1}
                y1={t.y1}
                x2={t.x2}
                y2={t.y2}
                stroke={t.major ? "#d8ff2a" : "#ff2a6d"}
                strokeOpacity={t.major ? 0.9 : 0.45}
                strokeWidth={t.major ? 2 : 1}
              />
            ))}
          </g>
        </g>

        {/* Glowing autonomous AI cursor gliding smoothly between DOM nodes */}
        <g className="mart-cursor" filter="url(#cp-glow)">
          <circle cx="0" cy="0" r="28" stroke="#d8ff2a" strokeWidth="2.2" className="mart-ripple" />
          <circle cx="0" cy="0" r="16" stroke="#00f0ff" strokeWidth="1.8" className="mart-ripple" style={{ animationDelay: "-0.75s" }} />
          <path d="M0 0L76 30L39 48L29 85L0 0Z" fill="#d8ff2a" stroke="#08090d" strokeWidth="3" strokeLinejoin="round" />
        </g>

        <rect x="0" y="0" width="800" height="3" fill="#d8ff2a" fillOpacity="0.72" className="isim-scanner" />
        <path d="M24 54V24H54M746 24H776V54M776 396V426H746M54 426H24V396" stroke="#00f0ff" strokeWidth="2.5" className="isim-brackets" />
      </svg>
    </div>
  );
}
