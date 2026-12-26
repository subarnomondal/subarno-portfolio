"use client";

import { useEffect, useState } from "react";

/**
 * LoadingScreen — Fast kinetic split-shutter boot sequence (~0.95s total).
 */
export default function LoadingScreen() {
  const [phase, setPhase] = useState<"boot" | "open" | "done">("boot");

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      const doneNow = setTimeout(() => setPhase("done"), 0);
      return () => clearTimeout(doneNow);
    }

    const openTimer = setTimeout(() => setPhase("open"), 550);
    const doneTimer = setTimeout(() => setPhase("done"), 1150);
    return () => {
      clearTimeout(openTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      className={`shutter-loader ${phase === "open" ? "shutter-loader--open" : ""}`}
      aria-hidden="true"
    >
      <div className="shutter-loader__half shutter-loader__half--top" />
      <div className="shutter-loader__half shutter-loader__half--bottom" />
      <div className="shutter-loader__core">
        <span className="shutter-loader__tag">SYS.INIT // KOLKATA 22.57°N</span>
        <div className="shutter-loader__mark">
          SM<span className="shutter-loader__slash">{"//"}</span>27
        </div>
        <div className="shutter-loader__track">
          <div className="shutter-loader__fill" />
        </div>
      </div>
    </div>
  );
}
