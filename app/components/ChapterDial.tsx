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

const W = 356;
const H = 496;
const CX = W;
const CY = H / 2;
const RIM_R = 238;
const HUB_R = 64;
const LABEL_R = 198;
const STEP_DEG = 20;
const TICKS_PER_STEP = 5;
const MINOR_DEG = STEP_DEG / TICKS_PER_STEP; // 4 deg exact

const rad = (deg: number) => (deg * Math.PI) / 180;

/**
 * ChapterDial — Hidden at rest except for a 2px flush-right edge indicator.
 * Moving the cursor to the right edge (or focusing / long-pressing >= 1024px)
 * opens an iOS Camera-style curved rotary wheel whose scale ticks and chapter
 * stops are mathematically locked 1:1 (1 major tick = 1 chapter = 20 deg).
 */
export default function ChapterDial({ chapters, activeSection }: ChapterDialProps) {
  const maxIdx = Math.max(1, chapters.length - 1);
  const activeIdx = Math.max(
    0,
    chapters.findIndex((c) => c.id === activeSection)
  );
  const [open, setOpen] = useState(false);
  const [dialPos, setDialPos] = useState(activeIdx);
  const [isDragging, setIsDragging] = useState(false);
  const closeTimerRef = useRef<number | null>(null);
  const holdTimerRef = useRef<number | null>(null);
  const wheelJumpTimerRef = useRef<number | null>(null);
  const wheelAccRef = useRef(0);
  const dragRef = useRef<{ startY: number; startPos: number; moved: boolean } | null>(null);
  const dialPosRef = useRef(dialPos);
  const arcRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLElement>(null);

  const canHover = () =>
    typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  useEffect(() => {
    dialPosRef.current = dialPos;
  }, [dialPos]);

  // Keep wheel centered on the page's active chapter when idle
  useEffect(() => {
    if (!dragRef.current && wheelJumpTimerRef.current === null) {
      dialPosRef.current = activeIdx;
      setDialPos(activeIdx);
    }
  }, [activeIdx]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
      if (holdTimerRef.current !== null) window.clearTimeout(holdTimerRef.current);
      if (wheelJumpTimerRef.current !== null) window.clearTimeout(wheelJumpTimerRef.current);
    };
  }, []);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = (delay = 220) => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      if (!dragRef.current && wheelJumpTimerRef.current === null) setOpen(false);
    }, delay);
  };

  const clearHold = () => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  };

  const clearWheelJump = () => {
    if (wheelJumpTimerRef.current !== null) {
      window.clearTimeout(wheelJumpTimerRef.current);
      wheelJumpTimerRef.current = null;
    }
  };

  const jumpToIndex = (idx: number) => {
    clearWheelJump();
    const clamped = Math.max(0, Math.min(maxIdx, idx));
    dialPosRef.current = clamped;
    setDialPos(clamped);
    const id = chapters[clamped].id;
    arcRef.current?.querySelector<HTMLAnchorElement>(`a[href="#${id}"]`)?.click();
  };

  // Mouse wheel spins freely across chapters, then cuts once the spin settles
  useEffect(() => {
    const el = arcRef.current;
    if (!el || !open) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();
      wheelAccRef.current += e.deltaY;
      if (Math.abs(wheelAccRef.current) < 36) return;
      const dir = wheelAccRef.current > 0 ? 1 : -1;
      wheelAccRef.current = 0;
      const current = Math.round(dialPosRef.current);
      const next = Math.max(0, Math.min(maxIdx, current + dir));
      dialPosRef.current = next;
      setDialPos(next);
      clearWheelJump();
      wheelJumpTimerRef.current = window.setTimeout(() => {
        wheelJumpTimerRef.current = null;
        if (next !== activeIdx) {
          const id = chapters[next].id;
          arcRef.current?.querySelector<HTMLAnchorElement>(`a[href="#${id}"]`)?.click();
        }
      }, 220);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [open, activeIdx, chapters, maxIdx]);

  const onArcPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a")) return;
    clearWheelJump();
    dragRef.current = { startY: e.clientY, startPos: dialPosRef.current, moved: false };
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onArcPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d) return;
    const dy = d.startY - e.clientY;
    if (Math.abs(dy) > 3) d.moved = true;
    // Drag up -> rotate forward (physical vertical wheel on right edge)
    const nextPos = Math.max(0, Math.min(maxIdx, d.startPos + dy / 56));
    dialPosRef.current = nextPos;
    setDialPos(nextPos);
  };

  // Close immediately on any outside tap/click (fixes sticky wheel on touch tablets)
  useEffect(() => {
    if (!open) return;
    const onOutside = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) {
        clearCloseTimer();
        clearWheelJump();
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        clearCloseTimer();
        clearWheelJump();
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", onOutside, true);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onOutside, true);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const onArcPointerUp = () => {
    const d = dragRef.current;
    dragRef.current = null;
    setIsDragging(false);
    if (!d) return;
    if (d.moved) {
      jumpToIndex(Math.round(dialPosRef.current));
      if (!canHover()) scheduleClose(280);
    }
  };

  // Bounded precision scale: 1 major tick locked to every chapter stop (00..06)
  const totalTicks = maxIdx * TICKS_PER_STEP;
  const roundedActive = Math.round(dialPos);
  const ticks = Array.from({ length: totalTicks + 1 }, (_, t) => {
    const chapterPos = t / TICKS_PER_STEP;
    const deg = 180 - (chapterPos - dialPos) * STEP_DEG;
    if (deg < 98 || deg > 262) return null;
    const edgeDist = Math.min(deg - 98, 262 - deg);
    const fade = edgeDist < 16 ? edgeDist / 16 : 1;
    const isMajor = t % TICKS_PER_STEP === 0;
    const isActiveTick = isMajor && Math.abs(chapterPos - dialPos) < 0.18;
    const len = isMajor ? 16 : 8;
    const a = rad(deg);
    const rOuter = RIM_R - 1;
    const rInner = rOuter - len;
    return {
      t,
      isMajor,
      isActiveTick,
      fade,
      x1: (CX + Math.cos(a) * rInner).toFixed(2),
      y1: (CY + Math.sin(a) * rInner).toFixed(2),
      x2: (CX + Math.cos(a) * rOuter).toFixed(2),
      y2: (CY + Math.sin(a) * rOuter).toFixed(2),
    };
  }).filter((x): x is NonNullable<typeof x> => x !== null);

  // Subtle decorative ruler end-caps slightly outside [00..06] so endpoints feel machined
  const thumbPct = (roundedActive / maxIdx) * 100;

  return (
    <aside
      ref={rootRef}
      className={`chapter-edge${open ? " is-open" : ""}${isDragging ? " is-dragging" : ""}`}
      aria-label="Chapter navigation"
      onMouseEnter={() => {
        if (!canHover()) return;
        clearCloseTimer();
        setOpen(true);
      }}
      onMouseLeave={() => {
        if (!canHover()) return;
        scheduleClose(220);
      }}
      onFocus={() => {
        if (!canHover()) return;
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

      {/* Curved iOS Camera-style rotary wheel (flat obsidian + volt, exact 1:1 scale) */}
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
          viewBox={`0 0 ${W} ${H}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Matte obsidian semicircle + crisp hairline rim (open along right screen edge) */}
          <path
            d={`M ${CX} ${CY - RIM_R} A ${RIM_R} ${RIM_R} 0 0 0 ${CX} ${CY + RIM_R} Z`}
            fill="rgba(8, 9, 13, 0.94)"
          />
          <path
            d={`M ${CX} ${CY - RIM_R} A ${RIM_R} ${RIM_R} 0 0 0 ${CX} ${CY + RIM_R}`}
            stroke="rgba(242, 241, 234, 0.26)"
            strokeWidth="1.25"
          />

          {/* Subtle flat inner hub arc */}
          <path
            d={`M ${CX} ${CY - HUB_R} A ${HUB_R} ${HUB_R} 0 0 0 ${CX} ${CY + HUB_R}`}
            stroke="rgba(242, 241, 234, 0.16)"
            strokeWidth="1"
          />

          {/* Machined scale ticks locked 1:1 to chapters (1 major = 20 deg, 4 minor = 4 deg each) */}
          <g>
            {ticks.map((tk) => (
              <line
                key={tk.t}
                x1={tk.x1}
                y1={tk.y1}
                x2={tk.x2}
                y2={tk.y2}
                stroke={
                  tk.isActiveTick
                    ? "#d8ff2a"
                    : tk.isMajor
                      ? `rgba(242, 241, 234, ${(0.72 * tk.fade).toFixed(2)})`
                      : `rgba(242, 241, 234, ${(0.28 * tk.fade).toFixed(2)})`
                }
                strokeWidth={tk.isActiveTick ? "2.5" : tk.isMajor ? "1.6" : "1"}
              />
            ))}
          </g>

          {/* Fixed 9 o'clock index caret + clean needle */}
          <line
            x1={CX - RIM_R - 7}
            y1={CY}
            x2={CX - RIM_R - 1}
            y2={CY}
            stroke="#d8ff2a"
            strokeWidth="2.5"
          />
          <line
            x1={CX - RIM_R + 1}
            y1={CY}
            x2={CX - RIM_R + 22}
            y2={CY}
            stroke="#d8ff2a"
            strokeWidth="2.5"
          />
          <polygon
            points={`${CX},${CY - 3} ${CX - HUB_R},${CY} ${CX},${CY + 3}`}
            fill="#d8ff2a"
          />
        </svg>

        {/* Live scroll percentage readout centered inside the inner hub */}
        <span className="chapter-arc__pct" data-scroll-pct aria-live="polite">
          00%
        </span>

        {/* Curved clickable chapter stops locked onto their exact major tick angle */}
        <div className="chapter-arc__stops">
          {chapters.map((c, i) => {
            const delta = i - dialPos;
            const absD = Math.abs(delta);
            const deg = 180 - delta * STEP_DEG;
            const a = rad(deg);
            const x = CX + Math.cos(a) * LABEL_R;
            const y = CY + Math.sin(a) * LABEL_R;
            const isNow = i === roundedActive;
            const opacity =
              absD > 3.35
                ? 0
                : absD > 2.6
                  ? Math.max(0.32, (3.35 - absD) * 0.72)
                  : Math.max(0.44, 1 - absD * 0.18);
            return (
              <a
                key={c.id}
                href={`#${c.id}`}
                tabIndex={open ? 0 : -1}
                className={`chapter-arc__stop${isNow ? " is-now" : ""}`}
                style={{
                  left: `${x.toFixed(2)}px`,
                  top: `${y.toFixed(2)}px`,
                  opacity: Number(opacity.toFixed(2)),
                  pointerEvents: absD > 3.35 ? "none" : "auto",
                }}
                onClick={() => {
                  clearWheelJump();
                  dialPosRef.current = i;
                  setDialPos(i);
                  if (!canHover()) setOpen(false);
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
