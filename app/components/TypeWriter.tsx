"use client";

import { useEffect, useState } from "react";

interface TypeWriterProps {
  text: string;
  speed?: number;
  delay?: number;
  className?: string;
}

/**
 * TypeWriter — Animates text character by character with a blinking cursor.
 * Full text is immediately available via aria-label for accessibility.
 */
export default function TypeWriter({
  text,
  speed = 30,
  delay = 800,
  className = "",
}: TypeWriterProps) {
  const [displayed, setDisplayed] = useState("");
  const [started, setStarted] = useState(false);
  const done = started && displayed.length >= text.length;

  useEffect(() => {
    const delayTimer = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(delayTimer);
  }, [delay]);

  useEffect(() => {
    if (!started || done) return;
    const timer = setTimeout(() => {
      setDisplayed(text.slice(0, displayed.length + 1));
    }, speed);
    return () => clearTimeout(timer);
  }, [started, done, displayed, text, speed]);

  return (
    <span className={className} aria-label={text} role="text">
      <span aria-hidden="true">
        {displayed}
        <span className={`typewriter-cursor ${done ? "blink" : ""}`}>|</span>
      </span>
    </span>
  );
}
