import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import BlurReveal from "@/components/kit/BlurReveal";
import WeightShiftHeading from "@/components/showcase/WeightShiftHeading";

type Step = { title: string; description?: string };

type ProcessBentoPanelsProps = {
  tag?: string;
  title?: string;
  description?: string;
  items?: Step[];
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_STEPS: Step[] = [
  {
    title: "Discovery",
    description: "Discuss your business goals, services, design direction, demo walkthrough, and functionality—virtually nationwide or in person in South Florida by request.",
  },
  {
    title: "Scope & Proposal",
    description: "Receive a written scope outlining deliverables, timeline, price, optional add-ons, client ownership, files, accounts, and hosting requirements before any deposit.",
  },
  {
    title: "Design & Build",
    description: "Direct founder design and development of your responsive pages, mobile-first layout, basic on-page SEO setup, and inquiry or quote capture.",
  },
  {
    title: "Review & Testing",
    description: "Walk through revisions aligned with your approved scope, verify mobile and desktop layouts, and test links and inquiry forms before launch.",
  },
  {
    title: "Launch & Handoff",
    description: "Final approval, remaining 50% balance, and launch. You own your domain, and your proposal lists the exact files and accounts included in handoff.",
  },
  {
    title: "Optional Ongoing Care",
    description: "Add month-to-month Care ($59/mo) or Care Plus ($99/mo) for hosting, HTTPS, monitoring, and small edits—or request quoted SEO, CRM, or campaign support.",
  },
];

export default function ProcessBentoPanels({
  tag = "HOW WE WORK",
  title = "Our Process.",
  description = "A clear, founder-guided path from discovery and written scope to launch, handoff, and optional ongoing care.",
  items = DEFAULT_STEPS,
  ariaLabel,
  className,
}: ProcessBentoPanelsProps) {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.3"],
  });

  // Calculate overall progress line fill
  const progressFill = useTransform(scrollYProgress, (v) => (reduce ? 1 : Math.min(1, Math.max(0, v))));

  return (
    <section
      ref={sectionRef}
      data-drift="galaxy"
      aria-label={ariaLabel ?? title}
      className={`relative py-[var(--section-space)] text-foreground ${className ?? ""}`}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)] border border-border bg-[color-mix(in_srgb,var(--background)_92%,transparent)] p-6 lg:p-8">
        {/* Header */}
        <div className="flex flex-col gap-4 border-b border-border pb-6">
          {tag && (
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {tag}
            </BlurReveal>
          )}
          <WeightShiftHeading
            lines={[title ?? "Our Process."]}
            as="h2"
            min={300}
            max={620}
            reach={2.5}
            className="max-w-3xl font-heading text-[length:var(--text-h2)] font-light text-foreground whitespace-normal sm:whitespace-nowrap"
          />
          {description && (
            <BlurReveal as="p" delay={0.15} className="max-w-[65ch] text-balance text-[length:var(--text-body)] leading-[1.6] text-muted-foreground">
              {description}
            </BlurReveal>
          )}
        </div>

        {/* Process Steps Container */}
        <div ref={containerRef} className="relative pt-2">
          {/* Desktop Thin Horizontal Progress Line */}
          <div aria-hidden="true" className="hidden md:block relative w-full h-px bg-border mb-8 overflow-hidden">
            <motion.div
              style={{ scaleX: progressFill, originX: 0 }}
              className="absolute inset-0 bg-foreground h-full w-full will-change-transform"
            />
          </div>

          {/* Mobile Thin Vertical Progress Line */}
          <div aria-hidden="true" className="md:hidden absolute left-3.5 top-6 bottom-6 w-px bg-border overflow-hidden">
            <motion.div
              style={{ scaleY: progressFill, originY: 0 }}
              className="absolute inset-0 bg-foreground w-full h-full will-change-transform"
            />
          </div>

          {/* Steps List */}
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pl-8 md:pl-0">
            {items.map((item, index) => (
              <StepCard key={item.title} item={item} index={index} total={items.length} scrollYProgress={scrollYProgress} reduce={reduce} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function StepCard({
  item,
  index,
  total,
  scrollYProgress,
  reduce,
}: {
  item: Step;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
  reduce: boolean | null;
}) {
  const cardRef = useRef<HTMLLIElement>(null);

  const opacity = useTransform(scrollYProgress, (v: number) => (reduce ? 1 : v >= index / total - 0.05 ? 1 : 0.6));
  const dotOpacity = useTransform(scrollYProgress, (v: number) => (reduce ? 1 : v >= index / total - 0.05 ? 1 : 0.35));

  return (
    <motion.li
      ref={cardRef}
      style={{ opacity: reduce ? 1 : opacity }}
      className="relative flex flex-col gap-4 border border-border bg-card p-5 lg:p-6 transition-colors duration-300 hover:border-foreground/50"
    >
      {/* Step header with meaningful step count */}
      <div className="flex items-center justify-between border-b border-border/60 pb-3">
        <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.04em] text-foreground">
          Step {index + 1} of {total}
        </span>
        <motion.span
          aria-hidden="true"
          style={{ opacity: reduce ? 1 : dotOpacity }}
          className="size-1.5 rounded-full bg-accent"
        />
      </div>

      <div className="flex flex-col gap-2 pt-1">
        <h3 className="text-balance font-heading text-[length:var(--text-h3)] font-light text-foreground [overflow-wrap:anywhere]">
          {item.title}
        </h3>
        {item.description && (
          <p className="text-balance text-[length:var(--text-body)] leading-[1.6] text-muted-foreground font-sans">
            {item.description}
          </p>
        )}
      </div>
    </motion.li>
  );
}
