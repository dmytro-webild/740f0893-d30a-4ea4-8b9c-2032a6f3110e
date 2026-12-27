"use client";

import { useEffect, useRef } from "react";

type Point = { x: number; y: number; t: number };

const TRAIL_LIFE_MS = 280;
const MAX_POINTS = 28;
const MIN_DIST = 3;

export default function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const fine = window.matchMedia("(pointer: fine) and (hover: hover)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduced.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = window.innerWidth;
    let h = window.innerHeight;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const points: Point[] = [];
    let raf = 0;

    const draw = (now: number) => {
      ctx.clearRect(0, 0, w, h);
      while (points.length > 0 && now - points[0].t > TRAIL_LIFE_MS) {
        points.shift();
      }

      if (points.length >= 2) {
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        for (let i = 1; i < points.length; i++) {
          const p0 = points[i - 1];
          const p1 = points[i];
          const age = Math.min(1, Math.max(0, (now - p1.t) / TRAIL_LIFE_MS));
          const life = 1 - age;
          const progress = i / points.length;

          // Blend softly from violet (#8B7BFF) at the tail to cyan (#64CFFF) near the pointer
          const r = Math.round(139 + (100 - 139) * progress);
          const g = Math.round(123 + (207 - 123) * progress);
          const b = Math.round(255 + (255 - 255) * progress);
          const alpha = life * progress * 0.48;
          const lineW = 0.6 + life * progress * 1.9;

          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = lineW;
          ctx.stroke();
        }
      }

      if (points.length > 0) {
        raf = requestAnimationFrame(draw);
      } else {
        raf = 0;
      }
    };

    const wake = () => {
      if (!raf && !document.hidden) {
        raf = requestAnimationFrame(draw);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const now = performance.now();
      const last = points[points.length - 1];
      if (last && Math.hypot(e.clientX - last.x, e.clientY - last.y) < MIN_DIST) return;
      points.push({ x: e.clientX, y: e.clientY, t: now });
      if (points.length > MAX_POINTS) points.shift();
      wake();
    };

    const onLeave = () => {
      points.length = 0;
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      ctx.clearRect(0, 0, w, h);
    };

    const onPreferenceChange = () => {
      if (!fine.matches || reduced.matches) onLeave();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", resize);
    fine.addEventListener("change", onPreferenceChange);
    reduced.addEventListener("change", onPreferenceChange);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", resize);
      fine.removeEventListener("change", onPreferenceChange);
      reduced.removeEventListener("change", onPreferenceChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[55] hidden [@media(pointer:fine)_and_(hover:hover)]:block"
    />
  );
}
