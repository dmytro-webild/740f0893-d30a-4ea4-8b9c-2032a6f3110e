"use client";

import { useEffect, useRef, useState } from "react";

type RollingNumberProps = {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
  triggerOnView?: boolean;
};

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

export default function RollingNumber({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  className = "",
  triggerOnView = true,
}: RollingNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [reduced, setReduced] = useState(false);
  const [armed, setArmed] = useState(!triggerOnView);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!triggerOnView || reduced) {
      setArmed(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setArmed(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [triggerOnView, reduced]);

  const formatted = value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  const accessibleText = `${prefix}${formatted}${suffix}`;

  if (reduced) {
    return (
      <span ref={ref} className={`inline-flex items-baseline tabular-nums ${className}`}>
        {accessibleText}
      </span>
    );
  }

  return (
    <span
      ref={ref}
      aria-label={accessibleText}
      className={`inline-flex items-baseline tabular-nums leading-none ${className}`}
    >
      {prefix && (
        <span aria-hidden="true" className="inline-block">
          {prefix}
        </span>
      )}
      {Array.from(formatted).map((char, idx) => {
        const isDigit = char >= "0" && char <= "9";
        if (!isDigit) {
          return (
            <span key={`sep-${idx}-${char}`} aria-hidden="true" className="inline-block">
              {char}
            </span>
          );
        }
        const digit = armed ? Number(char) : 0;
        const delayMs = idx * 45;
        return (
          <span
            key={`d-${formatted.length - idx}`}
            aria-hidden="true"
            className="relative inline-block h-[1.08em] overflow-hidden align-baseline"
          >
            <span
              className="flex flex-col will-change-transform transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              style={{
                transform: `translate3d(0, -${digit * 10}%, 0)`,
                transitionDelay: `${delayMs}ms`,
              }}
            >
              {DIGITS.map((d) => (
                <span key={d} className="block h-[1.08em] leading-[1.08em]">
                  {d}
                </span>
              ))}
            </span>
          </span>
        );
      })}
      {suffix && (
        <span aria-hidden="true" className="inline-block">
          {suffix}
        </span>
      )}
    </span>
  );
}
