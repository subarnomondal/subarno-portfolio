"use client";

/**
 * InterviewSimSvg — Deterministic animated 3D-feel AI neural-voice HUD hologram.
 * Concentric counter-rotating telemetry rings, 40-bar radial audio equalizer,
 * geometric aperture iris core, twin neural-layer graphs with glowing synaptic pulses,
 * and sweeping horizontal laser scanline. SSR-safe via rounded fixed coordinates.
 */

const CX = 285;
const CY = 225;

// 40 radial spectrum bars evenly distributed around r=96
const EQ_BARS = Array.from({ length: 40 }, (_, i) => {
  const angle = (i * Math.PI * 2) / 40 - Math.PI / 2;
  const amp = 14 + Math.abs(Math.sin(i * 0.65) * 26) + Math.abs(Math.cos(i * 1.15) * 12);
  const r1 = 94;
  const r2 = r1 + amp;
  return {
    i,
    x1: +(CX + Math.cos(angle) * r1).toFixed(1),
    y1: +(CY + Math.sin(angle) * r1).toFixed(1),
    x2: +(CX + Math.cos(angle) * r2).toFixed(1),
    y2: +(CY + Math.sin(angle) * r2).toFixed(1),
    color: i % 5 === 0 ? "#d8ff2a" : i % 7 === 0 ? "#ff2a6d" : "#00f0ff",
    delay: `${(-(i * 0.09) % 1.8).toFixed(2)}s`,
  };
});

// 24 outer compass ticks around r=164
const TICKS = Array.from({ length: 24 }, (_, i) => {
  const angle = (i * Math.PI * 2) / 24;
  const major = i % 3 === 0;
  const r1 = major ? 156 : 162;
  const r2 = 170;
  return {
    i,
    major,
    x1: +(CX + Math.cos(angle) * r1).toFixed(1),
    y1: +(CY + Math.sin(angle) * r1).toFixed(1),
    x2: +(CX + Math.cos(angle) * r2).toFixed(1),
    y2: +(CY + Math.sin(angle) * r2).toFixed(1),
  };
});

// Neural network layers (right half)
const LAYERS = [
  [540, [110, 185, 260, 335]],
  [638, [88, 156, 224, 292, 360]],
  [732, [146, 224, 302]],
] as const;

const EDGES: { x1: number; y1: number; x2: number; y2: number; hot: boolean }[] = [];
for (let l = 0; l < LAYERS.length - 1; l++) {
  const [x1, ys1] = LAYERS[l];
  const [x2, ys2] = LAYERS[l + 1];
  ys1.forEach((y1, a) => {
    ys2.forEach((y2, b) => {
      if ((a + b) % 2 === 0 || Math.abs(y1 - y2) < 80) {
        EDGES.push({ x1, y1, x2, y2, hot: (a + b + l) % 3 === 0 });
      }
    });
  });
}

export default function InterviewSimSvg() {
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
          <radialGradient id="ns-bg" cx="36%" cy="50%" r="72%">
            <stop offset="0%" stopColor="#0f2940" />
            <stop offset="48%" stopColor="#090e19" />
            <stop offset="100%" stopColor="#04060b" />
          </radialGradient>
          <radialGradient id="ns-core-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.58" />
            <stop offset="48%" stopColor="#00f0ff" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#00f0ff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ns-ribbon" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.2" />
            <stop offset="35%" stopColor="#00f0ff" stopOpacity="0.95" />
            <stop offset="68%" stopColor="#d8ff2a" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#ff2a6d" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="ns-scan" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d8ff2a" stopOpacity="0" />
            <stop offset="50%" stopColor="#d8ff2a" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#d8ff2a" stopOpacity="0" />
          </linearGradient>
          <pattern id="ns-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M32 0H0V32" stroke="#00f0ff" strokeOpacity="0.065" strokeWidth="1" />
          </pattern>
          <filter id="ns-glow" x="-45%" y="-45%" width="190%" height="190%">
            <feGaussianBlur stdDeviation="2.8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Backdrop + grid + diagonal neon rays */}
        <rect width="800" height="450" fill="url(#ns-bg)" />
        <rect width="800" height="450" fill="url(#ns-grid)" />
        <polygon points="0,450 220,0 320,0 100,450" fill="#00f0ff" fillOpacity="0.035" />
        <polygon points="480,0 620,0 400,450 260,450" fill="#d8ff2a" fillOpacity="0.03" />
        <line x1="0" y1="225" x2="800" y2="225" stroke="#00f0ff" strokeOpacity="0.14" strokeDasharray="6 8" />

        {/* ── FLOWING VOICE RIBBONS (bridging Core -> Neural Layers) ── */}
        <g className="ns-ribbons">
          <path
            className="isim-wave-a"
            d="M368 225 C418 152, 466 298, 520 225 C572 156, 628 292, 690 225 C725 190, 765 256, 800 225"
            stroke="url(#ns-ribbon)"
            strokeWidth="2.8"
            filter="url(#ns-glow)"
          />
          <path
            className="isim-wave-b"
            d="M368 225 C416 288, 468 164, 520 225 C574 282, 628 166, 690 225 C726 254, 764 198, 800 225"
            stroke="#00f0ff"
            strokeWidth="1.6"
            strokeOpacity="0.58"
          />
          <path
            className="isim-wave-c"
            d="M0 225 C55 186, 98 264, 152 225 C206 186, 240 264, 285 225"
            stroke="#ff2a6d"
            strokeWidth="1.7"
            strokeOpacity="0.62"
          />
        </g>

        {/* ── RIGHT: MULTI-LAYER NEURAL NETWORK CONSTELLATION ── */}
        <g>
          {EDGES.map((e, idx) => (
            <line
              key={idx}
              x1={e.x1}
              y1={e.y1}
              x2={e.x2}
              y2={e.y2}
              stroke={e.hot ? "#d8ff2a" : "#00f0ff"}
              strokeOpacity={e.hot ? 0.36 : 0.2}
              strokeWidth={e.hot ? 1.4 : 1}
            />
          ))}
          <path
            className="isim-data-flow"
            d="M540 110 L638 156 L732 146 M540 260 L638 224 L732 224 M540 335 L638 292 L732 302"
            stroke="#d8ff2a"
            strokeWidth="2.4"
            strokeDasharray="14 48"
            strokeLinecap="round"
            filter="url(#ns-glow)"
          />
          {LAYERS.map(([x, ys], li) =>
            ys.map((y, ni) => {
              const col = li === 2 ? "#d8ff2a" : (ni + li) % 3 === 0 ? "#ff2a6d" : "#00f0ff";
              return (
                <g key={`${li}-${ni}`}>
                  <circle cx={x} cy={y} r="10" fill={col} fillOpacity="0.14" />
                  <circle
                    cx={x}
                    cy={y}
                    r={li === 2 ? 5.2 : 4.2}
                    fill="#080b12"
                    stroke={col}
                    strokeWidth="2"
                  />
                </g>
              );
            })
          )}
        </g>

        {/* ── LEFT/CENTER: 3D HOLOGRAPHIC AI VOICE-BIOMETRIC CORE ── */}
        <circle cx={CX} cy={CY} r="145" fill="url(#ns-core-glow)" />

        {/* Static outer degree compass */}
        <g>
          {TICKS.map((t) => (
            <line
              key={t.i}
              x1={t.x1}
              y1={t.y1}
              x2={t.x2}
              y2={t.y2}
              stroke={t.major ? "#d8ff2a" : "#00f0ff"}
              strokeOpacity={t.major ? 0.85 : 0.35}
              strokeWidth={t.major ? 2.2 : 1.1}
            />
          ))}
        </g>

        {/* Counter-rotating precision HUD rings */}
        <g className="ns-spin-slow">
          <circle
            cx={CX}
            cy={CY}
            r="146"
            stroke="#00f0ff"
            strokeOpacity="0.55"
            strokeWidth="1.6"
            strokeDasharray="48 16 12 16"
          />
          <circle
            cx={CX}
            cy={CY}
            r="182"
            stroke="#00f0ff"
            strokeOpacity="0.22"
            strokeWidth="1.2"
            strokeDasharray="10 22"
          />
        </g>
        <g className="ns-spin-rev">
          <circle
            cx={CX}
            cy={CY}
            r="134"
            stroke="#d8ff2a"
            strokeOpacity="0.72"
            strokeWidth="2.4"
            strokeDasharray="72 180 42 120"
            strokeLinecap="round"
            filter="url(#ns-glow)"
          />
          <circle
            cx={CX}
            cy={CY}
            r="84"
            stroke="#ff2a6d"
            strokeOpacity="0.7"
            strokeWidth="1.8"
            strokeDasharray="24 14"
          />
        </g>

        {/* 40-bar radial audio spectrum equalizer */}
        <g className="ns-eq">
          {EQ_BARS.map((b) => (
            <line
              key={b.i}
              className="ns-eq-bar"
              x1={b.x1}
              y1={b.y1}
              x2={b.x2}
              y2={b.y2}
              stroke={b.color}
              strokeWidth="3"
              strokeLinecap="round"
              style={{ animationDelay: b.delay }}
              filter="url(#ns-glow)"
            />
          ))}
        </g>

        {/* 3D Tilting Hexagonal Aperture & AI Iris Core */}
        <g transform={`translate(${CX} ${CY})`}>
          <g className="isim-face-3d">
            <polygon
              points="0,-66 57,-33 57,33 0,66 -57,33 -57,-33"
              fill="#07121f"
              fillOpacity="0.86"
              stroke="#00f0ff"
              strokeWidth="2.2"
              filter="url(#ns-glow)"
            />
            <polygon
              points="0,-46 40,-23 40,23 0,46 -40,23 -40,-23"
              stroke="#d8ff2a"
              strokeWidth="1.8"
              strokeDasharray="16 8"
            />
            <polygon
              points="0,-30 26,-15 26,15 0,30 -26,15 -26,-15"
              fill="#00f0ff"
              fillOpacity="0.14"
              stroke="#ff2a6d"
              strokeWidth="1.8"
            />
            <circle r="15" fill="#080b12" stroke="#d8ff2a" strokeWidth="2.8" />
            <circle r="6" fill="#d8ff2a" filter="url(#ns-glow)" />
            <line x1="-72" y1="0" x2="-46" y2="0" stroke="#00f0ff" strokeWidth="1.8" />
            <line x1="46" y1="0" x2="72" y2="0" stroke="#00f0ff" strokeWidth="1.8" />
            <line x1="0" y1="-78" x2="0" y2="-52" stroke="#d8ff2a" strokeWidth="1.8" />
            <line x1="0" y1="52" x2="0" y2="78" stroke="#d8ff2a" strokeWidth="1.8" />
          </g>
        </g>

        {/* Subtle sweeping scanner beam across entire console */}
        <rect className="isim-scanner" x="0" y="0" width="800" height="36" fill="url(#ns-scan)" />

        {/* Corner HUD brackets (generous inset, never clipped) */}
        <path
          d="M28 60V28H60M740 28H772V60M772 390V422H740M60 422H28V390"
          stroke="#00f0ff"
          strokeWidth="2.5"
          strokeOpacity="0.72"
        />
        <rect x="44" y="42" width="38" height="4" fill="#d8ff2a" />
        <rect x="44" y="51" width="18" height="3" fill="#ff2a6d" />
      </svg>
    </div>
  );
}
