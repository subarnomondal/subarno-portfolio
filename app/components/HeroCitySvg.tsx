"use client";

/**
 * HeroCitySvg — Living multi-layered anime-noir SVG metropolis inspired by hero-city.jpg.
 * Features sweeping cyan searchlights, suspension bridge over reflective water,
 * volt-trimmed supertall towers with skybridge & blinking beacons, moving traffic trails
 * on curved elevated highways, drifting fog, and soft diagonal rain.
 */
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
        {/* Twilight sky */}
        <linearGradient id="hc-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#050811" />
          <stop offset="48%" stopColor="#0c1526" />
          <stop offset="76%" stopColor="#1b2d47" />
          <stop offset="100%" stopColor="#09101d" />
        </linearGradient>

        {/* Atmospheric mist glow behind bay & towers */}
        <radialGradient id="hc-mist-glow" cx="56%" cy="56%" r="48%">
          <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.22" />
          <stop offset="45%" stopColor="#1f4166" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#050811" stopOpacity="0" />
        </radialGradient>

        {/* Cyan volumetric searchlight */}
        <linearGradient id="hc-beam" x1="0.5" y1="1" x2="0.5" y2="0">
          <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.46" />
          <stop offset="55%" stopColor="#00f0ff" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#00f0ff" stopOpacity="0" />
        </linearGradient>

        {/* Bay water */}
        <linearGradient id="hc-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#182a42" />
          <stop offset="45%" stopColor="#0d1829" />
          <stop offset="100%" stopColor="#060a13" />
        </linearGradient>

        {/* Tower facades */}
        <linearGradient id="hc-tower-a" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#141e30" />
          <stop offset="100%" stopColor="#080c16" />
        </linearGradient>
        <linearGradient id="hc-tower-b" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1b2840" />
          <stop offset="100%" stopColor="#0a0f1a" />
        </linearGradient>

        {/* Wet rooftop foreground */}
        <linearGradient id="hc-roof" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0b101b" />
          <stop offset="60%" stopColor="#080c15" />
          <stop offset="100%" stopColor="#05070e" />
        </linearGradient>

        {/* Wet puddle neon reflection gradients */}
        <radialGradient id="hc-refl-coral" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ff2a6d" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#ff2a6d" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hc-refl-cyan" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#00f0ff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hc-refl-volt" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#d8ff2a" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#d8ff2a" stopOpacity="0" />
        </radialGradient>

        {/* Subtle window dot pattern */}
        <pattern id="hc-win" width="10" height="12" patternUnits="userSpaceOnUse">
          <rect x="2" y="3" width="4" height="5" fill="#7be9ff" fillOpacity="0.26" />
        </pattern>
        <pattern id="hc-win-warm" width="12" height="14" patternUnits="userSpaceOnUse">
          <rect x="2" y="4" width="5" height="4" fill="#d8ff2a" fillOpacity="0.24" />
        </pattern>
        <pattern id="hc-win-pink" width="10" height="12" patternUnits="userSpaceOnUse">
          <rect x="2" y="3" width="5" height="4" fill="#ff2a6d" fillOpacity="0.35" />
        </pattern>

        {/* Fog ribbon gradient */}
        <linearGradient id="hc-fog" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#5885ad" stopOpacity="0" />
          <stop offset="50%" stopColor="#7aa9d0" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#5885ad" stopOpacity="0" />
        </linearGradient>

        <filter id="hc-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* ── LAYER 1: SKY & STARS ── */}
      <rect width="1600" height="900" fill="url(#hc-sky)" />
      <rect width="1600" height="900" fill="url(#hc-mist-glow)" />

      <g className="hc-stars" fill="#d9f4ff">
        <circle cx="110" cy="84" r="1.4" opacity="0.6" />
        <circle cx="268" cy="142" r="1.1" opacity="0.5" />
        <circle cx="420" cy="64" r="1.6" opacity="0.7" />
        <circle cx="590" cy="118" r="1.2" opacity="0.45" />
        <circle cx="712" cy="76" r="1.5" opacity="0.65" />
        <circle cx="884" cy="52" r="1.2" opacity="0.5" />
        <circle cx="1010" cy="128" r="1.3" opacity="0.55" />
        <circle cx="1180" cy="48" r="1.5" opacity="0.6" />
        <circle cx="1460" cy="96" r="1.1" opacity="0.45" />
      </g>

      {/* ── LAYER 2: SWEEPING CYAN SEARCHLIGHTS ── */}
      <g className="hc-beams-layer">
        <g className="hc-beam-1" transform-origin="965 510">
          <polygon points="955,510 980,510 620,0 440,0" fill="url(#hc-beam)" />
        </g>
        <g className="hc-beam-2" transform-origin="1040 500">
          <polygon points="1030,500 1054,500 845,0 690,0" fill="url(#hc-beam)" />
        </g>
        <g className="hc-beam-3" transform-origin="1165 490">
          <polygon points="1156,490 1178,490 1135,0 990,0" fill="url(#hc-beam)" />
        </g>
        <g className="hc-beam-4" transform-origin="1280 480">
          <polygon points="1272,480 1292,480 1440,0 1300,0" fill="url(#hc-beam)" />
        </g>
      </g>

      {/* ── LAYER 3: DISTANT BAY & SKYLINE SILHOUETTES ── */}
      <rect x="0" y="472" width="1100" height="240" fill="url(#hc-water)" />

      {/* Far misty coastline buildings behind bridge */}
      <g fill="#121e31" opacity="0.72">
        <rect x="18" y="422" width="26" height="52" />
        <rect x="52" y="400" width="32" height="74" />
        <rect x="92" y="430" width="22" height="44" />
        <rect x="595" y="402" width="30" height="72" />
        <rect x="632" y="380" width="38" height="94" />
        <rect x="678" y="410" width="28" height="64" />
        <rect x="740" y="362" width="44" height="114" />
        <rect x="795" y="318" width="52" height="158" />
        <rect x="854" y="352" width="40" height="124" />
      </g>

      {/* Distant flying shuttle light crossing the bay */}
      <g className="hc-shuttle">
        <line x1="0" y1="258" x2="72" y2="258" stroke="#00f0ff" strokeWidth="1.6" strokeOpacity="0.65" />
        <circle cx="72" cy="258" r="2.6" fill="#d8ff2a" filter="url(#hc-glow)" />
      </g>

      {/* ── LAYER 4: ICONIC SUSPENSION BRIDGE (LEFT BAY) ── */}
      <g className="hc-bridge">
        {/* Deck */}
        <path d="M0 468 Q310 458 670 468" stroke="#223752" strokeWidth="5" />
        <path d="M0 468 Q310 458 670 468" stroke="#00f0ff" strokeOpacity="0.38" strokeWidth="1.4" />

        {/* Bridge Towers */}
        <g stroke="#294364" strokeWidth="6" strokeLinecap="square">
          <line x1="215" y1="382" x2="215" y2="482" />
          <line x1="239" y1="382" x2="239" y2="482" />
          <line x1="215" y1="408" x2="239" y2="408" strokeWidth="3" />
          <line x1="215" y1="436" x2="239" y2="436" strokeWidth="3" />

          <line x1="452" y1="378" x2="452" y2="482" />
          <line x1="476" y1="378" x2="476" y2="482" />
          <line x1="452" y1="406" x2="476" y2="406" strokeWidth="3" />
          <line x1="452" y1="434" x2="476" y2="434" strokeWidth="3" />
        </g>

        {/* Main parabolic suspension cables */}
        <path
          d="M0 456 Q108 450 227 384 Q346 472 464 380 Q570 448 675 466"
          stroke="#5791bc"
          strokeWidth="1.8"
          strokeOpacity="0.72"
        />

        {/* Vertical cable suspenders */}
        <g stroke="#5791bc" strokeOpacity="0.3" strokeWidth="1">
          <line x1="120" y1="436" x2="120" y2="466" />
          <line x1="168" y1="414" x2="168" y2="465" />
          <line x1="274" y1="414" x2="274" y2="464" />
          <line x1="312" y1="432" x2="312" y2="464" />
          <line x1="346" y1="438" x2="346" y2="464" />
          <line x1="382" y1="432" x2="382" y2="464" />
          <line x1="418" y1="414" x2="418" y2="465" />
          <line x1="518" y1="414" x2="518" y2="466" />
          <line x1="564" y1="434" x2="564" y2="466" />
        </g>

        {/* Animated bridge deck traffic */}
        <path
          className="hc-bridge-flow"
          d="M0 468 Q310 458 670 468"
          stroke="#d8ff2a"
          strokeWidth="1.8"
          strokeDasharray="10 64"
          filter="url(#hc-glow)"
        />

        {/* Blinking tower aviation lights */}
        <circle className="hc-beacon" cx="227" cy="380" r="2.6" fill="#ff2a6d" filter="url(#hc-glow)" />
        <circle className="hc-beacon-alt" cx="464" cy="376" r="2.6" fill="#ff2a6d" filter="url(#hc-glow)" />
      </g>

      {/* Shimmering water reflections */}
      <g className="hc-water-shimmer" opacity="0.55">
        <line x1="185" y1="494" x2="270" y2="494" stroke="#00f0ff" strokeWidth="1.5" />
        <line x1="418" y1="498" x2="508" y2="498" stroke="#00f0ff" strokeWidth="1.5" />
        <line x1="210" y1="518" x2="320" y2="518" stroke="#d8ff2a" strokeOpacity="0.45" strokeWidth="1.2" />
        <line x1="440" y1="528" x2="548" y2="528" stroke="#ff2a6d" strokeOpacity="0.42" strokeWidth="1.2" />
        <line x1="280" y1="552" x2="430" y2="552" stroke="#00f0ff" strokeOpacity="0.38" strokeWidth="1" />
      </g>

      {/* Drifting bay fog layers */}
      <rect className="hc-fog-1" x="0" y="388" width="980" height="90" fill="url(#hc-fog)" />
      <rect className="hc-fog-2" x="180" y="438" width="1020" height="72" fill="url(#hc-fog)" />

      {/* ── LAYER 5: FUTURISTIC RIGHT SKYLINE + SKYBRIDGE ── */}
      <g className="hc-skyline">
        {/* Tower 1 — Mid-left green-trimmed slab */}
        <polygon points="948,510 956,242 1018,224 1034,248 1034,510" fill="url(#hc-tower-a)" />
        <rect x="962" y="264" width="60" height="200" fill="url(#hc-win)" />
        <polyline points="956,242 1018,224 1034,248" stroke="#d8ff2a" strokeWidth="2.4" filter="url(#hc-glow)" />
        <line x1="1034" y1="248" x2="1034" y2="495" stroke="#d8ff2a" strokeWidth="1.8" strokeOpacity="0.85" />
        <circle className="hc-beacon" cx="1018" cy="222" r="2.8" fill="#d8ff2a" filter="url(#hc-glow)" />

        {/* Tower 2 — Tall tapered left twin */}
        <polygon points="1058,520 1070,136 1126,96 1152,138 1158,520" fill="url(#hc-tower-b)" />
        <rect x="1078" y="156" width="62" height="310" fill="url(#hc-win)" />
        <polyline points="1058,510 1070,136 1126,96 1152,138" stroke="#00f0ff" strokeWidth="2.2" strokeOpacity="0.9" />
        <line x1="1086" y1="126" x2="1086" y2="470" stroke="#d8ff2a" strokeWidth="2.2" filter="url(#hc-glow)" />
        <line x1="1126" y1="96" x2="1126" y2="54" stroke="#00f0ff" strokeWidth="2" />
        <circle className="hc-beacon-alt" cx="1126" cy="52" r="3.2" fill="#00f0ff" filter="url(#hc-glow)" />

        {/* Elevated Skybridge connecting Tower 2 & Supertall Tower 3 */}
        <polygon points="1148,256 1244,250 1244,274 1148,280" fill="#18273e" stroke="#00f0ff" strokeWidth="1.8" />
        <line x1="1152" y1="264" x2="1240" y2="258" stroke="#d8ff2a" strokeWidth="2.2" strokeDasharray="16 10" className="hc-bridge-flow" />

        {/* Tower 3 — Hero Supertall Anchor (far right) */}
        <polygon points="1226,560 1242,0 1372,0 1384,560" fill="url(#hc-tower-a)" />
        <polygon points="1242,0 1300,0 1266,540 1226,540" fill="url(#hc-win-warm)" />
        <polygon points="1308,0 1364,0 1376,540 1320,540" fill="url(#hc-win)" />
        <line x1="1242" y1="0" x2="1228" y2="540" stroke="#d8ff2a" strokeWidth="3.2" filter="url(#hc-glow)" />
        <line x1="1306" y1="0" x2="1296" y2="540" stroke="#00f0ff" strokeWidth="1.8" strokeOpacity="0.6" />
        <line x1="1372" y1="0" x2="1384" y2="540" stroke="#ff2a6d" strokeWidth="2" strokeOpacity="0.72" />

        {/* Far-right vertical accent skyscraper */}
        <polygon points="1464,560 1474,0 1600,0 1600,560" fill="#090e18" />
        <rect x="1488" y="20" width="96" height="440" fill="url(#hc-win-warm)" opacity="0.65" />
        <line x1="1474" y1="0" x2="1466" y2="500" stroke="#d8ff2a" strokeWidth="2.5" filter="url(#hc-glow)" />
        <line x1="1474" y1="158" x2="1600" y2="158" stroke="#d8ff2a" strokeWidth="2.8" />
        <line x1="1474" y1="312" x2="1600" y2="312" stroke="#00f0ff" strokeWidth="2.2" />

        {/* Coral-accented midground cube building */}
        <polygon points="908,596 908,432 1032,424 1084,458 1084,610" fill="#101829" stroke="#243550" strokeWidth="1.5" />
        <rect x="922" y="446" width="96" height="120" fill="url(#hc-win-pink)" />
        <line x1="908" y1="432" x2="1032" y2="424" stroke="#ff2a6d" strokeWidth="2.4" filter="url(#hc-glow)" />
        <rect x="932" y="466" width="40" height="4" fill="#ff2a6d" />
        <rect x="942" y="492" width="60" height="4" fill="#00f0ff" />
        <rect x="924" y="518" width="48" height="4" fill="#ff2a6d" />
      </g>

      {/* ── LAYER 6: CURVED ELEVATED DOUBLE-DECK HIGHWAYS + LIVE TRAFFIC ── */}
      <g className="hc-highways">
        {/* Lower curved ramp */}
        <path
          d="M1600 412 C1260 398, 1170 490, 1190 618 C1202 700, 1110 780, 960 890"
          stroke="#101826"
          strokeWidth="66"
          fill="none"
        />
        <path
          d="M1600 412 C1260 398, 1170 490, 1190 618 C1202 700, 1110 780, 960 890"
          stroke="#273a57"
          strokeWidth="4"
          fill="none"
        />
        {/* Live rushing coral taillights */}
        <path
          className="hc-traffic-fast"
          d="M1600 404 C1260 390, 1170 482, 1190 610 C1202 692, 1110 772, 960 882"
          stroke="#ff2a6d"
          strokeWidth="3.2"
          strokeDasharray="34 90 18 140"
          strokeLinecap="round"
          filter="url(#hc-glow)"
        />
        {/* Live rushing cyan headlights */}
        <path
          className="hc-traffic-rev"
          d="M1600 422 C1260 408, 1170 500, 1190 628 C1202 710, 1110 790, 960 900"
          stroke="#00f0ff"
          strokeWidth="2.8"
          strokeDasharray="28 110 14 160"
          strokeLinecap="round"
          filter="url(#hc-glow)"
        />

        {/* Upper sweeping elevated overpass */}
        <path
          d="M1600 502 C1310 470, 1190 540, 1230 660 C1260 740, 1340 818, 1465 900"
          stroke="#131c2c"
          strokeWidth="84"
          fill="none"
        />
        <path
          d="M1600 462 C1305 430, 1185 500, 1226 620 C1256 704, 1338 784, 1470 870"
          stroke="#d8ff2a"
          strokeOpacity="0.45"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M1600 542 C1315 510, 1195 580, 1235 700 C1265 780, 1345 858, 1460 936"
          stroke="#00f0ff"
          strokeOpacity="0.52"
          strokeWidth="2"
          fill="none"
        />

        {/* Live highway light streams on upper deck */}
        <path
          className="hc-traffic-mid"
          d="M1600 486 C1310 454, 1190 524, 1230 644 C1260 724, 1340 802, 1465 884"
          stroke="#d8ff2a"
          strokeWidth="3.2"
          strokeDasharray="24 85 40 150"
          strokeLinecap="round"
          filter="url(#hc-glow)"
        />
        <path
          className="hc-traffic-fast"
          d="M1600 518 C1310 486, 1190 556, 1230 676 C1260 756, 1340 834, 1465 916"
          stroke="#ff2a6d"
          strokeWidth="3"
          strokeDasharray="40 110 22 130"
          strokeLinecap="round"
          filter="url(#hc-glow)"
        />
      </g>

      {/* ── LAYER 7: WET CONCRETE ROOFTOP OVERLOOK (FOREGROUND NEGATIVE SPACE) ── */}
      <g className="hc-foreground">
        <polygon points="0,636 620,636 1150,900 0,900" fill="url(#hc-roof)" />
        {/* Guardrail perspective */}
        <line x1="0" y1="600" x2="624" y2="600" stroke="#2f4362" strokeWidth="4" />
        <line x1="624" y1="600" x2="1178" y2="900" stroke="#2f4362" strokeWidth="5" />
        <line x1="0" y1="628" x2="620" y2="628" stroke="#00f0ff" strokeOpacity="0.28" strokeWidth="1.5" />
        <line x1="620" y1="628" x2="1148" y2="900" stroke="#d8ff2a" strokeOpacity="0.32" strokeWidth="1.8" />

        {/* Pulsing wet rooftop neon reflections */}
        <ellipse className="hc-pulse-slow" cx="892" cy="832" rx="115" ry="44" fill="url(#hc-refl-coral)" />
        <ellipse className="hc-pulse-alt" cx="760" cy="792" rx="90" ry="30" fill="url(#hc-refl-cyan)" />
        <ellipse className="hc-pulse-slow" cx="635" cy="738" rx="64" ry="20" fill="url(#hc-refl-volt)" />
      </g>

      {/* ── LAYER 8: SUBTLE DIAGONAL ANIME RAIN ── */}
      <g className="hc-rain" stroke="#a6eeff" strokeWidth="1" strokeOpacity="0.22">
        <line x1="120" y1="-40" x2="60" y2="120" />
        <line x1="340" y1="40" x2="280" y2="200" />
        <line x1="560" y1="-20" x2="500" y2="140" />
        <line x1="780" y1="120" x2="720" y2="280" />
        <line x1="1020" y1="20" x2="960" y2="180" />
        <line x1="1240" y1="160" x2="1180" y2="320" />
        <line x1="1460" y1="60" x2="1400" y2="220" />
        <line x1="230" y1="300" x2="170" y2="460" />
        <line x1="680" y1="360" x2="620" y2="520" />
        <line x1="1120" y1="410" x2="1060" y2="570" />
        <line x1="1380" y1="380" x2="1320" y2="540" />
      </g>
    </svg>
  );
}
