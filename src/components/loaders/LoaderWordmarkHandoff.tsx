"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

type LoaderWordmarkHandoffProps = {
  brand?: string;
  mark?: string;
  introDelay?: number;
  onComplete?: () => void;
};

export default function LoaderWordmarkHandoff({
  brand = "KYZYNE",
  onComplete,
}: LoaderWordmarkHandoffProps) {
  const reduced = useReducedMotion();
  const [stage, setStage] = useState<"animating" | "settled">("animating");

  useEffect(() => {
    // Immediately unblock any listening components on frame 0
    window.dispatchEvent(new Event("kit:intro"));

    const hasPlayed =
      typeof window !== "undefined" &&
      sessionStorage.getItem("kyzyne-orbit-intro-played") === "true";

    if (reduced || hasPlayed) {
      setStage("settled");
      onComplete?.();
      return;
    }

    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      setStage("settled");
      try {
        sessionStorage.setItem("kyzyne-orbit-intro-played", "true");
      } catch {
        // ignore storage restrictions
      }
      onComplete?.();
    };

    const raf = requestAnimationFrame(() => {
      if (document.fonts?.ready) {
        document.fonts.ready.then(finish).catch(finish);
      } else {
        finish();
      }
    });
    const safety = window.setTimeout(finish, 280);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(safety);
    };
  }, [reduced, onComplete]);

  const isSettled = stage === "settled" || reduced;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 flex items-start justify-end overflow-hidden pt-20 pr-3 opacity-20 sm:pt-24 sm:pr-6 sm:opacity-30 lg:items-center lg:pt-8 lg:pr-[4vw] lg:opacity-55"
    >
      <div
        className="relative flex items-center justify-center w-[210px] h-[140px] sm:w-[290px] sm:h-[185px] lg:w-[390px] lg:h-[245px]"
        style={{ perspective: "1000px" }}
      >
        {/* Orbit SVG & Accent Line Tracing */}
        <svg
          viewBox="0 0 400 240"
          className="absolute inset-0 size-full overflow-visible transition-transform duration-700 ease-out"
          style={{
            transform: isSettled
              ? "rotateX(60deg) rotateZ(-24deg) rotateY(4deg) scale(1)"
              : "rotateX(52deg) rotateZ(-18deg) rotateY(12deg) scale(1.08)",
          }}
        >
          <defs>
            <linearGradient id="kyzyne-orbit-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2fdbb8" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="75%" stopColor="#e5ad52" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#7a52ff" stopOpacity="0.8" />
            </linearGradient>

            <filter id="light-catch-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Faint ambient guide orbit */}
          <ellipse
            cx="200"
            cy="120"
            rx="170"
            ry="75"
            fill="none"
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth="1"
          />

          {/* Thin accent-colored tracing line */}
          <ellipse
            cx="200"
            cy="120"
            rx="170"
            ry="75"
            fill="none"
            stroke="url(#kyzyne-orbit-grad)"
            strokeWidth="1.8"
            strokeDasharray="812"
            strokeDashoffset={isSettled ? 0 : 812}
            style={{
              transition: isSettled
                ? "none"
                : "stroke-dashoffset 550ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          />

          {/* Light catch spark at top-right curve */}
          <g
            transform="translate(325, 52)"
            className={`transition-all duration-300 ${
              isSettled
                ? "opacity-80 scale-100"
                : "opacity-0 scale-50 animate-[pulse_0.4s_ease-out_480ms_forwards]"
            }`}
            filter="url(#light-catch-glow)"
          >
            {/* 4-point star spark */}
            <path
              d="M0 -12 L3 -3 L12 0 L3 3 L0 12 L-3 3 L-12 0 L-3 -3 Z"
              fill="#ffffff"
            />
            <circle cx="0" cy="0" r="2.5" fill="#2fdbb8" />
          </g>
        </svg>

        {/* Central White KYZYNE Wordmark */}
        <div className="relative z-10 flex items-center justify-center pointer-events-none select-none">
          <span className="font-sans font-light tracking-[0.28em] text-[length:clamp(1.25rem,0.95rem+1.6vw,2.25rem)] text-white/75 uppercase drop-shadow-[0_2px_10px_rgba(255,255,255,0.16)]">
            {brand}
          </span>
        </div>
      </div>
    </div>
  );
}
