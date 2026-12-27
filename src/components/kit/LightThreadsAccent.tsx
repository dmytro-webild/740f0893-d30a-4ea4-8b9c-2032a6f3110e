"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { samplePath, type Ctrl } from "@/components/kit/strandPath";

const SPINE_A: Ctrl[] = [
  { x: 0.92, y: 0.04, w: 0.08, g: 0.5 },
  { x: 0.86, y: 0.22, w: 0.14, g: 0.7 },
  { x: 0.12, y: 0.44, w: 0.16, g: 0.85 },
  { x: 0.88, y: 0.68, w: 0.14, g: 0.75 },
  { x: 0.16, y: 0.9, w: 0.1, g: 0.55 },
];

const SPINE_B: Ctrl[] = [
  { x: 0.96, y: 0.08, w: 0.06, g: 0.45 },
  { x: 0.8, y: 0.28, w: 0.1, g: 0.6 },
  { x: 0.18, y: 0.48, w: 0.12, g: 0.7 },
  { x: 0.92, y: 0.72, w: 0.1, g: 0.65 },
  { x: 0.22, y: 0.95, w: 0.08, g: 0.45 },
];

const buildSvgD = (spine: Ctrl[], offset: number, vw = 1000, vh = 1000) => {
  const sampled = samplePath(spine, 140);
  const pts: string[] = [];
  for (let i = 0; i < sampled.count; i++) {
    const o = i * 6;
    const x = sampled.data[o];
    const y = sampled.data[o + 1];
    const tx = sampled.data[o + 2];
    const ty = sampled.data[o + 3];
    const w = sampled.data[o + 4];
    // perpendicular normal
    const nx = -ty;
    const ny = tx;
    const px = (x + nx * w * offset * 0.55) * vw;
    const py = (y + ny * w * offset * 0.35) * vh;
    pts.push(`${i === 0 ? "M" : "L"}${px.toFixed(1)},${py.toFixed(1)}`);
  }
  return pts.join(" ");
};

const OFFSETS = [-0.85, -0.42, 0, 0.42, 0.85];

export default function LightThreadsAccent() {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarse = window.matchMedia("(pointer: coarse)");
    const update = () => setEnabled(!reduced.matches && !coarse.matches);
    update();
    reduced.addEventListener("change", update);
    coarse.addEventListener("change", update);
    return () => {
      reduced.removeEventListener("change", update);
      coarse.removeEventListener("change", update);
    };
  }, []);

  const threads = useMemo(() => {
    const a = OFFSETS.map((off, i) => ({
      id: `a-${i}`,
      d: buildSvgD(SPINE_A, off),
      stroke: i % 2 === 0 ? "#64CFFF" : "#8B7BFF",
      opacity: i === 2 ? 0.28 : 0.14,
      width: i === 2 ? 1.35 : 0.85,
      lag: 0.94 + i * 0.03,
    }));
    const b = OFFSETS.slice(1, 4).map((off, i) => ({
      id: `b-${i}`,
      d: buildSvgD(SPINE_B, off),
      stroke: i === 1 ? "#8B7BFF" : "#64CFFF",
      opacity: 0.12,
      width: 0.75,
      lag: 0.86 + i * 0.05,
    }));
    return [...a, ...b];
  }, []);

  useEffect(() => {
    if (!enabled) return;
    let raf = 0;
    let lengths: number[] = [];
    let lastOffsets: number[] = [];

    const sync = () => {
      raf = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const drawAmt = 0.18 + progress * 0.82;
      pathRefs.current.forEach((p, i) => {
        if (!p || !lengths[i]) return;
        const len = lengths[i];
        const eased = Math.min(1, drawAmt * threads[i].lag);
        const nextOffset = len * (1 - eased);
        if (Math.abs(nextOffset - (lastOffsets[i] ?? -1)) < 0.5) return;
        lastOffsets[i] = nextOffset;
        p.style.strokeDashoffset = nextOffset.toFixed(1);
      });
    };

    const initRaf = requestAnimationFrame(() => {
      lengths = pathRefs.current.map((p) => (p ? p.getTotalLength() : 0));
      lastOffsets = lengths.map((l) => l * 0.82);
      pathRefs.current.forEach((p, i) => {
        if (!p || !lengths[i]) return;
        p.style.strokeDasharray = `${lengths[i]}`;
        p.style.strokeDashoffset = `${lastOffsets[i]}`;
      });
      sync();
    });

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(sync);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(initRaf);
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [enabled, threads]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] overflow-hidden opacity-80"
      style={{
        maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.85) 22%, rgba(0,0,0,0.8) 78%, rgba(0,0,0,0.2) 100%)",
        WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.85) 22%, rgba(0,0,0,0.8) 78%, rgba(0,0,0,0.2) 100%)",
      }}
    >
      <svg
        ref={svgRef}
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        className="h-full w-full"
        fill="none"
      >
        <g>
          {threads.map((t, i) => (
            <path
              key={t.id}
              ref={(el) => {
                pathRefs.current[i] = el;
              }}
              d={t.d}
              stroke={t.stroke}
              strokeOpacity={t.opacity}
              strokeWidth={t.width}
              strokeLinecap="round"
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
