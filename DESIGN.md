# Design System — Urban-Neon Editorial + Scroll Choreography

> High-contrast ANANTA-inspired urban game-poster aesthetic with GPU-only scroll-driven chapters.

**Theme:** Obsidian dark (`#08090d`) contrasted with one crisp paper-light archive band (`#f2f1ea`).

## Colors

| Token | Value | Role |
| ------ | ------ | ------ |
| `--ink-void` | `#08090d` | Deep obsidian canvas, hero & footer |
| `--ink-panel` | `#0e1119` | Secondary dark sections & cards |
| `--ink-elevated` | `#151a27` | Interactive hover surfaces |
| `--paper` | `#f2f1ea` | High-contrast editorial Archive band |
| `--volt` | `#d8ff2a` | Primary kinetic CTA, progress rail, chapter markers |
| `--cyan` | `#00f0ff` | Telemetry lines, secondary buttons, 3D lattice |
| `--coral` | `#ff2a6d` | Featured badges, timeline beam, counter-ring |

## Typography

- Display: `Barlow Condensed` (600–900, italic uppercase) for poster headlines and hollow index numerals
- Body: `Space Grotesk` (400–700)
- Telemetry / HUD: `Geist Mono`

## Scroll Choreography (`app/components/ScrollEngine.tsx`)

- Zero external animation libraries; one passive `scroll` + `rAF` loop writes `--page-p`, `--scroll-v`, and per-stage `--p` directly onto DOM elements (no React re-renders during scroll).
- **Chapter 00 (`#hero`, `185vh` pin):** Parallax skyline zoom, Three.js portal fly-in, diagonal shutter bars parting outward, opposing watermark glide, fade-out cue.
- **Kinetic Marquee:** Dual opposing slanted ticker strips scrubbed by scroll position and skewed by scroll velocity.
- **Chapter 01 (`#about`):** Parallax dossier plate with scroll-scrubbed scanline & rotating emblem ring, plus HUD telemetry bars.
- **Chapter 02 (`#skills`, `245vh` pin):** Desktop horizontal-scroll card glide across the 4 skill loadouts with progress meter (gracefully stacks vertically below `900px`).
- **Chapter 03 (`#projects`):** Parallax image zoom on flagship Mission 01 card + scrubbed 92% alignment meter.
- **Chapter 04 (`#education`, paper-light band):** Diagonal wedge transition + scroll-drawn vertical coral spine beam lighting Education & Experience nodes.
- **Chapter 05 (`#contact`):** Parallax watermark, angled validated form opening a pre-filled `mailto:` draft, and social dossier tiles.
- Full `@media (prefers-reduced-motion: reduce)` override disables pins and scrub transforms.
