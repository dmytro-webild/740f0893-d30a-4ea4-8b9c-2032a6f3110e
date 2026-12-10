import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import BlurReveal from "@/components/kit/BlurReveal";
import SweepText from "@/components/kit/SweepText";

type Word = { title: string };

type AboutStatementBandProps = {
  tag?: string;
  title?: string;
  description?: string;
  button?: { text: string; href: string };
  visionTag?: string;
  items?: Word[];
  line?: string;
  ariaLabel?: string;
  className?: string;
};

const pad = (n: number) => String(n).padStart(2, "0");

export default function AboutStatementBand({
  tag = "02 / FOUNDER-LED STUDIO",
  title = "Direct collaboration with founder Jakai Flagg. Zero agency layers.",
  description = "Based in South Florida and engineering bespoke web flagships nationwide. I work directly with business owners to eliminate corporate bloat, translate core value into prestige, and convert casual visitors into lifetime clients.",
  button = { text: "Our process", href: "#process" },
  visionTag = "03 / CORE PHILOSOPHY",
  items = [{ title: "PRECISION" }, { title: "PRESENCE" }, { title: "CONVERSION" }, { title: "SYSTEMS" }],
  line = "✦ Precision becoming presence.",
  ariaLabel,
  className,
}: AboutStatementBandProps) {
  const bandRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: bandRef, offset: ["start end", "end start"] });
  const { scrollYProgress: ruleProgress } = useScroll({ target: ruleRef, offset: ["start end", "start 0.5"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-33.333%"]);
  const open = useTransform(ruleProgress, (v) => (reduce ? 1 : Math.min(1, Math.max(0, v))));

  return (
    <section data-drift="hero" aria-label={ariaLabel ?? title} className={`relative py-[var(--section-space)] text-foreground ${className ?? ""}`}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)] border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
        <div className="flex flex-col gap-4">
          {tag && (
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {tag}
            </BlurReveal>
          )}
          <SweepText tag="h2" scrub text={title} className="max-w-[22ch] text-balance text-[length:var(--text-h1)] font-light" />
        </div>

        <div ref={ruleRef} aria-hidden="true" className="relative h-px w-full overflow-hidden">
          <motion.div style={{ scaleX: open }} className="absolute inset-y-0 left-0 w-1/2 origin-left bg-border will-change-transform" />
          <motion.div style={{ scaleX: open }} className="absolute inset-y-0 right-0 w-1/2 origin-right bg-border will-change-transform" />
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 items-start">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-4 border-b border-border pb-6 font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">
              <div className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-foreground" />
                <span>Zero Account Managers</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-foreground" />
                <span>Bespoke Code & 3D</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-foreground" />
                <span>South Florida Studio</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-foreground" />
                <span>National Reach</span>
              </div>
            </div>

            {description && (
              <BlurReveal as="p" delay={0.15} className="text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground">
                {description}
              </BlurReveal>
            )}

            {button && (
              <BlurReveal delay={0.25}>
                <a href={button.href} className="btn-secondary self-start">
                  <span className="btn-label">{button.text}</span>
                </a>
              </BlurReveal>
            )}
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6 border-t lg:border-t-0 lg:border-l border-border pt-6 lg:pt-0 lg:pl-8">
            <div className="flex items-center gap-4 border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] p-4">
              <div className="size-12 border border-border bg-background flex items-center justify-center font-mono font-bold text-foreground">
                JF
              </div>
              <div>
                <h3 className="font-heading text-[length:var(--text-h3)] font-light text-foreground">Jakai Flagg</h3>
                <p className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase">Founder & Lead Design Engineer</p>
                <p className="font-mono text-[length:var(--text-label)] text-muted-foreground">South Florida · Kyzyne Studio</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div ref={bandRef} className="mx-auto mt-12 flex w-[var(--container)] flex-col gap-6">
        {visionTag && (
          <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
            {visionTag}
          </BlurReveal>
        )}
        {items.length > 0 && (
          <div
            aria-label={items.map((item) => item.title).join(", ")}
            role="img"
            className="overflow-hidden border-y border-border py-4"
          >
            <motion.div style={reduce ? undefined : { x }} className="flex w-max items-center">
              {[0, 1, 2].map((copy) =>
                items.map((item, index) => (
                  <div key={`${copy}-${index}`} aria-hidden="true" className="flex shrink-0 items-center">
                    <p className="whitespace-nowrap px-[clamp(1rem,2.5vw,2.25rem)] font-heading text-[length:var(--text-h1)] font-light leading-[1.05] text-foreground">
                      {item.title}
                    </p>
                    <span className="font-mono text-[length:var(--text-label)] text-muted-foreground">{`[ ${pad(index + 1)} ]`}</span>
                  </div>
                )),
              )}
            </motion.div>
          </div>
        )}
        {line && (
          <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">{line}</p>
        )}
      </div>
    </section>
  );
}
