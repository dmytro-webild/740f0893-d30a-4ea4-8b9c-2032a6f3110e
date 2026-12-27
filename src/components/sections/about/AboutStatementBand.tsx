import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import BlurReveal from "@/components/kit/BlurReveal";
import SweepText from "@/components/kit/SweepText";
import LanyardBadge from "@/components/animation/LanyardBadge";
import FallingObjects from "@/components/showcase/FallingObjects";
import GlobeLocation, { type MarketLocation } from "@/components/showcase/GlobeLocation";

type Word = { title: string };

type Pillar = {
  title: string;
  outcome: string;
  description: string;
  scope: string;
};

const GROWTH_PILLARS: Pillar[] = [
  {
    title: "Custom Websites & Quote Capture",
    outcome: "Earn trust & capture inquiries",
    description: "Custom responsive websites, clear service pages, and structured lead or quote capture built for mobile-first visitors.",
    scope: "Core website packages",
  },
  {
    title: "SEO & Discoverability",
    outcome: "Help customers find you",
    description: "Clean heading hierarchy, crawlable service copy, metadata, and basic on-page SEO setup so search engines understand what you offer.",
    scope: "Basic on-page setup in core · Campaigns quoted separately",
  },
  {
    title: "CRM & Customer Follow-Up",
    outcome: "Respond & stay organized",
    description: "CRM setup, customer follow-up flows, and workflow integrations so inquiries are routed, tracked, and answered consistently.",
    scope: "Optional · Quoted separately",
  },
  {
    title: "Marketing Campaigns & Measurement",
    outcome: "Reach buyers & measure",
    description: "Focused landing pages, campaign links, and practical inquiry measurement to see which outreach starts real conversations.",
    scope: "Optional · Quoted separately",
  },
];

const CAPABILITY_PILLS = [
  { label: "Websites" },
  { label: "Marketing" },
  { label: "SEO" },
  { label: "CRM" },
  { label: "Booking" },
  { label: "Quotes" },
  { label: "Mobile" },
  { label: "Speed" },
];

const MARKET_LOCATIONS: MarketLocation[] = [
  {
    id: "south-florida",
    name: "South Florida",
    lat: 26.1224,
    lng: -80.1373,
    kind: "home",
    label: "Home Base",
    note: "Kyzyne Studio is based in South Florida, collaborating directly with founder Jakai Flagg on builds for local and nationwide service businesses.",
  },
  {
    id: "texas",
    name: "Texas",
    lat: 30.2672,
    lng: -97.7431,
    kind: "target",
    label: "Target Market",
    note: "Growth focus region for service businesses looking to tighten local discoverability, quote capture, and follow-up. Not an office location.",
  },
  {
    id: "california",
    name: "California",
    lat: 34.0522,
    lng: -118.2437,
    kind: "target",
    label: "Target Market",
    note: "Target expansion market for mobile-first service brands competing on trust and conversion speed. Not an office location.",
  },
  {
    id: "maryland",
    name: "Maryland",
    lat: 39.2904,
    lng: -76.6122,
    kind: "target",
    label: "Target Market",
    note: "Mid-Atlantic target market for custom websites, SEO foundations, and structured inquiry workflows. Not an office location.",
  },
  {
    id: "chicago",
    name: "Chicago",
    lat: 41.8781,
    lng: -87.6298,
    kind: "target",
    label: "Target Market",
    note: "Midwest target market for home-service and studio businesses upgrading quote flows. Not an office location.",
  },
  {
    id: "arizona",
    name: "Arizona",
    lat: 33.4484,
    lng: -112.074,
    kind: "target",
    label: "Target Market",
    note: "Southwest target market focused on fast-loading mobile sites and clear booking paths. Not an office location.",
  },
  {
    id: "new-york",
    name: "New York",
    lat: 40.7128,
    lng: -74.006,
    kind: "target",
    label: "Target Market",
    note: "Northeast target market for founder-led service brands seeking sharper positioning and CRM-ready forms. Not an office location.",
  },
  {
    id: "oregon",
    name: "Oregon",
    lat: 45.5152,
    lng: -122.6784,
    kind: "target",
    label: "Target Market",
    note: "Pacific Northwest target market for design-forward service companies expanding online inquiries. Not an office location.",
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
  description = "Based in South Florida and helping service businesses nationwide. Instead of handing you an isolated website, Kyzyne connects websites, search visibility, customer relationships, and marketing around one practical goal: clearer, better-fit inquiries.",
  button = { text: "Request a Consultation", href: "#contact" },
  visionTag = "CONNECTED FOCUS",
  line = "✦ Precision becoming presence.",
  ariaLabel,
  className,
}: AboutStatementBandProps) {
  const ruleRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: ruleProgress } = useScroll({ target: ruleRef, offset: ["start end", "start 0.5"] });
  const open = useTransform(ruleProgress, (v) => (reduce ? 1 : Math.min(1, Math.max(0, v))));

  const handleConsultClick = () => {
    window.dispatchEvent(
      new CustomEvent("kyzyne:select-package", {
        detail: { packageName: "Not sure yet" },
      }),
    );
  };

  return (
    <section
      data-drift="hero"
      aria-label={ariaLabel ?? title}
      className={`relative py-[var(--section-space)] text-foreground ${className ?? ""}`}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)] border border-border bg-[color-mix(in_srgb,var(--background)_92%,transparent)] p-6 lg:p-8">
        <div className="flex flex-col gap-4">
          {tag && (
            <BlurReveal
              as="p"
              className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground"
            >
              {tag}
            </BlurReveal>
          )}
          <SweepText
            tag="h2"
            scrub
            text={title}
            className="max-w-3xl text-balance text-[length:var(--text-h2)] font-light"
          />
        </div>

        <div ref={ruleRef} aria-hidden="true" className="relative h-px w-full overflow-hidden">
          <motion.div
            style={{ scaleX: open }}
            className="absolute inset-y-0 left-0 w-1/2 origin-left bg-border will-change-transform"
          />
          <motion.div
            style={{ scaleX: open }}
            className="absolute inset-y-0 right-0 w-1/2 origin-right bg-border will-change-transform"
          />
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

        {/* Founder Bio + Interactive Lanyard Badge on Strap */}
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
              <BlurReveal
                as="p"
                delay={0.15}
                className="max-w-[65ch] text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground"
              >
                {description}
              </BlurReveal>
            )}

            <p className="font-sans text-[length:var(--text-small)] leading-[1.6] text-muted-foreground">
              Every project is built directly with founder Jakai Flagg—no handoffs to junior teams or account layers. Website builds include clear pricing up front, and ongoing SEO, CRM, workflow integrations, or marketing campaigns are quoted separately only when you need them. We do not guarantee specific revenue, search rankings, or lead volume.
            </p>

            {button && (
              <BlurReveal delay={0.25}>
                <a href={button.href} onClick={handleConsultClick} className="btn-secondary self-start">
                  <span className="btn-label">{button.text}</span>
                </a>
              </BlurReveal>
            )}

            <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-border/60">
              {visionTag && (
                <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  {visionTag}
                </span>
              )}
              {line && (
                <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent">
                  {line}
                </span>
              )}
            </div>
          </div>

          {/* Interactive Founder Badge on Strap (initials JF — no fabricated photo) */}
          <div className="lg:col-span-5 flex flex-col gap-3 border-t lg:border-t-0 lg:border-l border-border pt-6 lg:pt-0 lg:pl-8">
            <div className="relative w-full h-[27.5rem] border border-border bg-[radial-gradient(circle_at_50%_28%,rgba(100,207,255,0.12),transparent_68%),rgba(16,18,21,0.7)] overflow-hidden">
              <LanyardBadge strapText="KYZYNE STUDIO" className="h-full">
                <div className="flex flex-col justify-between gap-4 p-2 text-left">
                  <div className="flex items-start justify-between gap-3">
                    <div className="grid size-14 shrink-0 place-items-center rounded-full border border-accent/40 bg-background font-mono text-lg font-medium text-accent">
                      JF
                    </div>
                    <span className="rounded-full border border-accent/40 bg-accent/15 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] text-accent">
                      Founder
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-heading text-2xl font-light leading-[1.05] text-foreground">
                      Jakai Flagg
                    </h3>
                    <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
                      Founder &amp; Lead Design Engineer
                    </p>
                  </div>

                  <p className="font-sans text-xs leading-[1.5] text-muted-foreground">
                    South Florida · Direct collaboration across websites, SEO, CRM follow-up, and marketing.
                  </p>

                  <div className="flex items-end justify-between gap-3 border-t border-dashed border-foreground/20 pt-3">
                    <div aria-hidden="true" className="flex h-7 flex-1 items-stretch gap-[2px]">
                      {Array.from({ length: 24 }, (_, index) => {
                        const code = "KYZYNE-JF-26";
                        const ch = code.charCodeAt(index % code.length) + index * 7;
                        return (
                          <span
                            key={`bar-${index}`}
                            style={{ flexGrow: (ch % 3) + 1 }}
                            className="bg-foreground/80"
                          />
                        );
                      })}
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.05em] text-muted-foreground">
                      KYZ-01
                    </span>
                  </div>
                </div>
              </LanyardBadge>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2.5 right-3 font-mono text-[10px] uppercase tracking-[0.05em] text-muted-foreground/80"
              >
                Drag badge
              </span>
            </div>
          </div>
        </div>

        {/* Connected Capabilities Grid (Kyzyne Stack) */}
        <div className="flex flex-col gap-3 border-t border-border pt-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              Connected Capabilities
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.04em] text-muted-foreground">
              Select a pillar to explore
            </span>
          </div>
          <FallingObjects
            lines={["KYZYNE STACK"]}
            items={CAPABILITY_PILLS}
            ariaLabel="Connected capabilities — Kyzyne Stack"
            size="md"
          />
        </div>

        {/* Compact National Reach Globe Section */}
        <div className="border-t border-border pt-6">
          <GlobeLocation locations={MARKET_LOCATIONS} />
        </div>
      </div>
    </section>
  );
}
