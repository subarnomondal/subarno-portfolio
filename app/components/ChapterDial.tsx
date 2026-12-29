"use client";

import { useEffect, useRef, useState } from "react";

interface Chapter {
  id: string;
  code: string;
  label: string;
}

interface ChapterDialProps {
  chapters: readonly Chapter[];
  activeSection: string;
}

const CX = 336;
const CY = 240;
const RIM_R = 232;
const LABEL_R = 196;
const STEP_DEG = 20;
const TOTAL_TICKS = 48;

const rad = (deg: number) => (deg * Math.PI) / 180;

/**
 * ChapterDial — Hidden at rest except for a 2px flush-right edge indicator.
 * Moving the cursor to the right edge (or focusing / long-pressing >= 1024px)
 * opens the iOS Camera-style curved rotary wheel in the site's flat obsidian + volt style.
 */
export default function ChapterDial({ chapters, activeSection }: ChapterDialProps) {
  const activeIdx = Math.max(
    0,
    chapters.findIndex((c) => c.id === activeSection)
  );
  const [open, setOpen] = useState(false);
  const [dialPos, setDialPos] = useState(activeIdx);
  const closeTimerRef = useRef<number | null>(null);
  const holdTimerRef = useRef<number | null>(null);
  const wheelAccRef = useRef(0);
  const dragRef = useRef<{ startY: number; startPos: number; moved: boolean } | null>(null);
  const dialPosRef = useRef(dialPos);
  const arcRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    dialPosRef.current = dialPos;
  }, [dialPos]);

  // Sync dial center smoothly whenever page activeSection changes (while not dragging)
  useEffect(() => {
    if (!dragRef.current) {
      dialPosRef.current = activeIdx;
      setDialPos(activeIdx);
    }
  }, [activeIdx]);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = (delay = 220) => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      if (!dragRef.current) setOpen(false);
    }, delay);
  };

  const clearHold = () => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  };

  const jumpToIndex = (idx: number) => {
    const clamped = Math.max(0, Math.min(chapters.length - 1, idx));
    dialPosRef.current = clamped;
    setDialPos(clamped);
    const id = chapters[clamped].id;
    arcRef.current?.querySelector<HTMLAnchorElement>(`a[href="#${id}"]`)?.click();
  };

  // Mouse wheel directly over the open wheel ticks chapter-by-chapter without scrolling the page
  useEffect(() => {
    const el = arcRef.current;
    if (!el || !open) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();
      wheelAccRef.current += e.deltaY;
      if (Math.abs(wheelAccRef.current) < 42) return;
      const dir = wheelAccRef.current > 0 ? 1 : -1;
      wheelAccRef.current = 0;
      const current = Math.round(dialPosRef.current);
      const next = Math.max(0, Math.min(chapters.length - 1, current + dir));
      if (next !== current) jumpToIndex(next);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  });

  const onArcPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a")) return;
    dragRef.current = { startY: e.clientY, startPos: dialPosRef.current, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onArcPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d) return;
    const dy = d.startY - e.clientY;
    if (Math.abs(dy) > 4) d.moved = true;
    // Drag up -> advance forward (like rotating a vertical camera wheel)
    const nextPos = Math.max(0, Math.min(chapters.length - 1, d.startPos + dy / 52));
    dialPosRef.current = nextPos;
    setDialPos(nextPos);
  };

  const onArcPointerUp = () => {
    const d = dragRef.current;
    dragRef.current = null;
    if (!d) return;
    if (d.moved) {
      jumpToIndex(Math.round(dialPosRef.current));
    }
  };

  // Precompute precision radial lens ticks that rotate live with dialPos
  const ticks = Array.from({ length: TOTAL_TICKS + 1 }, (_, i) => {
    const frac = i / TOTAL_TICKS;
    const baseDeg = 114 + frac * 132;
    const rotDeg = baseDeg - (dialPos - Math.floor(dialPos)) * (STEP_DEG / 4);
    const isMajor = i % 4 === 0;
    const r0 = isMajor ? RIM_R - 14 : RIM_R - 8;
    const a = rad(rotDeg);
    return {
      i,
      isMajor,
      x1: (CX + Math.cos(a) * r0).toFixed(1),
      y1: (CY + Math.sin(a) * r0).toFixed(1),
      x2: (CX + Math.cos(a) * (RIM_R - 1)).toFixed(1),
      y2: (CY + Math.sin(a) * (RIM_R - 1)).toFixed(1),
    };
  });

  const roundedActive = Math.round(dialPos);
  const maxIdx = Math.max(1, chapters.length - 1);
  const thumbPct = (roundedActive / maxIdx) * 100;

  return (
    <aside
      className={`chapter-edge${open ? " is-open" : ""}`}
      aria-label="Chapter navigation"
      onMouseEnter={() => {
        clearCloseTimer();
        setOpen(true);
      }}
      onMouseLeave={() => scheduleClose(220)}
      onFocus={() => {
        clearCloseTimer();
        setOpen(true);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          scheduleClose(120);
        }
      }}
    >
      {/* Invisible right-edge hover trigger + 2px hairline indicator */}
      <div
        className="chapter-edge__trigger"
        onTouchStart={() => {
          clearHold();
          holdTimerRef.current = window.setTimeout(() => setOpen(true), 240);
        }}
        onTouchEnd={clearHold}
        onTouchCancel={clearHold}
      >
        <div className="chapter-edge__track" aria-hidden="true">
          <span
            className="chapter-edge__thumb"
            style={{ top: `${thumbPct}%`, transform: `translateY(-${thumbPct}%)` }}
          />
        </div>
      </div>

      {/* Curved iOS Camera-style rotary wheel (flat obsidian + volt, zero slop glow) */}
      <div
        ref={arcRef}
        className="chapter-arc"
        aria-hidden={!open}
        onPointerDown={onArcPointerDown}
        onPointerMove={onArcPointerMove}
        onPointerUp={onArcPointerUp}
        onPointerCancel={onArcPointerUp}
      >
        <svg
          className="chapter-arc__svg"
          viewBox="0 0 336 480"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Matte obsidian semicircle + crisp hairline rim (open on right screen edge) */}
          <path
            d={`M ${CX} ${CY - RIM_R} A ${RIM_R} ${RIM_R} 0 0 0 ${CX} ${CY + RIM_R} Z`}
            fill="rgba(8, 9, 13, 0.94)"
          />
          <path
            d={`M ${CX} ${CY - RIM_R} A ${RIM_R} ${RIM_R} 0 0 0 ${CX} ${CY + RIM_R}`}
            stroke="rgba(242, 241, 234, 0.24)"
            strokeWidth="1.25"
          />

          {/* Subtle flat inner hub ring */}
          <circle
            cx={CX}
            cy={CY}
            r="66"
            fill="none"
            stroke="rgba(242, 241, 234, 0.14)"
            strokeWidth="1"
          />

          {/* Precision rotating camera-lens radial ticks */}
          <g>
            {ticks.map((t) => (
              <line
                key={t.i}
                x1={t.x1}
                y1={t.y1}
                x2={t.x2}
                y2={t.y2}
                stroke={t.isMajor ? "rgba(242, 241, 234, 0.65)" : "rgba(242, 241, 234, 0.24)"}
                strokeWidth={t.isMajor ? "1.5" : "1"}
              />
            ))}
          </g>

          {/* Flat solid volt active marker tick + tapered needle */}
          <line
            x1={CX - RIM_R + 1}
            y1={CY}
            x2={CX - RIM_R + 22}
            y2={CY}
            stroke="#d8ff2a"
            strokeWidth="2.5"
          />
          <polygon
            points={`${CX},${CY - 3} ${CX - 66},${CY} ${CX},${CY + 3}`}
            fill="#d8ff2a"
          />
        </svg>

        {/* Live scroll percentage readout in inner hub (updated by ScrollEngine directly) */}
        <span className="chapter-arc__pct" data-scroll-pct aria-live="polite">
          00%
        </span>

        {/* Curved clickable chapter stops rotating along the arc */}
        <div className="chapter-arc__stops">
          {chapters.map((c, i) => {
            const delta = i - dialPos;
            const absD = Math.abs(delta);
            const deg = 180 - delta * STEP_DEG;
            const a = rad(deg);
            const x = CX + Math.cos(a) * LABEL_R;
            const y = CY + Math.sin(a) * LABEL_R;
            const isNow = i === roundedActive;
            const opacity = absD > 3.2 ? 0 : Math.max(0.24, 1 - absD * 0.24);
            return (
              <a
                key={c.id}
                href={`#${c.id}`}
                tabIndex={open ? 0 : -1}
                className={`chapter-arc__stop${isNow ? " is-now" : ""}`}
                style={{
                  left: `${x}px`,
                  top: `${y}px`,
                  opacity,
                  pointerEvents: absD > 3.2 ? "none" : "auto",
                }}
                onClick={() => {
                  dialPosRef.current = i;
                  setDialPos(i);
                }}
              >
                <span className="chapter-arc__stop-code">{c.code}</span>
                <span className="chapter-arc__stop-label">{c.label}</span>
              </a>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
