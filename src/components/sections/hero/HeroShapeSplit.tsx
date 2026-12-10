import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Button = { text: string; href: string };

type HeroShapeSplitProps = {
  tag?: string;
  title?: string;
  description?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  scrollLabel?: string;
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

const HeroShapeSplit = ({
  tag = "KYZYNE STUDIO — SOUTH FLORIDA",
  title = "Make your business impossible to ignore.",
  description = "Custom websites built to earn trust, elevate perception, and turn attention into high-value inquiries.",
  primaryButton = { text: "Book a Free Call", href: "#contact" },
  secondaryButton = { text: "Explore Work", href: "#gallery" },
  scrollLabel = "Scroll to explore",
  introDelay = 0,
  ariaLabel,
  className,
}: HeroShapeSplitProps) => {
  const reduce = useReducedMotion();
  const { ease, slow } = useKitMotion();
  const [go, setGo] = useState(introDelay <= 0);
  const tagChars = Array.from(tag);
  const words = title.trim().split(/\s+/).filter(Boolean);

  useEffect(() => {
    if (go) return;
    const start = () => setGo(true);
    const fallback = window.setTimeout(start, (introDelay + 1.5) * 1000);
    window.addEventListener("kit:intro", start);
    return () => {
      window.clearTimeout(fallback);
      window.removeEventListener("kit:intro", start);
    };
  }, [go, introDelay]);

  return (
    <section
      aria-label={ariaLabel ?? "Intro"}
      className={cn("relative overflow-x-clip text-foreground", className)}
    >
      <div className="relative min-h-svh overflow-hidden">
        <div className="relative mx-auto flex min-h-svh w-[var(--container)] flex-col pb-[clamp(4rem,12svh,7rem)] pt-[clamp(6.5rem,15svh,10rem)] lg:pt-[clamp(7rem,17svh,10rem)]">
          <div className="relative z-10 flex flex-col items-start lg:w-7/12 lg:pr-[var(--gap)]">
            <div className="flex items-center gap-[0.875rem] font-mono text-[length:var(--text-label)] uppercase leading-[1.5] text-[var(--cyan)]">
              <span className="inline-block size-2 rounded-full bg-[var(--cyan)] animate-pulse" />
              <p className="sr-only">{tag}</p>
              <div aria-hidden="true" className="flex whitespace-nowrap tracking-widest font-semibold">
                {tagChars.map((char, i) => (
                  <motion.div
                    key={i}
                    initial={reduce ? false : { opacity: 0 }}
                    animate={go ? { opacity: 1 } : undefined}
                    transition={{ duration: 0.01, delay: i * 0.02 }}
                    className="whitespace-pre"
                  >
                    {char}
                  </motion.div>
                ))}
              </div>
            </div>

            <h1
              aria-label={title}
              className="mt-[1.75rem] text-balance font-heading text-[length:calc(var(--text-h1)*0.85)] leading-[0.98] tracking-[-0.05em] [overflow-wrap:anywhere] lg:mt-[2.25rem]"
            >
              {words.map((word, i) => (
                <div key={i} aria-hidden="true" className="mr-[0.24em] inline-block overflow-hidden align-top pt-[0.08em] -mt-[0.08em] pb-[0.15em] -mb-[0.15em] last:mr-0">
                  <motion.div
                    initial={reduce ? false : { y: "110%" }}
                    animate={go ? { y: "0%" } : undefined}
                    transition={{ duration: slow, ease, delay: 0.2 + i * 0.04 }}
                  >
                    {word}
                  </motion.div>
                </div>
              ))}
            </h1>

            {description && (
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={go ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: slow, ease, delay: 0.12 }}
                className="mt-[1.25rem] max-w-[34rem] text-balance text-[length:var(--text-body-lg)] leading-[1.5] tracking-[-0.025em] text-muted-foreground lg:mt-[1.5rem]"
              >
                {description}
              </motion.p>
            )}

            {(primaryButton || secondaryButton) && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={go ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: slow, ease, delay: 0.22 }}
                className="mt-[2rem] flex w-full flex-wrap items-center gap-4 lg:mt-[2.5rem]"
              >
                {primaryButton && (
                  <a href={primaryButton.href} className="btn-primary">
                    <span className="btn-label">{primaryButton.text}</span>
                    <svg aria-hidden="true" viewBox="0 0 12 12" fill="none" className="size-3 shrink-0">
                      <path d="M2.5 9.5l7-7M3.5 2.5h6v6" stroke="currentColor" strokeWidth="1.2" />
                    </svg>
                  </a>
                )}
                {secondaryButton && (
                  <a href={secondaryButton.href} className="btn-secondary">
                    <span className="btn-label">{secondaryButton.text}</span>
                  </a>
                )}
              </motion.div>
            )}

            {/* Direct Founder Trust Indicator */}
            <motion.div
              initial={reduce ? false : { opacity: 0 }}
              animate={go ? { opacity: 1 } : undefined}
              transition={{ duration: slow, ease, delay: 0.35 }}
              className="mt-8 flex items-center gap-3 pt-6 border-t border-border/60"
            >
              <div className="size-8 rounded-full border border-[var(--cyan)]/40 bg-[var(--card)] flex items-center justify-center font-mono text-xs font-bold text-[var(--cyan)]">
                JF
              </div>
              <p className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground tracking-wider">
                Direct Founder Engineering • <span className="text-foreground font-semibold">Jakai Flagg</span>
              </p>
            </motion.div>
          </div>

          {scrollLabel && (
            <motion.div
              initial={reduce ? false : { opacity: 0 }}
              animate={go ? { opacity: 1 } : undefined}
              transition={{ duration: slow, ease, delay: 0.5 }}
              className="absolute bottom-[clamp(1.5rem,5svh,3.5rem)] left-0 hidden items-center gap-[0.75rem] font-mono text-[length:var(--text-label)] uppercase leading-[1.5] text-muted-foreground lg:flex"
            >
              <svg aria-hidden="true" viewBox="0 0 12 12" fill="none" className="size-[0.75rem] text-[var(--cyan)]">
                <path d="M6 1.5v9M2.5 7L6 10.5 9.5 7" stroke="currentColor" strokeWidth="1" />
              </svg>
              <p className="whitespace-nowrap">{scrollLabel}</p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroShapeSplit;
