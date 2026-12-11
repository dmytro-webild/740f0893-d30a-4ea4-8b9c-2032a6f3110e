import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useFullBleed } from "@/components/kit/useFullBleed";

gsap.registerPlugin(CustomEase);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type ConceptImage = {
  src: string;
  alt: string;
  label: string;
};

export type CaseStudyTile = {
  title: string;
  category: string;
  tagline: string;
  description: string;
  rationale: string;
  intendedAction: string;
  imageSrc: string;
  imageAlt?: string;
  images?: ConceptImage[];
  badge?: string;
  clientType?: string;
  impactMetric?: string;
};

export type PerspectiveTilesProps = {
  items: CaseStudyTile[];
  moveDuration?: number;
  pauseDuration?: number;
  tilt?: number;
  onSelect?: (item: CaseStudyTile) => void;
  ariaLabel?: string;
  className?: string;
};

const EASE = CustomEase.create("perspective-tiles", "M0,0 C0.625,0.05 0,1 1,1");

export default function PerspectiveTiles({
  items,
  moveDuration = 1.8,
  pauseDuration = 1.2,
  tilt = 7,
  onSelect,
  ariaLabel = "Gallery Photo Ring",
  className,
}: PerspectiveTilesProps) {
  const bleedRef = useRef<HTMLDivElement>(null);
  useFullBleed(bleedRef);
  const stageRef = useRef<HTMLElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<(HTMLDivElement | null)[]>([]);
  const goRef = useRef<(step: number) => void>(() => {});
  const [active, setActive] = useState(0);

  // If items length is 4, we repeat twice (8 tiles) for a richer 3D ring geometry
  const displayItems = items.length <= 4 ? [...items, ...items] : items;
  const total = displayItems.length;

  useEffect(() => {
    const stage = stageRef.current;
    const ring = ringRef.current;
    const tiles = tileRefs.current.slice(0, total).filter((el): el is HTMLDivElement => !!el);
    if (!stage || !ring || tiles.length < 3) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { progress: 0 };
    let radius = 0;
    let target = 0;
    let move: gsap.core.Tween | null = null;
    let wait: gsap.core.Tween | null = null;

    const render = () => {
      tiles.forEach((tile, i) => {
        const angle = ((i - state.progress) / tiles.length) * Math.PI * 2;
        const depth = (Math.cos(angle) + 1) / 2;
        tile.style.transform = `translate3d(${(Math.sin(angle) * radius).toFixed(2)}px, 0, ${(Math.cos(angle) * radius).toFixed(2)}px) rotateY(${((angle * 180) / Math.PI).toFixed(3)}deg)`;
        tile.style.zIndex = String(Math.round(depth * 1000));
        tile.style.setProperty("--shade", (0.65 * (1 - depth)).toFixed(3));
      });
      const currentActiveIndex = ((Math.round(state.progress) % tiles.length) + tiles.length) % tiles.length;
      setActive(currentActiveIndex % items.length);
    };

    const turn = (step: number, duration: number, ease: gsap.EaseFunction | string) => {
      move?.kill();
      wait?.kill();
      target += step;
      move = gsap.to(state, {
        progress: target,
        duration: reduce ? 0 : duration,
        ease,
        onUpdate: render,
        onComplete: () => {
          if (!reduce) wait = gsap.delayedCall(pauseDuration, next);
        },
      });
    };

    const next = () => turn(1, moveDuration, EASE);
    goRef.current = (step) => turn(step, 1.1, "power3.out");

    const resize = new ResizeObserver(() => {
      const width = tiles[0].offsetWidth;
      radius = (width * 1.4) / (2 * Math.tan(Math.PI / tiles.length));
      gsap.set(ring, { transformPerspective: radius * 3.2, z: -radius, transformOrigin: `50% ${width * 0.35}px` });
      render();
    });
    resize.observe(stage);

    const view = new IntersectionObserver(([entry]) => {
      move?.kill();
      wait?.kill();
      target = Math.round(state.progress);
      if (entry.isIntersecting && !reduce) wait = gsap.delayedCall(pauseDuration, next);
    });
    view.observe(stage);

    const canTilt = !reduce && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const tiltX = gsap.quickTo(ring, "rotationX", { duration: 0.6, ease: "power3.out" });
    const tiltY = gsap.quickTo(ring, "rotationY", { duration: 0.6, ease: "power3.out" });

    const onMove = (event: PointerEvent) => {
      const box = stage.getBoundingClientRect();
      tiltX(-((event.clientY - box.top) / box.height - 0.5) * tilt * 0.6);
      tiltY(((event.clientX - box.left) / box.width - 0.5) * tilt * 2);
    };

    const onLeave = () => {
      tiltX(0);
      tiltY(0);
    };

    if (canTilt) {
      stage.addEventListener("pointermove", onMove);
      stage.addEventListener("pointerleave", onLeave);
    }

    return () => {
      move?.kill();
      wait?.kill();
      resize.disconnect();
      view.disconnect();
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf(ring);
    };
  }, [total, items.length, moveDuration, pauseDuration, tilt]);

  return (
    <div ref={bleedRef} className="relative mx-[calc(50%-50vw+var(--sbw,0px)/2)] w-[calc(100vw-var(--sbw,0px))] max-w-none">
      <section
        ref={stageRef}
        data-demo-stage
        aria-label={ariaLabel}
        className={cn("flex w-full flex-col items-center justify-center gap-[2.5rem] overflow-hidden py-8 lg:py-14", className)}
      >
        <div ref={ringRef} className="grid place-items-center [transform-style:preserve-3d] min-h-[380px] lg:min-h-[460px] w-full">
          {displayItems.map((item, i) => {
            const isFront = (i % items.length) === active;
            return (
              <div
                key={i}
                ref={(el) => {
                  tileRefs.current[i] = el;
                }}
                role="button"
                tabIndex={0}
                aria-hidden={!isFront}
                onClick={() => onSelect?.(item)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelect?.(item);
                  }
                }}
                className="group flex w-[min(82vw,24rem)] lg:w-[min(38vw,30rem)] flex-col gap-4 will-change-transform [grid-area:1/1] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/20 bg-black backdrop-blur-md shadow-2xl transition-all duration-300 group-hover:border-white/50 group-hover:shadow-[0_0_25px_rgba(255,255,255,0.15)]">
                  <img
                    src={item.imageSrc}
                    alt={item.imageAlt ?? item.title}
                    draggable={false}
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-black transition-opacity duration-300"
                    style={{ opacity: "var(--shade, 0)" }}
                  />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none z-10">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-white bg-black/90 px-2.5 py-1 backdrop-blur-md border border-white/30">
                      {item.category}
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-white bg-black/80 px-2 py-0.5 backdrop-blur-md border border-white/30 rounded-full">
                      {item.badge ?? "Concept Build"}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-none z-10">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-white bg-black/90 px-2 py-0.5 backdrop-blur-md border border-white/30 rounded flex items-center gap-1.5">
                      <span className="size-1.5 rounded-full bg-emerald-400" />
                      4 Imagery Views
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-center text-center gap-1.5 opacity-0 pointer-events-none transition-opacity duration-300 group-aria-[hidden=false]:opacity-100 group-aria-[hidden=false]:pointer-events-auto">
                  <h3 className="font-heading text-[length:var(--text-h3)] leading-none text-white font-medium tracking-tight">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs text-white/90 max-w-[90%] truncate">
                    {item.tagline}
                  </p>
                  <span className="mt-1 font-mono text-[11px] uppercase tracking-wider text-white flex items-center gap-1 group-hover:underline">
                    Explore Breakdown <span className="transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Arrow Controls & Step Counter */}
        <div className="relative z-10 flex items-center gap-5 pt-2">
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() => goRef.current(-1)}
            className="group/ctrl cursor-pointer rounded-full p-3.5 bg-black border border-white/20 text-white hover:border-white hover:bg-white/10 transition-all duration-300 shadow-lg active:scale-95"
          >
            <svg viewBox="0 0 24 24" fill="none" className="size-5 transition-transform group-hover/ctrl:-translate-x-1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="font-mono text-xs text-white uppercase tracking-widest px-3 py-1.5 border border-white/20 bg-black rounded-full">
            <span className="text-white font-bold">{String(active + 1).padStart(2, "0")}</span> / {String(items.length).padStart(2, "0")}
          </div>

          <button
            type="button"
            aria-label="Next photo"
            onClick={() => goRef.current(1)}
            className="group/ctrl cursor-pointer rounded-full p-3.5 bg-black border border-white/20 text-white hover:border-white hover:bg-white/10 transition-all duration-300 shadow-lg active:scale-95"
          >
            <svg viewBox="0 0 24 24" fill="none" className="size-5 transition-transform group-hover/ctrl:translate-x-1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </section>
    </div>
  );
}
