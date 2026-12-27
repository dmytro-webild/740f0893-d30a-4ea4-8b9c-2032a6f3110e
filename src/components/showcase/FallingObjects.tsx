"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import FitText from "@/components/library/osmo/utilities/FitText";

export type FallingObjectItem = {
  label?: string;
  icon?: ReactNode;
  imageSrc?: string;
};

type FallingObjectsProps = {
  lines: string[];
  items: FallingObjectItem[];
  size?: "md" | "lg";
  ariaLabel?: string;
  className?: string;
};

const TONES = [
  "border border-accent/45 bg-accent/15 text-accent",
  "border border-foreground/20 bg-card text-foreground",
  "border border-[#8B7BFF]/45 bg-[#8B7BFF]/15 text-[#c8bfff]",
  "border border-border bg-foreground text-background",
];

const SIZES = {
  md: {
    text: "text-[clamp(0.75rem,1.15vw,0.95rem)] font-mono uppercase tracking-[0.06em]",
    label: "h-[clamp(2.5rem,4.5vw,3.35rem)] px-[1.25em]",
    icon: "size-[clamp(2.5rem,4.5vw,3.35rem)] text-[clamp(1.1rem,1.8vw,1.4rem)]",
  },
  lg: {
    text: "text-[clamp(0.9rem,1.4vw,1.15rem)] font-mono uppercase tracking-[0.06em]",
    label: "h-[clamp(3rem,5.5vw,4rem)] px-[1.35em]",
    icon: "size-[clamp(3rem,5.5vw,4rem)] text-[clamp(1.25rem,2.2vw,1.7rem)]",
  },
};

type Body = {
  el: HTMLDivElement;
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  r: number;
  angle: number;
  va: number;
  dragging: boolean;
};

const seeded = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

export default function FallingObjects({
  lines,
  items,
  size = "md",
  ariaLabel = "Interactive capabilities tray",
  className = "",
}: FallingObjectsProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const elRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setStill(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setStill(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const box = boxRef.current;
    if (!box || still) return;

    const els = elRefs.current.slice(0, items.length).filter((el): el is HTMLDivElement => !!el);
    if (!els.length) return;

    let w = box.clientWidth || 640;
    let h = box.clientHeight || 280;
    let bodies: Body[] = [];
    let raf = 0;
    let last = 0;
    let inView = false;
    let started = false;
    let activeDrag: {
      body: Body;
      pointerId: number;
      ox: number;
      oy: number;
      lx: number;
      ly: number;
      lt: number;
      vx: number;
      vy: number;
    } | null = null;

    const GRAVITY = 980;
    const RESTITUTION = 0.56;
    const WALL_DAMP = 0.62;
    const FRICTION = 0.985;

    const applyTransform = (b: Body) => {
      b.el.style.opacity = "1";
      b.el.style.transform = `translate3d(${(b.x - b.w / 2).toFixed(1)}px, ${(b.y - b.h / 2).toFixed(1)}px, 0) rotate(${b.angle.toFixed(3)}rad)`;
    };

    const spawn = () => {
      w = box.clientWidth || 640;
      h = box.clientHeight || 280;
      bodies = els.map((el, i) => {
        const bw = el.offsetWidth || 100;
        const bh = el.offsetHeight || 44;
        const pad = Math.min(w * 0.14, 72);
        const usable = Math.max(80, w - pad * 2);
        const x = pad + (usable * (i + 0.5)) / Math.max(1, els.length) + (seeded(i + 1) - 0.5) * 32;
        const y = -bh - seeded(i + 9) * h * 0.55;
        return {
          el,
          x: Math.min(w - bw / 2, Math.max(bw / 2, x)),
          y,
          vx: (seeded(i + 17) - 0.5) * 90,
          vy: 40 + seeded(i + 3) * 80,
          w: bw,
          h: bh,
          r: Math.max(bw, bh) * 0.42,
          angle: (seeded(i + 5) - 0.5) * 0.35,
          va: (seeded(i + 13) - 0.5) * 1.4,
          dragging: false,
        };
      });
      bodies.forEach(applyTransform);
    };

    const step = (dt: number) => {
      for (const b of bodies) {
        if (b.dragging) continue;
        b.vy += GRAVITY * dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.angle += b.va * dt;
        b.va *= 0.985;

        const halfW = b.w * 0.48;
        const halfH = b.h * 0.5;

        // Floor bounce
        if (b.y + halfH > h - 6) {
          b.y = h - 6 - halfH;
          if (Math.abs(b.vy) < 42) {
            b.vy = 0;
            b.vx *= 0.9;
            b.va *= 0.85;
            b.angle *= 0.9;
          } else {
            b.vy = -b.vy * RESTITUTION;
            b.vx *= FRICTION;
            b.va += b.vx * 0.0022;
          }
        }

        // Walls
        if (b.x - halfW < 6) {
          b.x = 6 + halfW;
          b.vx = Math.abs(b.vx) * WALL_DAMP;
          b.va *= 0.8;
        } else if (b.x + halfW > w - 6) {
          b.x = w - 6 - halfW;
          b.vx = -Math.abs(b.vx) * WALL_DAMP;
          b.va *= 0.8;
        }

        // Ceiling (only once inside)
        if (b.y - halfH < 6 && b.vy < 0) {
          b.y = 6 + halfH;
          b.vy = -b.vy * 0.45;
        }
      }

      // Soft pill-vs-pill separation & elastic impulse
      for (let i = 0; i < bodies.length; i++) {
        const a = bodies[i];
        for (let j = i + 1; j < bodies.length; j++) {
          const b = bodies[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const rx = (a.w + b.w) * 0.46;
          const ry = (a.h + b.h) * 0.48;
          const nx = dx / Math.max(1, rx);
          const ny = dy / Math.max(1, ry);
          const distSq = nx * nx + ny * ny;
          if (distSq >= 1 || distSq < 0.0001) continue;
          const dist = Math.sqrt(distSq);
          const overlap = 1 - dist;
          const ux = nx / dist;
          const uy = ny / dist;

          const pushX = ux * overlap * rx * 0.38;
          const pushY = uy * overlap * ry * 0.38;
          if (!a.dragging) {
            a.x -= pushX;
            a.y -= pushY;
          }
          if (!b.dragging) {
            b.x += pushX;
            b.y += pushY;
          }

          const rvx = b.vx - a.vx;
          const rvy = b.vy - a.vy;
          const relNormal = rvx * ux + rvy * uy;
          if (relNormal > 0) continue;
          const impulse = -(1 + RESTITUTION * 0.65) * relNormal * 0.5;
          if (!a.dragging) {
            a.vx -= ux * impulse;
            a.vy -= uy * impulse;
            a.va -= ux * 0.08;
          }
          if (!b.dragging) {
            b.vx += ux * impulse;
            b.vy += uy * impulse;
            b.va += ux * 0.08;
          }
        }
      }

      bodies.forEach(applyTransform);
    };

    const tick = (now: number) => {
      if (!inView || document.hidden) {
        raf = 0;
        return;
      }
      const dt = last ? Math.min(0.032, Math.max(0.008, (now - last) / 1000)) : 1 / 60;
      last = now;
      step(dt);
      raf = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!raf && inView && !document.hidden) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const onDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement;
      const body = bodies.find((b) => b.el === target || b.el.contains(target));
      if (!body) return;
      const rect = box.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      body.dragging = true;
      body.vx = 0;
      body.vy = 0;
      body.va = 0;
      box.setPointerCapture(e.pointerId);
      activeDrag = {
        body,
        pointerId: e.pointerId,
        ox: body.x - px,
        oy: body.y - py,
        lx: px,
        ly: py,
        lt: performance.now(),
        vx: 0,
        vy: 0,
      };
      wake();
    };

    const onMove = (e: PointerEvent) => {
      if (!activeDrag || activeDrag.pointerId !== e.pointerId) return;
      const rect = box.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      const now = performance.now();
      const dt = Math.max(0.008, (now - activeDrag.lt) / 1000);
      activeDrag.vx = activeDrag.vx * 0.45 + ((px - activeDrag.lx) / dt) * 0.55;
      activeDrag.vy = activeDrag.vy * 0.45 + ((py - activeDrag.ly) / dt) * 0.55;
      activeDrag.lx = px;
      activeDrag.ly = py;
      activeDrag.lt = now;
      activeDrag.body.x = Math.min(w - activeDrag.body.w * 0.4, Math.max(activeDrag.body.w * 0.4, px + activeDrag.ox));
      activeDrag.body.y = Math.min(h - activeDrag.body.h * 0.4, Math.max(activeDrag.body.h * 0.4, py + activeDrag.oy));
      applyTransform(activeDrag.body);
    };

    const onUp = (e: PointerEvent) => {
      if (!activeDrag || activeDrag.pointerId !== e.pointerId) return;
      const b = activeDrag.body;
      b.dragging = false;
      b.vx = Math.max(-900, Math.min(900, activeDrag.vx * 0.72));
      b.vy = Math.max(-900, Math.min(900, activeDrag.vy * 0.72));
      b.va = b.vx * 0.003;
      activeDrag = null;
      wake();
    };

    const ro = new ResizeObserver(() => {
      w = box.clientWidth || w;
      h = box.clientHeight || h;
      for (const b of bodies) {
        b.x = Math.min(w - b.w / 2, Math.max(b.w / 2, b.x));
        b.y = Math.min(h - b.h / 2, b.y);
      }
    });
    ro.observe(box);

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) {
          if (!started) {
            started = true;
            spawn();
          }
          wake();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(box);

    box.addEventListener("pointerdown", onDown);
    box.addEventListener("pointermove", onMove);
    box.addEventListener("pointerup", onUp);
    box.addEventListener("pointercancel", onUp);
    document.addEventListener("visibilitychange", wake);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      box.removeEventListener("pointerdown", onDown);
      box.removeEventListener("pointermove", onMove);
      box.removeEventListener("pointerup", onUp);
      box.removeEventListener("pointercancel", onUp);
      document.removeEventListener("visibilitychange", wake);
    };
  }, [items, still]);

  return (
    <div
      aria-label={ariaLabel}
      role="region"
      className={`relative flex h-[17rem] md:h-[19.5rem] w-full flex-col items-center justify-start pt-8 overflow-hidden border border-border bg-[color-mix(in_srgb,var(--background)_92%,transparent)] text-foreground ${className}`}
    >
      <FitText
        lines={lines}
        className="relative z-0 px-6 text-center opacity-20 select-none pointer-events-none"
        lineClassName="font-heading font-light uppercase leading-[1] tracking-[0.06em]"
      />
      <ul className="sr-only">
        {items.map((item, i) =>
          item.label ? <li key={`${item.label}-${i}`}>{item.label}</li> : null,
        )}
      </ul>
      <div
        ref={boxRef}
        aria-hidden="true"
        className={
          still
            ? "absolute inset-x-0 bottom-0 z-10 flex flex-wrap items-end justify-center gap-2 p-5"
            : "absolute inset-0 z-10"
        }
      >
        {items.map((item, i) => (
          <div
            key={`${item.label ?? "item"}-${i}`}
            ref={(el) => {
              elRefs.current[i] = el;
            }}
            className={`flex select-none items-center justify-center gap-[0.35em] overflow-hidden whitespace-nowrap rounded-full font-body backdrop-blur-sm ${SIZES[size].text} ${TONES[i % TONES.length]} ${item.label ? SIZES[size].label : SIZES[size].icon} ${still ? "" : "absolute left-0 top-0 cursor-grab touch-none opacity-0 will-change-transform active:cursor-grabbing"}`}
          >
            {item.imageSrc ? (
              <img src={item.imageSrc} alt="" draggable={false} className="size-full object-cover" />
            ) : (
              item.icon
            )}
            {item.label && <p>{item.label}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
