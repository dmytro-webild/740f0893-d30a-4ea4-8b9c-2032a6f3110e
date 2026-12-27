"use client";

import type { CSSProperties, MouseEventHandler } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type DotArrowFillButtonProps = {
  text?: string;
  href?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
  ink?: string;
  paper?: string;
  accent?: string;
  size?: "sm" | "md";
  className?: string;
  ariaLabel?: string;
};

const DOTS: [number, number][] = [
  [0, 2],
  [1, 2],
  [2, 2],
  [3, 2],
  [2, 0],
  [3, 1],
  [4, 2],
  [3, 3],
  [2, 4],
];

const ARROWS = [0, 1, 2, 3, 4, 5, 6];

const DotArrowFillButton = ({
  text = "Request a Quote",
  href,
  type = "button",
  disabled = false,
  onClick,
  ink = "var(--foreground)",
  paper = "var(--background)",
  accent = "var(--accent)",
  size = "md",
  className,
  ariaLabel,
}: DotArrowFillButtonProps) => {
  const sharedStyle = {
    "--daf-ink": ink,
    "--daf-paper": paper,
    "--daf-accent": accent,
  } as CSSProperties;

  const sizeClass =
    size === "sm"
      ? "h-10 min-w-[10.25rem] text-[12px] tracking-[0.04em] uppercase font-mono rounded-full"
      : "h-[3.15rem] min-w-[13.75rem] text-[13px] tracking-[0.05em] uppercase font-mono rounded-full";

  const squareClass = size === "sm" ? "w-[2.5rem] rounded-full" : "w-[3.15rem] rounded-full";
  const labelPadClass = size === "sm" ? "pl-[3.15rem] pr-[1.2rem]" : "pl-[3.85rem] pr-[1.6rem]";

  const baseClass = cn(
    "group relative inline-flex cursor-pointer items-center justify-center overflow-hidden border border-[var(--daf-ink)]/90 bg-[var(--daf-ink)] text-[var(--daf-paper)] no-underline outline-none transition-transform duration-150 active:scale-[0.985] focus-visible:ring-2 focus-visible:ring-[var(--daf-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-60",
    sizeClass,
    className,
  );

  const inner = (
    <>
      <style>{`@keyframes daf-pulse{0%,100%{opacity:.22}50%{opacity:1}}`}</style>
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute left-0 top-0 z-[1] h-full overflow-hidden bg-[var(--daf-accent)] transition-[width] duration-[420ms] ease-[cubic-bezier(0.6,0.6,0,1)] group-hover:w-full group-focus-visible:w-full group-disabled:w-[3.15rem] motion-reduce:transition-none",
          squareClass,
        )}
      >
        <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 gap-[0.34em]">
          {ARROWS.map((a) => (
            <div
              key={a}
              className={cn(
                "relative h-[1.05em] w-[1.05em] flex-none transition-opacity duration-[420ms] motion-reduce:transition-none",
                a === 3 ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100",
              )}
              style={{ transitionDelay: a === 3 ? "0ms" : `${Math.abs(a - 3) * 42}ms` }}
            >
              {DOTS.map(([x, y]) => (
                <div
                  key={`${x}-${y}`}
                  className="absolute h-[0.17em] w-[0.17em] rounded-full bg-[var(--daf-paper)] motion-reduce:!animate-none"
                  style={{
                    left: `${x * 0.21}em`,
                    top: `${y * 0.21}em`,
                    animation: "daf-pulse 1.5s linear infinite",
                    animationDelay: `${-(a * 0.214 + x * 0.1)}s`,
                  }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      <span
        className={cn(
          "relative z-[2] whitespace-nowrap font-medium leading-none transition-opacity duration-[400ms] ease-[cubic-bezier(0.6,0.6,0,1)] group-hover:opacity-0 group-focus-visible:opacity-0 group-disabled:opacity-100 motion-reduce:transition-none",
          labelPadClass,
        )}
      >
        {text}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        aria-label={ariaLabel ?? text}
        style={sharedStyle}
        className={baseClass}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel ?? text}
      style={sharedStyle}
      className={baseClass}
    >
      {inner}
    </button>
  );
};

export default DotArrowFillButton;
