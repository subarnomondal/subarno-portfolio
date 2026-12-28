"use client";

import { useEffect } from "react";

interface ScrollEngineProps {
  heroProgressRef: React.MutableRefObject<number>;
  onActiveSection: (id: string) => void;
  onMissionStep?: (index: number) => void;
  missionCount?: number;
  onSkillStep?: (index: number) => void;
  skillCount?: number;
}

interface TrackInfo {
  stage: HTMLElement | null;
  track: HTMLElement;
  maxShift: number;
  cards: { el: HTMLElement; restCenter: number }[];
}

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

/**
 * ScrollEngine — Zero-dependency, bidirectional 60fps scroll choreography driver.
 * - Computes horizontal 3D card depth (`--cx`, `--focus`) from cached rest geometry
 *   and stage `--p` (never reads `getBoundingClientRect()` on transformed cards),
 *   so scrolling down and reversing back to the top stay 100% symmetrical and jitter-free.
 * - Re-runs once on `scrollend` so fast upward flicks and smooth anchor jumps settle cleanly.
 */
export default function ScrollEngine({
  heroProgressRef,
  onActiveSection,
  onMissionStep,
  missionCount = 5,
  onSkillStep,
  skillCount = 5,
}: ScrollEngineProps) {
  useEffect(() => {
    // Always land at the top on refresh (strips stale #section hash while keeping direct links)
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    const nav = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;
    if (!nav || nav.type === "reload" || !window.location.hash) {
      if (window.location.hash) {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    const stages = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll-stage]"));
    const sectionEls = Array.from(document.querySelectorAll<HTMLElement>("section[id]"));
    const revealEls = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    const pctEls = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll-pct]"));

    // On phones (< 768px), reveal elements right as they enter view so scroll animations play live;
    // on tablets/desktop, reveal 320px early so fast cuts never flash blank.
    const isPhone = window.innerWidth < 768;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0, rootMargin: isPhone ? "0px 0px -4% 0px" : "320px 0px 320px 0px" }
    );
    const foldEdge = isPhone ? window.innerHeight * 0.96 : window.innerHeight + 320;
    for (const el of revealEls) {
      if (prefersReduced || el.getBoundingClientRect().top <= foldEdge) {
        el.classList.add("is-in");
      } else {
        io.observe(el);
      }
    }

    // Cache untransformed rest offsets for horizontal tracks (zero transform feedback loop)
    const hTrackEls = Array.from(document.querySelectorAll<HTMLElement>("[data-h-track]"));
    let trackInfos: TrackInfo[] = [];

    const measureTracks = () => {
      const vw = window.innerWidth;
      trackInfos = hTrackEls.map((track) => {
        const maxShift = Math.max(0, track.scrollWidth - vw);
        track.style.setProperty("--h-shift", `${-maxShift}px`);
        const cardEls = Array.from(track.querySelectorAll<HTMLElement>("[data-h-card]"));
        return {
          stage: track.closest<HTMLElement>("[data-scroll-stage]"),
          track,
          maxShift,
          cards: cardEls.map((el) => ({
            el,
            restCenter: el.offsetLeft + el.offsetWidth * 0.5,
          })),
        };
      });
    };
    measureTracks();

    let lastY = window.scrollY;
    let lastTime = performance.now();
    let smoothV = 0;
    let lastActive = "";
    let lastPct = -1;
    let lastMission = -1;
    let lastSkill = -1;
    let raf = 0;
    const smoothStageP = new Map<HTMLElement, number>();

    const update = () => {
      raf = 0;
      const now = performance.now();
      const dt = Math.min(Math.max((now - lastTime) / 1000, 0.008), 0.05);
      lastTime = now;
      const y = window.scrollY;
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      const maxScroll = Math.max(document.documentElement.scrollHeight - vh, 1);
      const pageP = clamp01(y / maxScroll);
      const pct = Math.round(pageP * 100);

      root.style.setProperty("--page-p", pageP.toFixed(4));
      root.style.setProperty("--scroll-y", `${y.toFixed(1)}px`);

      if (pct !== lastPct) {
        lastPct = pct;
        const label = `${String(pct).padStart(2, "0")}%`;
        for (const el of pctEls) el.textContent = label;
      }

      // Clamped velocity drives kinetic skew on marquee strips (decays cleanly to 0)
      const rawV = Math.max(-1, Math.min(1, (y - lastY) / 48));
      lastY = y;
      smoothV += (rawV - smoothV) * 0.25;
      if (Math.abs(smoothV) < 0.003) smoothV = 0;
      root.style.setProperty("--scroll-v", prefersReduced ? "0" : smoothV.toFixed(4));

      // Back-to-top warp bypasses inertia so landing on #hero is instantaneous
      const isWarp = root.dataset.warpJump === "1";

      // Damped, velocity-capped timeline progress so speed-scroll plays through like a film
      const stageP = new Map<HTMLElement, number>();
      let stillSettling = false;
      for (const el of stages) {
        if (prefersReduced) {
          el.style.setProperty("--p", "0.5");
          stageP.set(el, 0.5);
          if (el.dataset.scrollStage === "hero") heroProgressRef.current = 0;
          continue;
        }
        const rect = el.getBoundingClientRect();
        const mode = el.dataset.scrollMode;
        const targetP =
          mode === "pin"
            ? clamp01(-rect.top / Math.max(rect.height - vh, 1))
            : clamp01((vh - rect.top) / Math.max(vh + rect.height, 1));

        const prevP = smoothStageP.get(el);
        // Only apply damped inertia to multi-stop horizontal/guided decks (#skills, #projects) on desktop;
        // #hero, compact swipe decks (< 1024px), and regular bands track scroll 1:1 with zero stale drift
        const stageName = el.dataset.scrollStage;
        const useInertia =
          !isWarp && vw >= 1024 && (stageName === "arsenal" || stageName === "mission");
        let p: number;
        if (prevP === undefined || !useInertia) {
          p = targetP;
        } else {
          const ease = 1 - Math.exp(-dt * 9.5);
          const maxStep = dt * 1.6;
          const rawDelta = (targetP - prevP) * ease;
          const step = Math.max(-maxStep, Math.min(maxStep, rawDelta));
          p = Math.abs(targetP - prevP) < 0.0008 ? targetP : prevP + step;
          if (p !== targetP) stillSettling = true;
        }
        smoothStageP.set(el, p);
        el.style.setProperty("--p", p.toFixed(4));
        stageP.set(el, p);

        if (el.dataset.scrollStage === "hero" && root.dataset.heroPortal !== "1") {
          heroProgressRef.current = p;
        }
        // Below 1024px, #skills & #projects run as compact swipeable decks controlled by React state
        if (vw >= 1024 && el.dataset.scrollStage === "arsenal" && onSkillStep) {
          const step = Math.min(skillCount - 1, Math.round(p * (skillCount - 1)));
          if (step !== lastSkill) {
            lastSkill = step;
            onSkillStep(step);
          }
        }
        if (vw >= 1024 && el.dataset.scrollStage === "mission" && onMissionStep) {
          const step = Math.min(missionCount - 1, Math.floor(p * missionCount));
          if (step !== lastMission) {
            lastMission = step;
            onMissionStep(step);
          }
        }
      }

      // Symmetric 3D side-scroll depth from rest geometry + exact stage progress
      const halfVw = Math.max(vw * 0.52, 1);
      for (const info of trackInfos) {
        const p = info.stage ? (stageP.get(info.stage) ?? 0) : 0;
        for (const card of info.cards) {
          if (prefersReduced) {
            card.el.style.setProperty("--cx", "0");
            card.el.style.setProperty("--focus", "1");
            continue;
          }
          const screenCenter = card.restCenter - info.maxShift * p;
          const cx = Math.max(-1, Math.min(1, (screenCenter - vw * 0.5) / halfVw));
          const focus = 1 - Math.abs(cx);
          card.el.style.setProperty("--cx", cx.toFixed(3));
          card.el.style.setProperty("--focus", focus.toFixed(3));
        }
      }

      // Mobile safety net: never leave elements skipped by an anchor cut stuck hidden
      if (isPhone && !prefersReduced) {
        for (const el of revealEls) {
          if (!el.classList.contains("is-in") && el.getBoundingClientRect().top <= vh * 0.96) {
            el.classList.add("is-in");
            io.unobserve(el);
          }
        }
      }

      // Active chapter near upper-mid viewport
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

      // Keep settling smoothly until marquee skew & every timeline reach their target
      if ((stillSettling || Math.abs(smoothV) > 0.003) && !prefersReduced) {
        raf = requestAnimationFrame(update);
      }
    };

    const schedule = () => {
      if (root.dataset.warpJump === "1") {
        if (raf) cancelAnimationFrame(raf);
        update();
        return;
      }
      if (!raf) {
        lastTime = performance.now();
        raf = requestAnimationFrame(update);
      }
    };

    const onResize = () => {
      measureTracks();
      schedule();
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("scrollend", schedule, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    update();

    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("scrollend", schedule);
      window.removeEventListener("resize", onResize);
    };
  }, [heroProgressRef, onActiveSection, onMissionStep, missionCount, onSkillStep, skillCount]);

  return null;
}
