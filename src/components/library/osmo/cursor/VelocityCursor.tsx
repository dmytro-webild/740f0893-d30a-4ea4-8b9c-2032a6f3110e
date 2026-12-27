"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const NATIVE_TEXT_SELECTOR =
  'input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]), textarea, [contenteditable="true"], [contenteditable=""], [role="textbox"]';

const NATIVE_FORM_SELECTOR = `${NATIVE_TEXT_SELECTOR}, select, option, [data-native-cursor]`;

interface VelocityCursorProps {
  hideNativeCursor?: boolean;
  hoverSelector?: string;
  maxRotation?: number;
  className?: string;
}

const VelocityCursor = ({
  hideNativeCursor = true,
  hoverSelector = 'a, button, [role="button"], [role="tab"], [role="radio"], [data-cursor]',
  maxRotation = 38,
  className,
}: VelocityCursorProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const regularRef = useRef<SVGSVGElement>(null);
  const pointerRef = useRef<SVGSVGElement>(null);
  const reduce = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFinePointer(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const enabled = finePointer && !reduce;

  useEffect(() => {
    if (!enabled) return;
    const cursor = ref.current;
    const regular = regularRef.current;
    const pointer = pointerRef.current;
    if (!cursor || !regular || !pointer) return;

    const inner = [regular, pointer];
    let current = 0;
    let target = 0;
    let px = 0;
    let py = 0;
    let lastX = 0;
    let lastTime = performance.now();
    let hasPos = false;
    let posDirty = false;
    let visible = false;
    let isPointerMode = false;
    let raf = 0;

    const setCursorVisible = (show: boolean) => {
      if (visible === show) return;
      visible = show;
      cursor.style.display = show ? "block" : "none";
    };

    const setPointerMode = (isPointer: boolean) => {
      if (isPointerMode === isPointer) return;
      isPointerMode = isPointer;
      regular.style.display = isPointer ? "none" : "block";
      pointer.style.display = isPointer ? "block" : "none";
    };

    const animate = () => {
      raf = 0;
      if (posDirty) {
        posDirty = false;
        cursor.style.transform = `translate3d(${px}px, ${py}px, 0)`;
      }
      current += (target - current) * 0.14;
      target *= 0.88;
      if (Math.abs(current) < 0.05 && Math.abs(target) < 0.05) {
        current = 0;
        target = 0;
        for (const el of inner) {
          el.style.transform = "rotate(0deg)";
        }
        return;
      }
      const rot = `rotate(${current.toFixed(2)}deg)`;
      for (const el of inner) {
        el.style.transform = rot;
      }
      raf = requestAnimationFrame(animate);
    };

    const wake = () => {
      if (!raf) raf = requestAnimationFrame(animate);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        setCursorVisible(false);
        return;
      }

      const targetEl = e.target instanceof Element ? e.target : null;
      if (targetEl?.closest(NATIVE_FORM_SELECTOR)) {
        setCursorVisible(false);
        hasPos = false;
        return;
      }

      px = e.clientX;
      py = e.clientY;
      posDirty = true;
      setCursorVisible(true);

      setPointerMode(!!targetEl?.closest(hoverSelector));

      const now = performance.now();
      if (hasPos) {
        const dt = now - lastTime;
        if (dt > 0) {
          const velocity = ((e.clientX - lastX) / dt) * 32;
          target = Math.max(Math.min(velocity, maxRotation), -maxRotation);
        }
      }
      lastX = e.clientX;
      lastTime = now;
      hasPos = true;
      wake();
    };

    const onLeave = () => {
      setCursorVisible(false);
      hasPos = false;
      target = 0;
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    window.addEventListener("blur", onLeave);

    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("blur", onLeave);
      if (raf) cancelAnimationFrame(raf);
      setCursorVisible(false);
    };
  }, [enabled, hoverSelector, maxRotation]);

  if (!enabled) return null;

  return (
    <>
      {hideNativeCursor && (
        <style>{`@media (hover: hover) and (pointer: fine) {
  html, html * { cursor: none !important; }
  ${NATIVE_TEXT_SELECTOR} { cursor: text !important; }
  select, option, [data-native-cursor] { cursor: auto !important; }
}`}</style>
      )}
      <div
        ref={ref}
        aria-hidden="true"
        className={cn(
          "pointer-events-none fixed left-0 top-0 z-[120] hidden select-none will-change-transform pointer-coarse:hidden!",
          className,
        )}
      >
        <svg
          ref={regularRef}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 26 36"
          fill="none"
          style={{ translate: "-3.4px -3px", transformOrigin: "3.4px 3px" }}
          className="block w-[22px] will-change-transform"
        >
          <path
            d="M4 3.5 L4 26.8 L9.8 21.4 L14 31.2 L17.3 29.8 L13.1 20 L21.2 19.6 Z"
            fill="none"
            stroke="var(--background)"
            strokeWidth="4.6"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            d="M4 3.5 L4 26.8 L9.8 21.4 L14 31.2 L17.3 29.8 L13.1 20 L21.2 19.6 Z"
            fill="var(--accent)"
            stroke="var(--foreground)"
            strokeWidth="2.2"
            strokeLinejoin="round"
            strokeLinecap="round"
            paintOrder="stroke"
          />
        </svg>
        <svg
          ref={pointerRef}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 30 36"
          fill="none"
          style={{ translate: "-9.7px -3.7px", transformOrigin: "9.7px 3.7px" }}
          className="hidden w-[26px] will-change-transform"
        >
          <path
            d="M9 17.5 V6.5 a2.2 2.2 0 0 1 4.4 0 V15 a2.05 2.05 0 0 1 4.1 0 V16 a2 2 0 0 1 4 0 V17.4 a2 2 0 0 1 4 0 V22.5 c0 5.4 -3.1 9.3 -8.2 9.3 h-2.1 c-3.4 0 -5.6 -1.9 -7.7 -5.3 L4.2 21.4 C3.2 19.8 4.4 17.8 6.3 18.2 C7.4 18.4 8.2 19.3 9 20.5 Z"
            fill="none"
            stroke="var(--background)"
            strokeWidth="4.4"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            d="M9 17.5 V6.5 a2.2 2.2 0 0 1 4.4 0 V15 a2.05 2.05 0 0 1 4.1 0 V16 a2 2 0 0 1 4 0 V17.4 a2 2 0 0 1 4 0 V22.5 c0 5.4 -3.1 9.3 -8.2 9.3 h-2.1 c-3.4 0 -5.6 -1.9 -7.7 -5.3 L4.2 21.4 C3.2 19.8 4.4 17.8 6.3 18.2 C7.4 18.4 8.2 19.3 9 20.5 Z"
            fill="var(--accent)"
            stroke="var(--foreground)"
            strokeWidth="2.1"
            strokeLinejoin="round"
            strokeLinecap="round"
            paintOrder="stroke"
          />
          <path
            d="M13.4 15.2 V19.6 M17.5 16.2 V20 M21.5 17.5 V20.6"
            stroke="var(--background)"
            strokeOpacity="0.45"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </>
  );
};

export default VelocityCursor;
