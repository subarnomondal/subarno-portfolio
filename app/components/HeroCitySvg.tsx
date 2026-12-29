"use client";

/**
 * HeroCitySvg — Redesigned layered Neo-Tokyo / ANANTA-inspired vector metropolis.
 * Pure SVG with deterministic architectural window strips, atmospheric horizon bloom,
 * cyber-moon halo, 3-plane skyline depth, cable-stayed bridge, live elevated monorail,
 * moving glass elevator pods, geometric neon billboards, skybridges, twin shuttles,
 * curved highways, sweeping searchlights, wet reflections, and diagonal rain.
 * Zero hydration mismatch (all coordinates deterministic).
 */

interface WinBand {
  x: number;
  y: number;
  w: number;
  h: number;
  c: string;
  o: number;
}

// Deterministic pseudo-random helper for varied, realistic lit office strips
const pr = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

function makeFacade(
  bx: number,
  by: number,
  bw: number,
  bh: number,
  seed: number,
  palette: string[],
  stepY = 11,
  cols = 3
): WinBand[] {
  const bands: WinBand[] = [];
  const padX = 5;
  const usableW = Math.max(bw - padX * 2, 8);
  const gapX = 3;
  const segW = (usableW - gapX * (cols - 1)) / cols;
  let row = 0;
  for (let y = by + 10; y < by + bh - 12; y += stepY) {
    row++;
    const darkFloor = pr(seed + row * 17) < 0.22;
    if (darkFloor) continue;
    for (let col = 0; col < cols; col++) {
      const r = pr(seed + row * 31 + col * 73);
      if (r < 0.34) continue;
      const c = palette[Math.floor(pr(seed + row * 53 + col * 19) * palette.length)];
      const h = r > 0.8 ? 4.5 : 3;
      const wScale = r > 0.72 ? 1 : 0.45 + r * 0.5;
      bands.push({
        x: Math.round((bx + padX + col * (segW + gapX)) * 10) / 10,
        y,
        w: Math.round(segW * wScale * 10) / 10,
        h,
        c,
        o: Math.round((0.32 + r * 0.56) * 100) / 100,
      });
    }
  }
  return bands;
}

const WIN_COOL = ["#7be9ff", "#00f0ff", "#c8f4ff", "#88b8ff"];
const WIN_WARM = ["#d8ff2a", "#fff3a6", "#7be9ff", "#ff7aa8"];
const WIN_MIX = ["#00f0ff", "#ff2a6d", "#d8ff2a", "#b8dcff"];

const FACADE_T1 = makeFacade(892, 232, 76, 265, 11, WIN_COOL, 11, 3);
const FACADE_T2 = makeFacade(996, 118, 92, 390, 29, WIN_MIX, 10, 4);
const FACADE_T3 = makeFacade(1174, 24, 152, 510, 53, WIN_WARM, 11, 5);
const FACADE_T4 = makeFacade(1390, 12, 134, 490, 77, WIN_COOL, 12, 4);
const FACADE_T5 = makeFacade(1536, 86, 68, 420, 97, WIN_MIX, 11, 2);
const FACADE_MID = makeFacade(734, 304, 88, 195, 131, WIN_COOL, 11, 3);
const FACADE_CUBE = makeFacade(830, 412, 132, 136, 163, ["#ff2a6d", "#00f0ff", "#ffd166"], 12, 4);

const FAR_TOWERS = [
  { x: 12, y: 392, w: 30, h: 92 },
  { x: 48, y: 358, w: 36, h: 126 },
  { x: 92, y: 404, w: 26, h: 80 },
  { x: 520, y: 374, w: 34, h: 110 },
  { x: 562, y: 332, w: 44, h: 152 },
  { x: 616, y: 362, w: 32, h: 122 },
  { x: 656, y: 292, w: 48, h: 192 },
  { x: 710, y: 236, w: 54, h: 248 },
  { x: 774, y: 274, w: 42, h: 210 },
  { x: 824, y: 204, w: 58, h: 280 },
  { x: 956, y: 174, w: 46, h: 310 },
  { x: 1112, y: 146, w: 54, h: 340 },
  { x: 1336, y: 92, w: 52, h: 396 },
];

const STARS = Array.from({ length: 28 }, (_, i) => ({
  cx: Math.round(pr(i * 11 + 3) * 1580 + 10),
  cy: Math.round(pr(i * 23 + 7) * 320 + 14),
  r: Math.round((0.8 + pr(i * 37 + 1) * 1.4) * 10) / 10,
  o: Math.round((0.3 + pr(i * 41 + 5) * 0.6) * 100) / 100,
}));

const WATER_LINES = Array.from({ length: 16 }, (_, i) => ({
  x: Math.round(60 + pr(i * 19 + 4) * 760),
  y: Math.round(484 + i * 11.5),
  w: Math.round(34 + pr(i * 29 + 9) * 130),
  c: i % 4 === 0 ? "#ff2a6d" : i % 3 === 0 ? "#d8ff2a" : "#00f0ff",
  o: Math.round((0.2 + pr(i * 13) * 0.48) * 100) / 100,
}));

const RAIN_LINES = Array.from({ length: 22 }, (_, i) => {
  const x = Math.round(60 + i * 71);
  const y = Math.round(-40 + pr(i * 17 + 2) * 560);
  return { x, y, len: Math.round(90 + pr(i * 7) * 90) };
});

export default function HeroCitySvg() {
  return (
    <svg
      className="living-city"
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        {/* Dramatic midnight-to-indigo-to-cyan-magenta atmospheric sky */}
        <linearGradient id="hc-sky" x1="0" y1="0" x2="0.15" y2="1">
          <stop offset="0%" stopColor="#040610" />
          <stop offset="34%" stopColor="#0c1229" />
          <stop offset="56%" stopColor="#1b1c42" />
          <stop offset="72%" stopColor="#142d52" />
          <stop offset="100%" stopColor="#070d1c" />
        </linearGradient>

        {/* Rich horizon cyan bloom behind the bay & megastructures */}
        <radialGradient id="hc-horizon-cyan" cx="68%" cy="54%" r="44%">
          <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.34" />
          <stop offset="38%" stopColor="#2654a8" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#040610" stopOpacity="0" />
        </radialGradient>

        {/* Counter horizon magenta haze behind right towers */}
        <radialGradient id="hc-horizon-pink" cx="88%" cy="62%" r="36%">
          <stop offset="0%" stopColor="#ff2a6d" stopOpacity="0.32" />
          <stop offset="50%" stopColor="#581c52" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#040610" stopOpacity="0" />
        </radialGradient>

        {/* Cool halo around the cyber moon */}
        <radialGradient id="hc-moon-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#d8f8ff" stopOpacity="0.38" />
          <stop offset="42%" stopColor="#00f0ff" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#00f0ff" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="hc-moon-disc" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#e8fcff" stopOpacity="0.92" />
          <stop offset="60%" stopColor="#72e3ff" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#1c3563" stopOpacity="0.15" />
        </linearGradient>

        {/* Searchlight beams */}
        <linearGradient id="hc-beam" x1="0.5" y1="1" x2="0.5" y2="0">
          <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.5" />
          <stop offset="52%" stopColor="#00f0ff" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#00f0ff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="hc-beam-pink" x1="0.5" y1="1" x2="0.5" y2="0">
          <stop offset="0%" stopColor="#ff2a6d" stopOpacity="0.4" />
          <stop offset="52%" stopColor="#ff2a6d" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#ff2a6d" stopOpacity="0" />
        </linearGradient>

        {/* Bay water */}
        <linearGradient id="hc-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1b355c" />
          <stop offset="32%" stopColor="#10213d" />
          <stop offset="100%" stopColor="#050a14" />
        </linearGradient>

        {/* Architectural tower gradients (lit edge vs shadow side) */}
        <linearGradient id="hc-tower-a" x1="0" y1="0" x2="1" y2="0.9">
          <stop offset="0%" stopColor="#1d2c4a" />
          <stop offset="52%" stopColor="#0f172b" />
          <stop offset="100%" stopColor="#070b15" />
        </linearGradient>
        <linearGradient id="hc-tower-b" x1="1" y1="0" x2="0" y2="0.95">
          <stop offset="0%" stopColor="#26244f" />
          <stop offset="48%" stopColor="#111a31" />
          <stop offset="100%" stopColor="#080c17" />
        </linearGradient>
        <linearGradient id="hc-tower-hero" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1a2c4f" />
          <stop offset="45%" stopColor="#0d1629" />
          <stop offset="100%" stopColor="#140d22" />
        </linearGradient>

        {/* Atmospheric fog & depth haze */}
        <linearGradient id="hc-fog" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#4c88c4" stopOpacity="0" />
          <stop offset="50%" stopColor="#77c3f0" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#4c88c4" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="hc-haze-up" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#16355e" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#16355e" stopOpacity="0" />
        </linearGradient>

        {/* Wet rooftop foreground */}
        <linearGradient id="hc-roof" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0d1323" />
          <stop offset="55%" stopColor="#090e1a" />
          <stop offset="100%" stopColor="#04070e" />
        </linearGradient>

        {/* Wet neon puddle reflections */}
        <radialGradient id="hc-refl-coral" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ff2a6d" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#ff2a6d" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hc-refl-cyan" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#00f0ff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hc-refl-volt" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#d8ff2a" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#d8ff2a" stopOpacity="0" />
        </radialGradient>

        {/* Monorail cabin streak */}
        <linearGradient id="hc-train-glow" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#00f0ff" stopOpacity="0" />
          <stop offset="65%" stopColor="#00f0ff" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#d8ff2a" stopOpacity="1" />
        </linearGradient>

        <filter id="hc-glow" x="-45%" y="-45%" width="190%" height="190%">
          <feGaussianBlur stdDeviation="3.4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* ── LAYER 1: ATMOSPHERIC TWILIGHT SKY & STARS ── */}
      <rect width="1600" height="900" fill="url(#hc-sky)" />
      <rect width="1600" height="900" fill="url(#hc-horizon-cyan)" />
      <rect width="1600" height="900" fill="url(#hc-horizon-pink)" />

      {/* Subtle architectural cyber grid vanishing toward horizon */}
      <g stroke="#00f0ff" strokeOpacity="0.06" strokeWidth="1">
        <line x1="0" y1="180" x2="1600" y2="180" />
        <line x1="0" y1="290" x2="1600" y2="290" />
        <line x1="0" y1="390" x2="1600" y2="390" />
        <line x1="380" y1="0" x2="380" y2="480" />
        <line x1="680" y1="0" x2="680" y2="480" />
        <line x1="980" y1="0" x2="980" y2="480" />
        <line x1="1280" y1="0" x2="1280" y2="480" />
      </g>

      <g className="hc-stars" fill="#e5f8ff">
        {STARS.map((s, i) => (
          <circle
            key={i}
            cx={s.cx}
            cy={s.cy}
            r={s.r}
            opacity={s.o}
            className={i % 5 === 0 ? "hc-beacon-alt" : undefined}
          />
        ))}
      </g>

      {/* ── LAYER 2: GIANT CYBER MOON + ORBITAL RING ── */}
      <g className="hc-moon">
        <circle cx="728" cy="178" r="196" fill="url(#hc-moon-halo)" />
        <circle cx="728" cy="178" r="88" fill="url(#hc-moon-disc)" />
        {/* Stylized horizontal atmospheric cloud bands slicing moon */}
        <rect x="634" y="196" width="190" height="5" fill="#132245" fillOpacity="0.52" />
        <rect x="646" y="214" width="166" height="4" fill="#132245" fillOpacity="0.44" />
        <rect x="660" y="232" width="138" height="3.5" fill="#132245" fillOpacity="0.36" />
        {/* Diagonal crisp orbital ring */}
        <ellipse
          cx="728"
          cy="178"
          rx="132"
          ry="24"
          stroke="#00f0ff"
          strokeWidth="1.2"
          strokeOpacity="0.48"
          strokeDasharray="18 8 4 8"
          transform="rotate(-14 728 178)"
        />
      </g>

      {/* ── LAYER 3: VOLUMETRIC SEARCHLIGHTS (CYAN + CORAL) ── */}
      <g className="hc-beams-layer">
        <g className="hc-beam-1">
          <polygon points="918,490 946,490 540,0 350,0" fill="url(#hc-beam)" />
        </g>
        <g className="hc-beam-2">
          <polygon points="1032,485 1058,485 830,0 660,0" fill="url(#hc-beam-pink)" />
        </g>
        <g className="hc-beam-3">
          <polygon points="1186,475 1212,475 1120,0 950,0" fill="url(#hc-beam)" />
        </g>
        <g className="hc-beam-4">
          <polygon points="1364,470 1388,470 1560,0 1390,0" fill="url(#hc-beam)" />
        </g>
      </g>

      {/* ── LAYER 4: FAR HAZY MEGACITY SILHOUETTES ── */}
      <g fill="#122140" opacity="0.78">
        {FAR_TOWERS.map((t, i) => (
          <g key={i}>
            <rect x={t.x} y={t.y} width={t.w} height={t.h} />
            {/* Thin horizon crown highlight */}
            <line
              x1={t.x}
              y1={t.y}
              x2={t.x + t.w}
              y2={t.y}
              stroke={i % 3 === 0 ? "#00f0ff" : i % 2 === 0 ? "#ff2a6d" : "#d8ff2a"}
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
          </g>
        ))}
      </g>
      {/* Atmospheric distance haze over far towers */}
      <rect x="0" y="340" width="1600" height="150" fill="url(#hc-haze-up)" />

      {/* Twin flying shuttles at distinct altitudes */}
      <g className="hc-shuttle">
        <line x1="0" y1="226" x2="86" y2="226" stroke="#00f0ff" strokeWidth="1.8" strokeOpacity="0.72" />
        <circle cx="86" cy="226" r="2.8" fill="#d8ff2a" filter="url(#hc-glow)" />
      </g>
      <g className="hc-shuttle-low">
        <line x1="0" y1="336" x2="54" y2="336" stroke="#ff2a6d" strokeWidth="1.6" strokeOpacity="0.7" />
        <circle cx="0" cy="336" r="2.2" fill="#00f0ff" filter="url(#hc-glow)" />
      </g>

      {/* ── LAYER 5: BAY WATER + SUSPENSION BRIDGE + LIVE MONORAIL ── */}
      <rect x="0" y="472" width="1200" height="260" fill="url(#hc-water)" />

      <g className="hc-bridge">
        {/* Upper deck & glowing rail */}
        <path d="M0 462 Q325 450 720 462" stroke="#2d4c73" strokeWidth="6" />
        <path d="M0 462 Q325 450 720 462" stroke="#00f0ff" strokeOpacity="0.62" strokeWidth="1.8" />

        {/* Twin Gothic-cyber bridge pylons */}
        <g stroke="#345680" strokeWidth="7" strokeLinecap="square">
          <line x1="205" y1="354" x2="205" y2="480" />
          <line x1="232" y1="354" x2="232" y2="480" />
          <line x1="205" y1="382" x2="232" y2="382" strokeWidth="3.5" />
          <line x1="205" y1="416" x2="232" y2="416" strokeWidth="3.5" />

          <line x1="470" y1="348" x2="470" y2="480" />
          <line x1="497" y1="348" x2="497" y2="480" />
          <line x1="470" y1="378" x2="497" y2="378" strokeWidth="3.5" />
          <line x1="470" y1="412" x2="497" y2="412" strokeWidth="3.5" />
        </g>

        {/* Main cables + diagonal stay accents */}
        <path
          d="M0 448 Q106 440 218 356 Q352 462 484 350 Q602 436 728 460"
          stroke="#75bce8"
          strokeWidth="2"
          strokeOpacity="0.82"
        />
        <g stroke="#75bce8" strokeOpacity="0.35" strokeWidth="1.1">
          {[80, 125, 165, 270, 310, 350, 390, 430, 535, 578, 620, 665].map((x) => (
            <line key={x} x1={x} y1={x < 200 || x > 510 ? 412 : 418} x2={x} y2="462" />
          ))}
        </g>

        {/* Bridge deck light traffic */}
        <path
          className="hc-bridge-flow"
          d="M0 462 Q325 450 720 462"
          stroke="#d8ff2a"
          strokeWidth="2"
          strokeDasharray="12 68"
          filter="url(#hc-glow)"
        />
        <circle className="hc-beacon" cx="218" cy="350" r="3" fill="#ff2a6d" filter="url(#hc-glow)" />
        <circle className="hc-beacon-alt" cx="484" cy="344" r="3" fill="#ff2a6d" filter="url(#hc-glow)" />
      </g>

      {/* Shimmering multi-color water reflections */}
      <g className="hc-water-shimmer">
        {WATER_LINES.map((l, i) => (
          <line
            key={i}
            x1={l.x}
            y1={l.y}
            x2={l.x + l.w}
            y2={l.y}
            stroke={l.c}
            strokeOpacity={l.o}
            strokeWidth={i % 3 === 0 ? "1.8" : "1.1"}
            strokeLinecap="round"
          />
        ))}
      </g>

      {/* Drifting bay fog layers */}
      <rect className="hc-fog-1" x="-40" y="380" width="1020" height="92" fill="url(#hc-fog)" />
      <rect className="hc-fog-2" x="180" y="432" width="1060" height="72" fill="url(#hc-fog)" />

      {/* ── LAYER 6: MIDGROUND & HERO NEO-TOKYO SKYLINE ── */}
      <g className="hc-skyline">
        {/* Mid-left slender cyber tower */}
        <polygon points="728,504 734,296 792,276 822,302 822,504" fill="url(#hc-tower-b)" />
        {FACADE_MID.map((b, i) => (
          <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} fill={b.c} fillOpacity={b.o} />
        ))}
        <polyline points="734,296 792,276 822,302" stroke="#00f0ff" strokeWidth="2.2" filter="url(#hc-glow)" />
        <line x1="792" y1="276" x2="792" y2="232" stroke="#00f0ff" strokeWidth="1.6" />
        <circle className="hc-beacon" cx="792" cy="230" r="2.6" fill="#00f0ff" filter="url(#hc-glow)" />

        {/* Tower 1 — Chamfered volt-rimmed spire */}
        <polygon points="886,512 892,226 952,202 972,228 972,512" fill="url(#hc-tower-a)" />
        {FACADE_T1.map((b, i) => (
          <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} fill={b.c} fillOpacity={b.o} />
        ))}
        {/* Glass elevator shaft with moving glowing pod */}
        <line x1="900" y1="242" x2="900" y2="490" stroke="#00f0ff" strokeOpacity="0.24" strokeWidth="3" />
        <rect className="hc-elev-a" x="897.5" y="440" width="5" height="14" rx="1.5" fill="#d8ff2a" filter="url(#hc-glow)" />
        <polyline points="892,226 952,202 972,228" stroke="#d8ff2a" strokeWidth="2.4" filter="url(#hc-glow)" />
        <line x1="972" y1="228" x2="972" y2="500" stroke="#d8ff2a" strokeWidth="2" strokeOpacity="0.85" />
        <circle className="hc-beacon" cx="952" cy="198" r="2.8" fill="#d8ff2a" filter="url(#hc-glow)" />

        {/* Tower 2 — Tall neo-gothic cyan/magenta tower with twin antennae */}
        <polygon points="990,520 996,116 1052,70 1094,116 1098,520" fill="url(#hc-tower-b)" />
        {/* Stepped shoulder setback */}
        <polygon points="1052,70 1094,116 1094,164 1052,140" fill="#1b264a" opacity="0.7" />
        {FACADE_T2.map((b, i) => (
          <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} fill={b.c} fillOpacity={b.o} />
        ))}
        {/* Vertical glowing atrium spine */}
        <line x1="1034" y1="98" x2="1034" y2="480" stroke="#00f0ff" strokeWidth="2.4" filter="url(#hc-glow)" />
        <line x1="1086" y1="120" x2="1086" y2="478" stroke="#ff2a6d" strokeWidth="1.8" strokeOpacity="0.85" />
        <polyline points="996,116 1052,70 1094,116" stroke="#00f0ff" strokeWidth="2.4" filter="url(#hc-glow)" />
        {/* Twin rooftop spires */}
        <line x1="1052" y1="70" x2="1052" y2="18" stroke="#00f0ff" strokeWidth="2.2" />
        <line x1="1066" y1="88" x2="1066" y2="46" stroke="#ff2a6d" strokeWidth="1.4" />
        <circle className="hc-beacon-alt" cx="1052" cy="16" r="3.4" fill="#00f0ff" filter="url(#hc-glow)" />
        <circle className="hc-beacon" cx="1066" cy="44" r="2.2" fill="#ff2a6d" filter="url(#hc-glow)" />

        {/* Geometric holographic billboard mounted on Tower 2 */}
        <g>
          <polygon points="1008,210 1076,204 1076,246 1008,252" fill="#0a0e1d" fillOpacity="0.88" stroke="#ff2a6d" strokeWidth="1.6" filter="url(#hc-glow)" />
          <rect x="1016" y="218" width="38" height="5" fill="#ff2a6d" />
          <rect x="1016" y="228" width="52" height="3.5" fill="#00f0ff" fillOpacity="0.85" />
          <rect x="1016" y="236" width="26" height="3.5" fill="#d8ff2a" fillOpacity="0.9" />
          <circle cx="1062" cy="222" r="5" fill="none" stroke="#d8ff2a" strokeWidth="1.6" />
        </g>

        {/* Double elevated glass skybridges connecting Tower 2 & Tower 3 */}
        <g>
          <polygon points="1090,262 1184,254 1184,278 1090,286" fill="#172847" stroke="#00f0ff" strokeWidth="1.8" />
          <line x1="1094" y1="270" x2="1180" y2="262" stroke="#d8ff2a" strokeWidth="2.2" strokeDasharray="14 9" className="hc-bridge-flow" />
          <polygon points="1092,354 1182,348 1182,366 1092,372" fill="#14223d" stroke="#ff2a6d" strokeWidth="1.4" />
        </g>

        {/* Tower 3 — Hero Supertall Anchor with diagonal glass facets & neon crown */}
        <polygon points="1166,556 1178,0 1334,0 1344,556" fill="url(#hc-tower-hero)" />
        {/* Lit diagonal glass shard highlight */}
        <polygon points="1178,0 1256,0 1208,520 1166,520" fill="#233b66" fillOpacity="0.32" />
        <polygon points="1264,0 1334,0 1340,520 1296,520" fill="#00f0ff" fillOpacity="0.06" />
        {FACADE_T3.map((b, i) => (
          <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} fill={b.c} fillOpacity={b.o} />
        ))}
        {/* Vertical moving elevator light pod */}
        <line x1="1312" y1="20" x2="1312" y2="495" stroke="#ff2a6d" strokeOpacity="0.28" strokeWidth="3" />
        <rect className="hc-elev-b" x="1309.5" y="160" width="5" height="18" rx="1.5" fill="#00f0ff" filter="url(#hc-glow)" />
        {/* Bold neon edge strips */}
        <line x1="1178" y1="0" x2="1166" y2="540" stroke="#d8ff2a" strokeWidth="3.4" filter="url(#hc-glow)" />
        <line x1="1256" y1="0" x2="1244" y2="520" stroke="#00f0ff" strokeWidth="1.8" strokeOpacity="0.72" />
        <line x1="1334" y1="0" x2="1344" y2="540" stroke="#ff2a6d" strokeWidth="2.4" filter="url(#hc-glow)" />
        {/* Horizontal structural neon ribs */}
        <line x1="1174" y1="132" x2="1338" y2="126" stroke="#00f0ff" strokeWidth="2" strokeOpacity="0.72" />
        <line x1="1170" y1="308" x2="1342" y2="302" stroke="#d8ff2a" strokeWidth="2.2" strokeOpacity="0.78" />
        {/* Vertical geometric cyan billboard */}
        <g>
          <rect x="1202" y="156" width="38" height="114" fill="#07101f" fillOpacity="0.88" stroke="#00f0ff" strokeWidth="1.6" filter="url(#hc-glow)" />
          <rect x="1210" y="168" width="22" height="6" fill="#00f0ff" />
          <rect x="1210" y="182" width="22" height="22" fill="none" stroke="#d8ff2a" strokeWidth="2" />
          <circle cx="1221" cy="193" r="4" fill="#ff2a6d" />
          <rect x="1210" y="214" width="22" height="3" fill="#00f0ff" fillOpacity="0.7" />
          <rect x="1210" y="224" width="16" height="3" fill="#d8ff2a" fillOpacity="0.8" />
          <rect x="1210" y="234" width="22" height="3" fill="#ff2a6d" fillOpacity="0.75" />
          <rect x="1210" y="246" width="18" height="10" fill="#d8ff2a" />
        </g>

        {/* Tower 4 — Far-right architectural monolith with horizontal volt bands */}
        <polygon points="1384,540 1392,0 1528,0 1534,540" fill="url(#hc-tower-a)" />
        {FACADE_T4.map((b, i) => (
          <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} fill={b.c} fillOpacity={b.o} />
        ))}
        <line x1="1392" y1="0" x2="1384" y2="510" stroke="#00f0ff" strokeWidth="2.8" filter="url(#hc-glow)" />
        <line x1="1390" y1="112" x2="1528" y2="112" stroke="#d8ff2a" strokeWidth="2.8" />
        <line x1="1388" y1="226" x2="1530" y2="226" stroke="#ff2a6d" strokeWidth="2.2" />
        <line x1="1386" y1="340" x2="1532" y2="340" stroke="#00f0ff" strokeWidth="2.2" />

        {/* Far edge dark anchor */}
        <polygon points="1532,540 1538,76 1600,76 1600,540" fill="#091021" />
        {FACADE_T5.map((b, i) => (
          <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} fill={b.c} fillOpacity={b.o} />
        ))}
        <line x1="1538" y1="76" x2="1532" y2="510" stroke="#d8ff2a" strokeWidth="2.2" />

        {/* Coral-accented midground cube complex */}
        <polygon points="822,520 822,404 968,394 1022,430 1022,520" fill="#10182d" />
        <polyline points="822,520 822,404 968,394 1022,430 1022,520" stroke="#284066" strokeWidth="1.6" fill="none" />
        {FACADE_CUBE.filter((b) => b.y < 508).map((b, i) => (
          <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} fill={b.c} fillOpacity={b.o} />
        ))}
        <line x1="822" y1="404" x2="968" y2="394" stroke="#ff2a6d" strokeWidth="2.8" filter="url(#hc-glow)" />
        {/* Roof billboard bars */}
        <rect x="844" y="384" width="66" height="6" fill="#ff2a6d" filter="url(#hc-glow)" />
        <rect x="920" y="380" width="34" height="6" fill="#00f0ff" filter="url(#hc-glow)" />
      </g>

      {/* ── LAYER 7: ELEVATED CYBER-MONORAIL VIADUCT + LIVE TRAIN ── */}
      <g className="hc-monorail">
        {/* Concrete support deck + subtle piers */}
        <path d="M520 518 L1600 458" stroke="#182742" strokeWidth="14" fill="none" />
        <path d="M520 524 L1600 464" stroke="#00f0ff" strokeOpacity="0.52" strokeWidth="1.8" fill="none" />
        <g stroke="#142138" strokeWidth="10">
          <line x1="650" y1="518" x2="650" y2="610" />
          <line x1="860" y1="506" x2="860" y2="620" />
          <line x1="1080" y1="494" x2="1080" y2="620" />
        </g>
        {/* Animated futuristic express train riding directly on top of the viaduct */}
        <g transform="translate(520 503) rotate(-3.18)">
          <g className="hc-train">
            <rect x="0" y="0" width="132" height="11" rx="4" fill="#0e1830" stroke="#00f0ff" strokeWidth="1.2" />
            <rect x="8" y="3" width="20" height="4.5" fill="#00f0ff" filter="url(#hc-glow)" />
            <rect x="34" y="3" width="20" height="4.5" fill="#d8ff2a" />
            <rect x="60" y="3" width="20" height="4.5" fill="#00f0ff" />
            <rect x="86" y="3" width="20" height="4.5" fill="#00f0ff" />
            <rect x="112" y="3" width="14" height="4.5" fill="#ff2a6d" />
            <polygon points="132,2 204,-3 204,14 132,9" fill="url(#hc-train-glow)" opacity="0.55" />
          </g>
        </g>
      </g>

      {/* ── LAYER 8: CURVED DOUBLE-DECK HIGHWAYS + LIVE TRAFFIC ── */}
      <g className="hc-highways">
        {/* Support pylons beneath upper overpass */}
        <g stroke="#1a2740" strokeWidth="16">
          <line x1="1256" y1="686" x2="1256" y2="900" />
          <line x1="1388" y1="786" x2="1388" y2="900" />
        </g>

        {/* Lower curved ramp */}
        <path
          d="M1600 416 C1256 400, 1146 492, 1168 624 C1180 708, 1084 786, 926 900"
          stroke="#101a2d"
          strokeWidth="68"
          fill="none"
        />
        <path
          d="M1600 416 C1256 400, 1146 492, 1168 624 C1180 708, 1084 786, 926 900"
          stroke="#2c446b"
          strokeWidth="3.5"
          fill="none"
        />
        <path
          className="hc-traffic-fast"
          d="M1600 406 C1256 390, 1146 482, 1168 614 C1180 698, 1084 776, 926 890"
          stroke="#ff2a6d"
          strokeWidth="3.4"
          strokeDasharray="38 92 20 140"
          strokeLinecap="round"
          filter="url(#hc-glow)"
        />
        <path
          className="hc-traffic-rev"
          d="M1600 426 C1256 410, 1146 502, 1168 634 C1180 718, 1084 796, 926 910"
          stroke="#00f0ff"
          strokeWidth="3"
          strokeDasharray="30 108 16 156"
          strokeLinecap="round"
          filter="url(#hc-glow)"
        />

        {/* Upper sweeping elevated overpass */}
        <path
          d="M1620 508 C1308 474, 1184 544, 1226 666 C1256 748, 1368 848, 1560 950"
          stroke="#141e34"
          strokeWidth="86"
          fill="none"
        />
        <path
          d="M1620 466 C1302 432, 1178 502, 1222 624 C1252 708, 1364 812, 1568 920"
          stroke="#d8ff2a"
          strokeOpacity="0.62"
          strokeWidth="2.2"
          fill="none"
        />
        <path
          d="M1620 550 C1314 516, 1190 586, 1230 708 C1260 788, 1372 888, 1550 982"
          stroke="#00f0ff"
          strokeOpacity="0.68"
          strokeWidth="2.2"
          fill="none"
        />
        <path
          className="hc-traffic-mid"
          d="M1620 492 C1308 458, 1184 528, 1226 650 C1256 732, 1368 832, 1560 934"
          stroke="#d8ff2a"
          strokeWidth="3.4"
          strokeDasharray="28 82 44 148"
          strokeLinecap="round"
          filter="url(#hc-glow)"
        />
        <path
          className="hc-traffic-fast"
          d="M1620 524 C1308 490, 1184 560, 1226 682 C1256 764, 1368 864, 1560 966"
          stroke="#ff2a6d"
          strokeWidth="3.2"
          strokeDasharray="44 106 24 128"
          strokeLinecap="round"
          filter="url(#hc-glow)"
        />
      </g>

      {/* ── LAYER 9: WET CONCRETE ROOFTOP OVERLOOK (FOREGROUND) ── */}
      <g className="hc-foreground">
        <polygon points="0,642 612,642 1140,900 0,900" fill="url(#hc-roof)" />
        {/* Guardrail perspective with glowing edge strip */}
        <line x1="0" y1="604" x2="616" y2="604" stroke="#314b70" strokeWidth="4.5" />
        <line x1="616" y1="604" x2="1172" y2="900" stroke="#314b70" strokeWidth="5.5" />
        <line x1="0" y1="634" x2="612" y2="634" stroke="#00f0ff" strokeOpacity="0.4" strokeWidth="1.8" />
        <line x1="612" y1="634" x2="1142" y2="900" stroke="#d8ff2a" strokeOpacity="0.48" strokeWidth="2.2" />

        {/* Pulsing wet rooftop neon reflections */}
        <ellipse className="hc-pulse-slow" cx="892" cy="836" rx="135" ry="48" fill="url(#hc-refl-coral)" />
        <ellipse className="hc-pulse-alt" cx="754" cy="792" rx="108" ry="34" fill="url(#hc-refl-cyan)" />
        <ellipse className="hc-pulse-slow" cx="628" cy="738" rx="74" ry="24" fill="url(#hc-refl-volt)" />
      </g>

      {/* ── LAYER 10: DIAGONAL ANIME RAIN ── */}
      <g className="hc-rain" stroke="#a6eeff" strokeWidth="1.1" strokeOpacity="0.24">
        {RAIN_LINES.map((r, i) => (
          <line key={i} x1={r.x} y1={r.y} x2={r.x - 42} y2={r.y + r.len} />
        ))}
      </g>
    </svg>
  );
}
