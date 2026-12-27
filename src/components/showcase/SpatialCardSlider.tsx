"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

gsap.registerPlugin(CustomEase);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type SpatialCardItem = {
  title: string;
  category?: string;
  badge?: string;
  description?: string;
  imageSrc: string;
  imageAlt?: string;
};

type SpatialCardSliderProps<T extends SpatialCardItem> = {
  items: T[];
  onSelect?: (item: T) => void;
  curve?: number;
  prevLabel?: string;
  nextLabel?: string;
  ariaLabel?: string;
  className?: string;
};

const EASE = CustomEase.create("kyzyne-spatial-slider", "M0,0 C0.25,0.1 0,1 1,1");
const MIN_CARDS = 7;

const wrap = (value: number, size: number) => ((value % size) + size) % size;

export default function SpatialCardSlider<T extends SpatialCardItem>({
  items,
  onSelect,
  curve = 28,
  prevLabel = "Previous concept",
  nextLabel = "Next concept",
  ariaLabel = "Concept builds curved strip",
  className,
}: SpatialCardSliderProps<T>) {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const goRef = useRef<(delta: number) => void>(() => {});
  const goToRef = useRef<(index: number) => void>(() => {});
  const draggedRef = useRef(false);
  const [active, setActive] = useState(0);

  const total = items.length;
  // Clone onto the 3D arc purely for continuous circular curvature; accessible dots & controls remain strictly the 4 real concepts.
  const count = total ? total * Math.ceil(MIN_CARDS / total) : 0;
  const cards = Array.from({ length: count }, (_, i) => ({
    item: items[i % total],
    realIndex: i % total,
    isClone: i >= total,
  }));

  useEffect(() => {
    const stage = stageRef.current;
    const els = cardRefs.current.slice(0, count).filter((el): el is HTMLDivElement => !!el);
    if (!stage || !els.length) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { pos: 0 };
    let width = 0;
    let radius = 0;
    let step = 0;
    let shown = -1;
    const drag = { on: false, x: 0, start: 0, lx: 0, lt: 0, v: 0, moved: 0 };

    const measure = () => {
      width = els[0].offsetWidth;
      const gap = width * 0.08;
      step = ((window.matchMedia("(max-width: 767px)").matches ? curve * 1.45 : curve) * Math.PI) / 180;
      radius = (width + gap) / (2 * Math.sin(step / 2));
    };

    const render = () => {
      els.forEach((el, i) => {
        let offset = wrap(i - state.pos, count);
        if (offset > count / 2) offset -= count;
        const abs = Math.abs(offset);
        const angle = offset * step;
        const fade = Math.min(Math.max(2.65 - abs, 0), 1);
        const tx = Math.sin(angle) * radius;
        const tz = (1 - Math.cos(angle)) * radius;
        el.style.transform = `translate3d(${tx.toFixed(2)}px, 0, ${tz.toFixed(2)}px) rotateY(${((-angle * 180) / Math.PI).toFixed(3)}deg)`;
        el.style.opacity = (fade * (abs < 0.5 ? 1 : 0.72)).toFixed(3);
        el.style.visibility = fade > 0.02 ? "visible" : "hidden";
        el.style.zIndex = String(100 - Math.round(abs * 10));
      });
      const now = wrap(Math.round(state.pos), total);
      if (now !== shown) {
        shown = now;
        setActive(now);
      }
    };

    let target = 0;
    const tweenTo = (next: number, duration: number) => {
      target = next;
      gsap.killTweensOf(state);
      gsap.to(state, { pos: next, duration: reduce ? 0 : duration, ease: EASE, onUpdate: render });
    };

    goRef.current = (delta) => tweenTo((drag.on ? Math.round(state.pos) : target) + delta, 0.85);
    goToRef.current = (index) => {
      const base = drag.on ? Math.round(state.pos) : target;
      let delta = wrap(index - base, total);
      if (delta > total / 2) delta -= total;
      tweenTo(base + delta, 0.85);
    };

    const onDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      gsap.killTweensOf(state);
      stage.setPointerCapture(event.pointerId);
      drag.on = true;
      drag.moved = 0;
      draggedRef.current = false;
      drag.x = drag.lx = event.clientX;
      drag.start = state.pos;
      drag.lt = performance.now();
      drag.v = 0;
      stage.dataset.dragging = "true";
    };

    const onMove = (event: PointerEvent) => {
      if (!drag.on) return;
      const now = performance.now();
      const dt = Math.max(now - drag.lt, 1);
      drag.v = drag.v * 0.6 + ((event.clientX - drag.lx) / dt) * 0.4;
      drag.lx = event.clientX;
      drag.lt = now;
      drag.moved = Math.max(drag.moved, Math.abs(event.clientX - drag.x));
      if (drag.moved > 8) draggedRef.current = true;
      state.pos = drag.start - (event.clientX - drag.x) / (width * 1.08);
      render();
    };

    const onUp = () => {
      if (!drag.on) return;
      drag.on = false;
      stage.dataset.dragging = "false";
      const fling = performance.now() - drag.lt < 100 ? (-drag.v * 240) / (width * 1.08) : 0;
      tweenTo(Math.round(state.pos + Math.max(Math.min(fling, 2), -2)), 0.75);
      window.setTimeout(() => {
        draggedRef.current = false;
      }, 60);
    };

    const resize = new ResizeObserver(() => {
      measure();
      render();
    });

    measure();
    render();
    resize.observe(els[0]);
    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);

    return () => {
      gsap.killTweensOf(state);
      resize.disconnect();
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
    };
  }, [count, total, curve]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goRef.current(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goRef.current(1);
    } else if ((e.key === "Enter" || e.key === " ") && items[active] && onSelect) {
      e.preventDefault();
      onSelect(items[active]);
    }
  };

  const activeItem = items[active];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className={cn(
        "flex w-full flex-col items-center gap-6 overflow-x-clip py-2 outline-none focus-visible:ring-1 focus-visible:ring-accent/60 rounded-lg",
        className,
      )}
    >
      {/* Curved 3D Arc Stage */}
      <div
        ref={stageRef}
        data-dragging="false"
        className="grid w-full cursor-grab touch-pan-y select-none place-items-center py-4 [perspective:95em] data-[dragging=true]:cursor-grabbing overflow-x-clip"
      >
        {cards.map(({ item, realIndex, isClone }, i) => {
          const isFront = realIndex === active;
          return (
            <div
              key={`${item.title}-${i}`}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              aria-hidden={isClone || !isFront ? true : undefined}
              onClick={() => {
                if (draggedRef.current) return;
                if (isFront) {
                  onSelect?.(item);
                } else {
                  goToRef.current(realIndex);
                }
              }}
              className={cn(
                "group flex w-[16.5rem] sm:w-[19.5rem] md:w-[22.5rem] flex-col gap-3 rounded-[var(--radius-card)] border bg-card p-2.5 pb-4 text-card-foreground will-change-transform [grid-area:1/1] transition-colors duration-300",
                isFront
                  ? "border-accent/45 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)] cursor-pointer"
                  : "border-border cursor-pointer hover:border-foreground/40",
              )}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[calc(var(--radius-card)-4px)] bg-background">
                <img
                  src={item.imageSrc}
                  alt={item.imageAlt ?? item.title}
                  draggable={false}
                  loading={isClone ? "lazy" : "eager"}
                  decoding="async"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {item.badge && (
                  <span className="pointer-events-none absolute left-2.5 top-2.5 rounded border border-border bg-background/85 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-foreground backdrop-blur-sm">
                    {item.badge}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1 px-1.5 text-left">
                {item.category && (
                  <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
                    {item.category}
                  </span>
                )}
                <div className="flex items-center justify-between gap-2">
                  <h3 className="truncate font-heading text-[length:var(--text-h3)] font-light text-foreground">
                    {item.title}
                  </h3>
                  <ArrowUpRight
                    aria-hidden="true"
                    className={cn(
                      "size-4 shrink-0 transition-transform duration-200",
                      isFront ? "text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5" : "text-muted-foreground",
                    )}
                  />
                </div>
                {item.description && (
                  <p className="line-clamp-2 text-[length:var(--text-small)] leading-[1.45] text-muted-foreground">
                    {item.description}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Controls: Prev / 4 Concept Dots / Next + Open Concept Action */}
      <div className="flex w-full max-w-2xl flex-wrap items-center justify-between gap-4 border-t border-border/70 pt-4 px-1">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => goRef.current(-1)}
            aria-label={prevLabel}
            className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors duration-200 hover:border-foreground/60 hover:bg-foreground/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => goRef.current(1)}
            aria-label={nextLabel}
            className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors duration-200 hover:border-foreground/60 hover:bg-foreground/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>

        {/* Strictly the 4 real concepts */}
        <div className="flex items-center gap-2" role="tablist" aria-label="Select concept build">
          {items.map((item, i) => {
            const isSelected = i === active;
            return (
              <button
                key={item.title}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={item.title}
                onClick={() => goToRef.current(i)}
                className={cn(
                  "h-2 cursor-pointer rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  isSelected ? "w-7 bg-accent" : "w-2 bg-foreground/25 hover:bg-foreground/50",
                )}
              />
            );
          })}
        </div>

        {activeItem && onSelect && (
          <button
            type="button"
            onClick={() => onSelect(activeItem)}
            className="btn-secondary inline-flex h-10 cursor-pointer items-center gap-2 rounded-full px-4 font-mono text-[11px] uppercase tracking-[0.06em] text-foreground transition-colors hover:border-accent/60 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span>Open {activeItem.title}</span>
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Quick accessible selector row on mobile & keyboard */}
      <div className="flex flex-wrap items-center justify-center gap-2 text-center font-mono text-[11px] uppercase tracking-[0.05em] text-muted-foreground">
        <span>Drag, swipe, or use arrow keys to explore all four concepts</span>
      </div>
    </div>
  );
}
