import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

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

const MonoLabel = ({ tag }: { tag?: string }) => {
  const reduce = useReducedMotion();
  const typing = (tag?.length ?? 0) * 0.02;
  if (!tag) return null;
  return (
    <div className="flex flex-wrap items-center gap-x-[14px] gap-y-1 font-mono text-[length:var(--text-label)] uppercase leading-[1.5] tracking-[var(--label-tracking)]">
      {tag && (
        <motion.p
          initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
          whileInView={{ clipPath: "" }}
          viewport={{ once: true }}
          transition={{ duration: typing, ease: "linear" }}
          className="whitespace-nowrap text-foreground"
        >
          {tag}
        </motion.p>
      )}
    </div>
  );
};

const AboutStatementBand = ({
  tag = "02 / FOUNDER-LED STUDIO",
  title = "Direct collaboration with founder Jakai Flagg. Zero agency layers.",
  description = "Based in South Florida and serving ambitious local businesses nationwide. We engineer high-converting digital flagships that turn passive visitors into loyal clients.",
  button = { text: "Our process", href: "#process" },
  visionTag = "03 / CORE PHILOSOPHY",
  items = [{ title: "PRECISION" }, { title: "PRESENCE" }, { title: "CONVERSION" }, { title: "SYSTEMS" }],
  line = "✦ Precision becoming presence.",
  ariaLabel,
  className,
}: AboutStatementBandProps) => {
  const bandRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { ease, slow } = useKitMotion();
  const { scrollYProgress } = useScroll({ target: bandRef, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-33.333%"]);
  const words = title.split(" ");

  return (
    <section
      aria-label={ariaLabel ?? title}
      className={cn("relative overflow-x-clip py-[var(--section-space)] text-foreground", className)}
    >
      <div className="kit-glass mx-auto flex w-[var(--container)] flex-col p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)]">
        <MonoLabel tag={tag} />
        
        <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start lg:mt-10">
          <div className="lg:col-span-7">
            <motion.h2
              aria-label={title}
              initial={reduce ? false : "hidden"}
              whileInView="show"
              viewport={{ once: true, margin: "" }}
              transition={{ staggerChildren: 0.04, delayChildren: 0.15 }}
              className="font-heading text-[length:var(--text-h2)] leading-[1.05] tracking-[-0.04em]"
            >
              {words.map((word, index) => (
                <div key={index} aria-hidden="true" className={cn("-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-top", index < words.length - 1 && "mr-[0.25em]")}>
                  <motion.div
                    variants={{ hidden: { y: "110%" }, show: { y: "0%" } }}
                    transition={{ duration: slow, ease }}
                    className="inline-block"
                  >
                    {word}
                  </motion.div>
                </div>
              ))}
            </motion.h2>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-border pt-6 lg:pt-0 lg:pl-8">
            <div className="flex items-center gap-4">
              <div className="size-12 rounded-full border border-accent bg-card flex items-center justify-center font-heading text-base font-bold text-accent shrink-0">
                JF
              </div>
              <div>
                <h3 className="font-heading text-[length:var(--text-body-lg)] font-bold text-foreground">Jakai Flagg</h3>
                <p className="font-mono text-[length:var(--text-label)] text-accent uppercase tracking-wider">Founder & Lead Design Engineer</p>
                <p className="font-mono text-[length:var(--text-label)] text-muted-foreground">South Florida • Kyzyne Studio</p>
              </div>
            </div>

            {description && (
              <p className="text-muted-foreground text-[length:var(--text-body-lg)] leading-[1.4]">{description}</p>
            )}

            {button && (
              <a href={button.href} className="btn-link w-[15rem] max-w-full justify-between">
                <span className="whitespace-nowrap">{button.text}</span>
                <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.2">
                  <path d="M3 9l6-6M4 3h5v5" />
                </svg>
              </a>
            )}
          </div>
        </div>
      </div>

      <div ref={bandRef} className="flex flex-col gap-7 pt-[var(--section-space)] lg:gap-9">
        <div className="mx-auto w-[var(--container)]">
          <MonoLabel tag={visionTag} />
        </div>
        {items.length > 0 && (
          <div
            aria-label={items.map((item) => item.title).join(", ")}
            role="img"
            className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,color-mix(in_srgb,black_15%,transparent)_8%,black_38%,black_62%,color-mix(in_srgb,black_15%,transparent)_92%,transparent)] py-3"
          >
            <motion.div style={reduce ? undefined : { x }} className="flex w-max items-center">
              {[0, 1, 2].map((copy) =>
                items.map((item, index) => (
                  <div key={`${copy}-${index}`} aria-hidden="true" className="flex shrink-0 items-center">
                    <p className="whitespace-nowrap px-[clamp(1rem,2.5vw,2.25rem)] font-heading text-[length:var(--text-h1)] leading-[1.05] tracking-[var(--heading-tracking)]">
                      {item.title}
                    </p>
                    <svg viewBox="0 0 16 16" className="size-[clamp(0.75rem,1.2vw,1.125rem)] shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="1.4">
                      <path d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z" fill="currentColor" />
                    </svg>
                  </div>
                )),
              )}
            </motion.div>
          </div>
        )}
        {line && (
          <div className="mx-auto w-[var(--container)] text-center lg:text-left">
            <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent">{line}</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default AboutStatementBand;
