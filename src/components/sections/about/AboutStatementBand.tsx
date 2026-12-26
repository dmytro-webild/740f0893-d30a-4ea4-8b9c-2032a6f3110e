import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import BlurReveal from "@/components/kit/BlurReveal";
import SweepText from "@/components/kit/SweepText";

type Word = { title: string };

type Pillar = {
  title: string;
  outcome: string;
  description: string;
  scope: string;
};

const GROWTH_PILLARS: Pillar[] = [
  {
    title: "Custom Website Creation",
    outcome: "Earn trust & capture inquiries",
    description: "Clear service pages, mobile-first layouts, and structured quote forms built to turn visitors into qualified leads.",
    scope: "Core packages",
  },
  {
    title: "SEO & Discoverability",
    outcome: "Get found locally",
    description: "Clean heading hierarchy, crawlable service copy, metadata, and structured setup so search engines understand what you offer.",
    scope: "Basic setup included · Campaigns separate",
  },
  {
    title: "CRM & Customer Follow-Up",
    outcome: "Respond & stay organized",
    description: "Connect inquiries to your inbox or CRM workflow so leads are tracked, answered quickly, and followed up consistently.",
    scope: "Optional / scoped separately",
  },
  {
    title: "Marketing Campaigns",
    outcome: "Reach ready buyers & measure",
    description: "Focused landing pages, campaign links, and inquiry tracking that show which outreach actually brings real conversations.",
    scope: "Optional / scoped separately",
  },
];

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

export default function AboutStatementBand({
  tag = "DIGITAL-GROWTH STUDIO",
  title = "Direct collaboration with founder Jakai Flagg. Built to connect the whole inquiry path.",
  description = "Based in South Florida and partnering with service businesses nationwide. Instead of handing you an isolated website, Kyzyne aligns design, search visibility, customer follow-up, and marketing around one practical goal: turning visits into qualified inquiries.",
  button = { text: "Request a Consultation", href: "#contact" },
  visionTag = "CONNECTED FOCUS",
  items = [{ title: "WEBSITES" }, { title: "SEO" }, { title: "CRM FOLLOW-UP" }, { title: "MARKETING" }],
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

  const handleConsultClick = () => {
    window.dispatchEvent(
      new CustomEvent("kyzyne:select-package", {
        detail: { packageName: "Not sure yet" },
      })
    );
  };

  return (
    <section data-drift="hero" aria-label={ariaLabel ?? title} className={`relative py-[var(--section-space)] text-foreground ${className ?? ""}`}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)] border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-6 lg:p-8 backdrop-blur-[14px]">
        <div className="flex flex-col gap-4">
          {tag && (
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {tag}
            </BlurReveal>
          )}
          <SweepText tag="h2" scrub text={title} className="max-w-3xl text-balance text-[length:var(--text-h2)] font-light" />
        </div>

        <div ref={ruleRef} aria-hidden="true" className="relative h-px w-full overflow-hidden">
          <motion.div style={{ scaleX: open }} className="absolute inset-y-0 left-0 w-1/2 origin-left bg-border will-change-transform" />
          <motion.div style={{ scaleX: open }} className="absolute inset-y-0 right-0 w-1/2 origin-right bg-border will-change-transform" />
        </div>

        {/* Four Connected Growth Services */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {GROWTH_PILLARS.map((pillar, index) => (
            <BlurReveal
              key={pillar.title}
              as="article"
              delay={index * 0.06}
              className="flex h-full flex-col justify-between gap-4 border border-border bg-card p-5 transition-colors duration-300 hover:border-foreground/40"
            >
              <div className="space-y-2.5">
                <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.02em] text-accent">
                  {pillar.outcome}
                </p>
                <h3 className="font-heading text-[length:var(--text-h3)] font-light text-foreground">
                  {pillar.title}
                </h3>
                <p className="font-sans text-[length:var(--text-small)] leading-[1.6] text-muted-foreground">
                  {pillar.description}
                </p>
              </div>
              <p className="border-t border-border/60 pt-3 font-mono text-xs text-muted-foreground">
                {pillar.scope}
              </p>
            </BlurReveal>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 items-start border-t border-border pt-6">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 border-b border-border pb-6 font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">
              <div className="flex items-center gap-2.5">
                <span className="size-1.5 rounded-full bg-accent shrink-0" />
                <span>Direct Founder Collaboration</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="size-1.5 rounded-full bg-accent shrink-0" />
                <span>Clear, Written Scope</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="size-1.5 rounded-full bg-accent shrink-0" />
                <span>South Florida Studio</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="size-1.5 rounded-full bg-accent shrink-0" />
                <span>Serving Businesses Nationwide</span>
              </div>
            </div>

            {description && (
              <BlurReveal as="p" delay={0.15} className="max-w-[65ch] text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground">
                {description}
              </BlurReveal>
            )}

            {button && (
              <BlurReveal delay={0.25}>
                <a href={button.href} onClick={handleConsultClick} className="btn-secondary self-start">
                  <span className="btn-label">{button.text}</span>
                </a>
              </BlurReveal>
            )}
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6 border-t lg:border-t-0 lg:border-l border-border pt-6 lg:pt-0 lg:pl-8">
            <div className="flex items-center gap-4 border border-border bg-card p-5">
              <div className="size-12 shrink-0 border border-border bg-background flex items-center justify-center font-mono font-medium text-accent">
                JF
              </div>
              <div className="min-w-0">
                <h3 className="font-heading text-[length:var(--text-h3)] font-light text-foreground">Jakai Flagg</h3>
                <p className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase">Founder &amp; Lead Design Engineer</p>
                <p className="font-mono text-[length:var(--text-label)] text-muted-foreground">South Florida · Kyzyne Studio</p>
              </div>
            </div>
            <p className="font-sans text-[length:var(--text-small)] leading-[1.6] text-muted-foreground">
              Every project is built directly with the founder—no handoffs to junior teams or account layers. Website builds include clear pricing up front, and ongoing SEO, CRM, or marketing work is scoped separately only when you need it.
            </p>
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
                  <div key={`${copy}-${item.title}-${index}`} aria-hidden="true" className="flex shrink-0 items-center">
                    <p className="whitespace-nowrap px-[clamp(1rem,2.5vw,2.25rem)] font-heading text-[length:var(--text-h1)] font-light leading-[1.05] text-foreground">
                      {item.title}
                    </p>
                    <span className="size-1.5 rounded-full bg-accent/60" />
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
