"use client";

import { useEffect, useRef } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type WeightShiftHeadingProps = {
  lines: string[];
  as?: "h1" | "h2" | "h3" | "p";
  min?: number;
  max?: number;
  reach?: number;
  speed?: number;
  className?: string;
};

const WeightShiftHeading = ({ lines, as: Tag = "h2", min = 200, max = 900, reach = 2.2, speed = 1, className }: WeightShiftHeadingProps) => {
  const ref = useRef<HTMLHeadingElement>(null);
  const text = lines.join("\n");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const letters = Array.from(el.querySelectorAll<HTMLElement>("[data-letter]"), (node) => ({ node, x: 0, y: 0, heat: 0, written: -1 }));
    const focus = { x: 0, y: 0 };
    const pointer = { x: 0, y: 0, on: false };
    let size = 16;
    let last = 0;
    let frame = 0;
    let inView = false;

    const measure = () => {
      size = parseFloat(getComputedStyle(el).fontSize) || 16;
      letters.forEach((letter) => {
        letter.x = letter.node.offsetLeft + letter.node.offsetWidth / 2;
        letter.y = letter.node.offsetTop + letter.node.offsetHeight / 2;
      });
    };

    const draw = (now: number) => {
      frame = 0;
      if (!inView || document.hidden) return;
      const delta = Math.min(0.05, Math.max(0.008, (now - last) / 1000));
      last = now;

      let active = pointer.on;
      if (pointer.on) {
        const follow = 1 - Math.exp(-delta * 10);
        focus.x += (pointer.x - focus.x) * follow;
        focus.y += (pointer.y - focus.y) * follow;
      }

      const radius = reach * size;
      letters.forEach((letter) => {
        const target = pointer.on
          ? Math.max(0, 1 - Math.hypot(letter.x - focus.x, (letter.y - focus.y) * 1.3) / radius)
          : 0;
        const eased = target * target * (3 - 2 * target);
        letter.heat += (eased - letter.heat) * (1 - Math.exp(-delta * 12));
        if (Math.abs(eased - letter.heat) > 0.004 || letter.heat > 0.004) {
          active = true;
        } else {
          letter.heat = 0;
        }
        const weight = Math.round(min + (max - min) * letter.heat);
        if (weight === letter.written) return;
        letter.written = weight;
        letter.node.style.fontVariationSettings = `"wght" ${weight}`;
      });

      if (active) {
        frame = requestAnimationFrame(draw);
      }
    };

    const wake = () => {
      if (!frame && inView && !document.hidden) {
        last = performance.now();
        frame = requestAnimationFrame(draw);
      }
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !inView) return;
      const box = el.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
      const inside = pointer.x > -size && pointer.y > -size && pointer.x < box.width + size && pointer.y < box.height + size;
      if (inside) {
        if (!pointer.on) {
          focus.x = pointer.x;
          focus.y = pointer.y;
        }
        pointer.on = true;
        wake();
      } else if (pointer.on) {
        pointer.on = false;
        wake();
      }
    };

    const onLeave = () => {
      if (pointer.on) {
        pointer.on = false;
        wake();
      }
    };

    const onVisibility = () => {
      if (document.hidden && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      } else if (pointer.on) {
        wake();
      }
    };

    const view = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (!inView && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
        pointer.on = false;
      }
    });
    view.observe(el);
    measure();
    document.fonts.ready.then(measure).catch(() => {});
    window.addEventListener("resize", measure, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(frame);
      view.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      letters.forEach(({ node }) => node.removeAttribute("style"));
    };
  }, [text, min, max, reach, speed]);

  return (
    <Tag ref={ref} aria-label={lines.join(" ")} className={cn("relative whitespace-nowrap leading-none tracking-[-0.03em]", className)}>
      {lines.map((line, i) => (
        <em key={i} aria-hidden="true" className="block not-italic">
          {Array.from(line, (letter, k) => (
            <em key={k} data-letter className="not-italic">{letter}</em>
          ))}
        </em>
      ))}
    </Tag>
  );
};

export default WeightShiftHeading;
