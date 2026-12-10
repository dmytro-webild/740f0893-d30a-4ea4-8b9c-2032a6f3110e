import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent, MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent } from "react";
import gsap from "gsap";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type SwingPosterItem = {
  title: string;
  category: string;
  tagline: string;
  description: string;
  rationale: string;
  intendedAction: string;
  imageSrc: string;
  imageAlt?: string;
  badge?: string;
  clientType?: string;
  impactMetric?: string;
};

type SwingPosterCarouselProps = {
  items: SwingPosterItem[];
  label?: string;
  title?: string;
  prevLabel?: string;
  nextLabel?: string;
  initialIndex?: number;
  className?: string;
  ariaLabel?: string;
  onSelect?: (item: SwingPosterItem) => void;
};

const ELASTIC =
  "linear(0, .2178 2.1%, 1.1144 8.49%, 1.2959 10.7%, 1.3463 11.81%, 1.3705 12.94%, 1.3726, 1.3643 14.48%, 1.3151 16.2%, 1.0317 21.81%, .941 24.01%, .8912 25.91%, .8694 27.84%, .8698 29.21%, .8824 30.71%, 1.0122 38.33%, 1.0357, 1.046 42.71%, 1.0416 45.7%, .9961 53.26%, .9839 57.54%, .9853 60.71%, 1.0012 68.14%, 1.0056 72.24%, .9981 86.66%, 1 100%)";

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export default function SwingPosterCarousel({
  items,
  label = "01A / GROOMING & ATHLETIC CASE STUDIES",
  title = "Swing Poster Case Studies",
  prevLabel = "Previous project",
  nextLabel = "Next project",
  initialIndex = 0,
  className = "",
  ariaLabel = "Grooming and Athletic Case Studies Swing Carousel",
  onSelect,
}: SwingPosterCarouselProps) {
  const rootRef = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({ id: -1, x: 0, y: 0, t: 0, w: 1, active: false, moved: false });
  const [active, setActive] = useState(() => clamp(initialIndex, 0, Math.max(0, items.length - 1)));
  const [drag, setDrag] = useState<number | null>(null);
  const [reduce, setReduce] = useState(false);

  const count = items.length;
  const go = (i: number) => setActive(clamp(i, 0, count - 1));

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduce(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reduce) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const tilts = Array.from(root.querySelectorAll<HTMLElement>("[data-tilt]"));
    const cleanups = tilts.map((el) => {
      const card = el.querySelector<HTMLElement>("[data-card]");
      const visual = el.querySelector<HTMLElement>("[data-visual]");
      if (!card || !visual) return () => {};
      const proxy = { rx: 0, ry: 0 };
      gsap.set(visual, { scale: 1.15 });
      const apply = () => {
        gsap.set(card, { rotationX: proxy.rx, rotationY: proxy.ry });
        gsap.set(visual, { x: -proxy.ry * 3, y: proxy.rx * 3, rotationX: -proxy.rx * 1.5, rotationY: -proxy.ry * 1.5 });
      };
      let raf = 0;
      let mx = 0;
      let my = 0;
      const update = () => {
        const r = el.getBoundingClientRect();
        const nx = clamp((mx - (r.left + r.width / 2)) / (r.width / 2 || 1), -1, 1);
        const ny = clamp((my - (r.top + r.height / 2)) / (r.height / 2 || 1), -1, 1);
        gsap.to(proxy, { rx: -ny * 10, ry: nx * 10, duration: 0.3, ease: "power3.out", overwrite: true, onUpdate: apply });
      };
      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== "mouse" || !fine.matches) return;
        mx = e.clientX;
        my = e.clientY;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(update);
      };
      const onLeave = () => {
        cancelAnimationFrame(raf);
        gsap.to(proxy, { rx: 0, ry: 0, duration: 0.5, ease: "power3.out", overwrite: true, onUpdate: apply });
      };
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);
      return () => {
        cancelAnimationFrame(raf);
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
        gsap.killTweensOf(proxy);
        gsap.set(card, { clearProps: "transform" });
        gsap.set(visual, { clearProps: "transform" });
      };
    });
    return () => cleanups.forEach((fn) => fn());
  }, [reduce, items]);

  const onDown = (e: ReactPointerEvent) => {
    if (e.button !== 0 || (e.target as HTMLElement).closest("button")) return;
    const d = dragRef.current;
    d.id = e.pointerId;
    d.x = e.clientX;
    d.y = e.clientY;
    d.t = performance.now();
    d.w = stackRef.current?.clientWidth || 1;
    d.active = false;
    d.moved = false;
  };

  const onMove = (e: ReactPointerEvent) => {
    const d = dragRef.current;
    if (e.pointerId !== d.id) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.active) {
      if (Math.abs(dx) < 5 || Math.abs(dx) < Math.abs(dy)) {
        if (Math.abs(dy) > 10) d.id = -1;
        return;
      }
      d.active = true;
      d.moved = true;
      stackRef.current?.setPointerCapture(e.pointerId);
    }
    const edge = (active === 0 && dx > 0) || (active === count - 1 && dx < 0) ? 0.15 : 1;
    setDrag((dx * edge) / d.w);
  };

  const onUp = (e: ReactPointerEvent) => {
    const d = dragRef.current;
    if (e.pointerId !== d.id) return;
    d.id = -1;
    if (!d.active) return;
    d.active = false;
    const dx = e.clientX - d.x;
    const quick = performance.now() - d.t < 300 && Math.abs(dx) > 10;
    if (Math.abs(dx) > d.w * 0.5 || quick) go(active - Math.sign(dx));
    setDrag(null);
  };

  const onCardClick = (e: ReactMouseEvent, item: SwingPosterItem, i: number) => {
    if (dragRef.current.moved) {
      dragRef.current.moved = false;
      e.preventDefault();
      return;
    }
    if (i !== active) {
      e.preventDefault();
      go(i);
    } else if (onSelect) {
      e.preventDefault();
      onSelect(item);
    }
  };

  const onKey = (e: ReactKeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(active - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      go(active + 1);
    }
  };

  const still = reduce || drag !== null;

  if (!count) return null;

  return (
    <section
      ref={rootRef}
      aria-label={ariaLabel}
      aria-roledescription="carousel"
      onKeyDown={onKey}
      className={cn(
        "relative w-full overflow-hidden bg-[var(--background)] py-[4rem] text-foreground lg:py-[5rem]",
        className
      )}
    >
      <div className="mx-auto w-[var(--container)] px-4">
        {label && (
          <div className="mb-3 flex items-center justify-center gap-2 font-mono text-[length:var(--text-label)] uppercase tracking-widest text-[var(--cyan)]">
            <span className="size-2 rounded-full bg-[var(--cyan)] animate-pulse" />
            <span>{label}</span>
          </div>
        )}
        {title && (
          <h2 className="mx-auto max-w-[20em] text-center font-heading text-[length:var(--text-h2)] leading-none tracking-[-0.04em] text-balance">
            {title}
          </h2>
        )}
      </div>

      <div className={cn("relative mx-auto w-full px-4 min-[480px]:px-6 lg:w-[65vw] lg:max-w-[68rem] lg:px-0", title ? "mt-[2.5rem] lg:mt-[3.5rem]" : "")}>
        <div
          ref={stackRef}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          className="relative grid touch-pan-y select-none"
        >
          {items.map((item, i) => {
            const raw = i - active + (drag ?? 0);
            const p = clamp(raw, -2, 2);
            const isActive = i === active;
            return (
              <div
                key={`${item.title}-${i}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}: ${item.title}`}
                aria-hidden={!isActive || undefined}
                style={{
                  zIndex: count - Math.abs(Math.round(raw)),
                  transform: `translate3d(${p * 75}%,0,0)`,
                  transitionDuration: still ? "0ms" : "800ms",
                }}
                className="[grid-area:1/1] transition-transform ease-[ease] [perspective:1000px]"
              >
                <div
                  style={{
                    transform: `rotateY(${-p * 24}deg) rotateX(${Math.abs(p) * 12}deg)`,
                    transitionDuration: still ? "0ms" : "800ms",
                  }}
                  className="transition-transform ease-[cubic-bezier(.36,.33,0,1)] [perspective:800px]"
                >
                  <div data-tilt className="block">
                    <div
                      data-card
                      role="button"
                      tabIndex={isActive ? 0 : -1}
                      draggable={false}
                      onClick={(e) => onCardClick(e, item, i)}
                      className={cn(
                        "group/card relative mx-auto flex w-[82%] cursor-pointer flex-col gap-4 p-4 text-foreground transition-all duration-300 min-[480px]:w-[68%] min-[480px]:max-w-[24rem] lg:max-w-[24vw] kit-glass border border-border/40 hover:border-[var(--cyan)] rounded-[var(--radius-card)] shadow-2xl",
                        isActive ? "ring-1 ring-[var(--cyan)]/40 bg-[var(--card)]/90" : "opacity-80 hover:opacity-100"
                      )}
                    >
                      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                        <span className="text-[var(--cyan)] font-bold">{String(i + 1).padStart(2, "0")} / {item.category}</span>
                        {item.impactMetric && (
                          <span className="rounded-full bg-[var(--primary)]/20 px-2 py-0.5 text-[10px] text-[var(--primary-foreground,#fff)] border border-[var(--primary)]/40">
                            {item.impactMetric}
                          </span>
                        )}
                      </div>

                      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[var(--radius-image)] bg-[var(--card)] border border-border/40">
                        <div data-visual className="absolute inset-0 scale-[1.15]">
                          <img
                            src={item.imageSrc}
                            alt={item.imageAlt ?? item.title}
                            draggable={false}
                            loading="lazy"
                            decoding="async"
                            className="pointer-events-none h-full w-full object-cover transition-transform duration-500 group-hover/card:scale-105"
                          />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)]/90 via-transparent to-transparent opacity-80" />
                        
                        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] uppercase text-[var(--cyan)]">
                          <span>{item.badge ?? "Fictional Concept Build"}</span>
                          <span className="group-hover/card:translate-x-1 transition-transform">Explore →</span>
                        </div>
                      </div>

                      <div
                        style={{ opacity: clamp(1 - Math.abs(raw), 0, 1), transitionDuration: still ? "0ms" : "800ms" }}
                        className="flex flex-col items-start gap-1 transition-opacity ease-[cubic-bezier(.36,.33,0,1)]"
                      >
                        <h3 className="font-heading text-[length:var(--text-h3)] leading-tight tracking-tight text-foreground group-hover/card:text-[var(--cyan)] transition-colors">
                          {item.title}
                        </h3>
                        {item.tagline && (
                          <p className="text-[length:var(--text-small)] leading-normal text-muted-foreground line-clamp-2">
                            {item.tagline}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigation Buttons */}
        <div className="pointer-events-none absolute inset-0 z-[50] flex items-center justify-between px-1 lg:-mx-6">
          <button
            type="button"
            aria-label={prevLabel}
            disabled={active === 0}
            onClick={() => go(active - 1)}
            style={{ transitionTimingFunction: ELASTIC }}
            className="pointer-events-auto grid cursor-pointer size-11 place-items-center rounded-full bg-[var(--card)]/80 text-foreground border border-border/60 backdrop-blur-md shadow-lg transition-all duration-500 hover:scale-110 hover:border-[var(--cyan)] hover:text-[var(--cyan)] disabled:pointer-events-none disabled:opacity-20 motion-reduce:transition-none"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
          </button>
          <button
            type="button"
            aria-label={nextLabel}
            disabled={active === count - 1}
            onClick={() => go(active + 1)}
            style={{ transitionTimingFunction: ELASTIC }}
            className="pointer-events-auto grid cursor-pointer size-11 place-items-center rounded-full bg-[var(--card)]/80 text-foreground border border-border/60 backdrop-blur-md shadow-lg transition-all duration-500 hover:scale-110 hover:border-[var(--cyan)] hover:text-[var(--cyan)] disabled:pointer-events-none disabled:opacity-20 motion-reduce:transition-none"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>

      <div className="mt-6 flex justify-center items-center gap-2 font-mono text-xs text-muted-foreground">
        <span>Click poster or drag to navigate</span>
        <span>•</span>
        <span className="text-[var(--cyan)]">{active + 1} of {count}</span>
      </div>

      <p aria-live="polite" className="sr-only">{`${active + 1} of ${count}: ${items[active]?.title ?? ""}`}</p>
    </section>
  );
}
