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

  // Live canvas-driven tab favicon animation for Chrome/Edge/Firefox (browsers ignore SVG tab animations).
  // Skips Safari/iPadOS & prefers-reduced-motion; pauses automatically when the tab is hidden.
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ua = navigator.userAgent;
    const isAppleMobile =
      /iPad|iPhone|iPod/.test(ua) ||
      (navigator.maxTouchPoints > 1 && /Safari/.test(ua) && !/Chrome|Edg|Firefox/.test(ua));
    if (prefersReduced || isAppleMobile) return;

    const canvas = document.createElement("canvas");
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Update every link[rel~="icon"] in place on each tick so Next.js 16 streaming
    // metadata can never re-insert /icon.svg or /favicon.ico over our live frame.
    const savedIcons = new Map<
      HTMLLinkElement,
      { href: string; type: string | null; sizes: string | null }
    >();
    let fallbackLink: HTMLLinkElement | null = null;

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, 64, 64);

      // Matte obsidian chamfered plate with calm thin hairline frame
      ctx.beginPath();
      ctx.moveTo(10, 2);
      ctx.lineTo(54, 2);
      ctx.lineTo(62, 10);
      ctx.lineTo(62, 54);
      ctx.lineTo(54, 62);
      ctx.lineTo(10, 62);
      ctx.lineTo(2, 54);
      ctx.lineTo(2, 10);
      ctx.closePath();
      ctx.fillStyle = "#08090d";
      ctx.fill();
      ctx.strokeStyle = "rgba(0, 240, 255, 0.55)";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Smooth 2.4s wave: brackets expand/contract clearly at 16x16 while energy travels < -> / -> >
      const cyc = (t % 2.4) / 2.4;
      const spread = (Math.sin(cyc * Math.PI * 2 - Math.PI / 2) * 0.5 + 0.5) * 4.5;
      const pulse = (center: number) => {
        const d = Math.min(Math.abs(cyc - center), 1 - Math.abs(cyc - center));
        return Math.max(0, 1 - d / 0.2);
      };
      const lGlow = pulse(0.18);
      const mGlow = pulse(0.5);
      const rGlow = pulse(0.82);

      // Left bracket (<) slides left/right and flashes bright cyan -> white
      ctx.lineWidth = 6.5;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = lGlow > 0.35 ? "#d6fcff" : "#00f0ff";
      ctx.globalAlpha = 0.65 + lGlow * 0.35;
      ctx.beginPath();
      ctx.moveTo(21 - spread, 21);
      ctx.lineTo(10 - spread, 32);
      ctx.lineTo(21 - spread, 43);
      ctx.stroke();

      // Right bracket (>) slides right/left and flashes coral -> white
      ctx.strokeStyle = rGlow > 0.35 ? "#ffd4e1" : "#ff2a6d";
      ctx.globalAlpha = 0.65 + rGlow * 0.35;
      ctx.beginPath();
      ctx.moveTo(43 + spread, 21);
      ctx.lineTo(54 + spread, 32);
      ctx.lineTo(43 + spread, 43);
      ctx.stroke();

      // Bold center acid-volt slash (anchored brand core, flares bright on beat)
      const sScale = 1 + mGlow * 0.1;
      ctx.save();
      ctx.translate(32, 32);
      ctx.scale(sScale, sScale);
      ctx.translate(-32, -32);
      ctx.globalAlpha = 0.8 + mGlow * 0.2;
      ctx.fillStyle = mGlow > 0.35 ? "#f5ffaa" : "#d8ff2a";
      ctx.beginPath();
      ctx.moveTo(35, 11);
      ctx.lineTo(45, 11);
      ctx.lineTo(29, 53);
      ctx.lineTo(19, 53);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      ctx.globalAlpha = 1;

      // Update every existing icon link in place (never removes React-owned nodes)
      const dataUrl = canvas.toDataURL("image/png");
      const iconLinks = Array.from(
        document.head.querySelectorAll<HTMLLinkElement>('link[rel~="icon"]')
      );
      if (iconLinks.length === 0) {
        if (!fallbackLink) {
          fallbackLink = document.createElement("link");
          fallbackLink.rel = "icon";
          fallbackLink.dataset.animFavicon = "1";
          document.head.appendChild(fallbackLink);
        }
        iconLinks.push(fallbackLink);
      }
      for (const el of iconLinks) {
        if (el !== fallbackLink && !savedIcons.has(el)) {
          savedIcons.set(el, {
            href: el.getAttribute("href") ?? "",
            type: el.getAttribute("type"),
            sizes: el.getAttribute("sizes"),
          });
        }
        if (el.getAttribute("type") !== "image/png") el.setAttribute("type", "image/png");
        if (el.getAttribute("sizes") !== "64x64") el.setAttribute("sizes", "64x64");
        el.href = dataUrl;
      }
    };

    const start = performance.now();
    const tick = () => {
      if (document.hidden) return;
      drawFrame((performance.now() - start) / 1000);
    };
    const onVis = () => {
      if (!document.hidden) tick();
    };

    tick();
    const timer = window.setInterval(tick, 140);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVis);
      fallbackLink?.remove();
      for (const [el, prev] of savedIcons) {
        el.setAttribute("href", prev.href);
        if (prev.type !== null) el.setAttribute("type", prev.type);
        else el.removeAttribute("type");
        if (prev.sizes !== null) el.setAttribute("sizes", prev.sizes);
        else el.removeAttribute("sizes");
      }
    };
  }, []);

  return null;
}
