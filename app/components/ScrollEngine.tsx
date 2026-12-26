"use client";

import { useEffect } from "react";

interface ScrollEngineProps {
  heroProgressRef: React.MutableRefObject<number>;
  onActiveSection: (id: string) => void;
  onPercentChange: (pct: number) => void;
}

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

/**
 * ScrollEngine — Zero-dependency 60fps scroll choreography driver.
 * Updates CSS custom properties directly on DOM nodes (`--page-p`, `--scroll-v`,
 * and per-stage `--p` on every `[data-scroll-stage]`) so heavy scroll-scrubbed
 * transforms never trigger React re-renders.
 */
export default function ScrollEngine({
  heroProgressRef,
  onActiveSection,
  onPercentChange,
}: ScrollEngineProps) {
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    const stages = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll-stage]"));
    const sectionEls = Array.from(document.querySelectorAll<HTMLElement>("section[id]"));
    const revealEls = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));

    // One-shot IntersectionObserver for secondary staggered text reveals
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -6% 0px" }
    );
    for (const el of revealEls) {
      if (prefersReduced) {
        el.classList.add("is-in");
      } else {
        io.observe(el);
      }
    }

    const hTracks = Array.from(document.querySelectorAll<HTMLElement>("[data-h-track]"));
    const hCards = hTracks.flatMap((t) =>
      Array.from(t.querySelectorAll<HTMLElement>("[data-h-card]"))
    );
    const measureTracks = () => {
      for (const track of hTracks) {
        const maxShift = Math.max(0, track.scrollWidth - window.innerWidth);
        track.style.setProperty("--h-shift", `${-maxShift}px`);
      }
    };
    measureTracks();

    let lastY = window.scrollY;
    let smoothV = 0;
    let lastActive = "";
    let lastPct = -1;
    let raf = 0;
    let dirty = true;

    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const vh = window.innerHeight;
      const maxScroll = Math.max(document.documentElement.scrollHeight - vh, 1);
      const pageP = clamp01(y / maxScroll);
      const pct = Math.round(pageP * 100);

      root.style.setProperty("--page-p", pageP.toFixed(4));
      root.style.setProperty("--scroll-y", `${y.toFixed(1)}px`);

      if (pct !== lastPct) {
        lastPct = pct;
        onPercentChange(pct);
      }

      // Clamped velocity drives kinetic skew on marquee strips
      const rawV = Math.max(-1, Math.min(1, (y - lastY) / 48));
      lastY = y;
      smoothV += (rawV - smoothV) * 0.25;
      if (Math.abs(smoothV) < 0.004) smoothV = 0;
      root.style.setProperty("--scroll-v", prefersReduced ? "0" : smoothV.toFixed(4));

      // Per-stage normalized progress:
      // sticky stages scrub 0->1 while top passes 0 down to -(height - vh);
      // normal flow stages scrub 0->1 across viewport entry -> exit.
      for (const el of stages) {
        if (prefersReduced) {
          el.style.setProperty("--p", "0.5");
          if (el.dataset.scrollStage === "hero") heroProgressRef.current = 0;
          continue;
        }
        const rect = el.getBoundingClientRect();
        const mode = el.dataset.scrollMode;
        const p =
          mode === "pin"
            ? clamp01(-rect.top / Math.max(rect.height - vh, 1))
            : clamp01((vh - rect.top) / Math.max(vh + rect.height, 1));
        el.style.setProperty("--p", p.toFixed(4));
        if (el.dataset.scrollStage === "hero") {
          heroProgressRef.current = p;
        }
      }

      // Immersive 3D side-scroll depth: compute each card's normalized offset from
      // horizontal viewport center (-1 = left edge, 0 = dead center, +1 = right edge).
      if (!prefersReduced) {
        const halfVw = Math.max(window.innerWidth * 0.52, 1);
        for (const card of hCards) {
          const r = card.getBoundingClientRect();
          const cx = Math.max(-1, Math.min(1, (r.left + r.width * 0.5 - window.innerWidth * 0.5) / halfVw));
          const focus = 1 - Math.abs(cx);
          card.style.setProperty("--cx", cx.toFixed(3));
          card.style.setProperty("--focus", focus.toFixed(3));
        }
      } else {
        for (const card of hCards) {
          card.style.setProperty("--cx", "0");
          card.style.setProperty("--focus", "1");
        }
      }

      // Determine active chapter near upper-mid viewport
      const probe = vh * 0.38;
      let current = sectionEls[0]?.id ?? "hero";
      for (const sec of sectionEls) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probe && rect.bottom > probe * 0.3) {
          current = sec.id;
        }
      }
      if (current !== lastActive) {
        lastActive = current;
        onActiveSection(current);
      }

      if (Math.abs(smoothV) > 0.004 && !prefersReduced) {
        raf = requestAnimationFrame(update);
      } else {
        dirty = false;
      }
    };

    const schedule = () => {
      if (!dirty) {
        dirty = true;
      }
      if (!raf) {
        raf = requestAnimationFrame(update);
      }
    };

    const onResize = () => {
      measureTracks();
      schedule();
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    update();

    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", onResize);
    };
  }, [heroProgressRef, onActiveSection, onPercentChange]);

  return null;
}
