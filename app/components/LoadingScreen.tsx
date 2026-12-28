"use client";

import { useEffect, useState } from "react";

/**
 * LoadingScreen — Self-opening CSS kinetic split-shutter boot sequence (~0.98s).
 * CSS keyframes drive the split/hide so the splash screen can never freeze even
 * during Fast Refresh, slow mobile networks, or JS hydration hiccups.
 */
export default function LoadingScreen() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const doneTimer = setTimeout(() => setDone(true), 1020);
    return () => clearTimeout(doneTimer);
  }, []);

  if (done) return null;

  return (
    <div className="shutter-loader" aria-hidden="true">
      <div className="shutter-loader__half shutter-loader__half--top" />
      <div className="shutter-loader__half shutter-loader__half--bottom" />
      <div className="shutter-loader__core">
        <span className="shutter-loader__tag">SYS.INIT // ONLINE</span>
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
