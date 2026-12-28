"use client";

interface ProjectMapSvgProps {
  onJump: (index: number) => void;
}

const NODES = [
  { idx: 1, code: "01", label: "Interview AI", date: "2025", x: 84, y: 152, color: "#d8ff2a", below: true },
  { idx: 2, code: "02", label: "CLIO VTuber", date: "DEC 26", x: 192, y: 86, color: "#00f0ff", below: false },
  { idx: 3, code: "03", label: "CursorPilot", date: "DEC 26", x: 304, y: 152, color: "#d8ff2a", below: true },
  { idx: 4, code: "04", label: "[REDACTED]", date: "BETA", x: 416, y: 84, color: "#ff2a6d", below: false },
  { idx: 5, code: "05", label: "IronForge Gym", date: "JUN 26", x: 522, y: 150, color: "#ff2a6d", below: true },
];

/**
 * ProjectMapSvg — ANANTA-inspired interactive sector transit map.
 * Appears as the first stop (`00 // MAP`) in Field Missions so CLIO welcomes
 * visitors with an overview map before guiding them through each project.
 */
export default function ProjectMapSvg({ onJump }: ProjectMapSvgProps) {
  return (
    <div className="pmap-wrap">
      <svg
        className="pmap-svg"
        viewBox="0 0 600 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Interactive project map linking all five builds"
      >
        <defs>
          <pattern id="pmap-grid" width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M30 0H0V30" stroke="#00f0ff" strokeOpacity="0.09" strokeWidth="1" />
          </pattern>
          <linearGradient id="pmap-route" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#d8ff2a" />
            <stop offset="28%" stopColor="#ff2a6d" />
            <stop offset="56%" stopColor="#00f0ff" />
            <stop offset="80%" stopColor="#d8ff2a" />
            <stop offset="100%" stopColor="#ff2a6d" />
          </linearGradient>
        </defs>

        <rect width="600" height="240" fill="#070b14" />
        <rect width="600" height="240" fill="url(#pmap-grid)" />

        {/* Subtle topographic district contours */}
        <path
          d="M-10 185 Q120 130 245 170 T510 140 T620 175"
          stroke="#00f0ff"
          strokeOpacity="0.14"
          strokeWidth="1.2"
          strokeDasharray="6 6"
        />
        <path
          d="M-10 60 Q140 25 270 58 T520 35 T620 68"
          stroke="#d8ff2a"
          strokeOpacity="0.1"
          strokeWidth="1.2"
        />

        {/* Animated transit route connecting all 5 project sectors */}
        <path
          d="M84 152 L192 86 L304 152 L416 84 L522 150"
          stroke="url(#pmap-route)"
          strokeWidth="3"
          strokeOpacity="0.38"
        />
        <path
          className="pmap-flow"
          d="M84 152 L192 86 L304 152 L416 84 L522 150"
          stroke="#d8ff2a"
          strokeWidth="2.6"
          strokeDasharray="16 28"
        />

        {/* Clickable sector pins */}
        {NODES.map((n) => (
          <g
            key={n.code}
            className="pmap-node"
            transform={`translate(${n.x} ${n.y})`}
            role="button"
            tabIndex={0}
            aria-label={`Jump to project ${n.code}: ${n.label}`}
            onClick={() => onJump(n.idx)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onJump(n.idx);
              }
            }}
          >
            <circle r="22" fill={n.color} fillOpacity="0.12" />
            <circle r="13" fill="#080c15" stroke={n.color} strokeWidth="2.2" />
            <circle r="4.5" fill={n.color} />
            <text
              y={n.below ? 45 : -22}
              textAnchor="middle"
              fill={n.color}
              fontSize="10"
              fontWeight="700"
              fontFamily="var(--font-mono)"
              letterSpacing="1.4"
            >
              {n.code} · {n.date}
            </text>
            <text
              y="30"
              textAnchor="middle"
              fill="#f4f3ee"
              fontSize="11.5"
              fontWeight="700"
              fontFamily="var(--font-body)"
            >
              {n.label}
            </text>
          </g>
        ))}

        {/* Corner compass tag */}
        <path d="M16 32V16H32M584 208V224H568" stroke="#00f0ff" strokeWidth="2" />
        <text
          x="22"
          y="224"
          fill="#00f0ff"
          fontSize="9"
          fontFamily="var(--font-mono)"
          letterSpacing="1.8"
        >
          SECTOR MAP // CLICK A PIN
        </text>
      </svg>
    </div>
  );
}
