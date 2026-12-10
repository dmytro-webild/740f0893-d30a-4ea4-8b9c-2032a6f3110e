import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useTransform, type MotionValue, AnimatePresence } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import HorizontalScrollSection from "@/components/animation/HorizontalScrollSection";
import ImageScrollParallax from "@/components/animation/ImageScrollParallax";
import { useKitMotion, type KitMotion } from "@/components/kit/kitMotion";
import SwingPosterCarousel, { type SwingPosterItem } from "@/components/showcase/SwingPosterCarousel";
import LiquidGlassCarousel, { type LiquidGlassItem } from "@/components/sliders/LiquidGlassCarousel";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type CaseStudy = {
  title: string;
  category: string;
  tagline: string;
  description: string;
  rationale: string;
  intendedAction: string;
  imageSrc: string;
  imageAlt?: string;
  badge?: string;
  clientType?: string;
  impactMetric?: string;
};

type GalleryWordPanelsProps = {
  label?: string;
  title?: string;
  items?: CaseStudy[];
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_ITEMS: CaseStudy[] = [
  {
    title: "BLVCK CHAIR",
    category: "Grooming / Appointments",
    tagline: "High-Contrast Editorial Barber Lounge",
    description: "Monochrome booking experience built to convert walk-ins into high-frequency VIP members.",
    rationale: "Eliminates scheduling friction for discerning clients while establishing an unshakeable luxury brand aesthetic.",
    intendedAction: "VIP Seat Reservation & Membership Tier Selection",
    imageSrc: "https://img.b2bpic.net/free-photo/barber-applying-cream-clients-beard_107420-94758.jpg",
    imageAlt: "Barber applying cream on clients beard",
    badge: "Fictional Concept Build",
    clientType: "Boutique Grooming Studio",
    impactMetric: "+42% Recurring VIP Member Conversions",
  },
  {
    title: "FORGE Athletic",
    category: "Fitness / Memberships",
    tagline: "Architectural Performance Club",
    description: "High-contrast membership showcase and digital identity for elite athletic training facility.",
    rationale: "Positions local training facility as an elite regional athletic club, maximizing membership conversion rates.",
    intendedAction: "Private Assessment Booking & Membership Enrollment",
    imageSrc: "https://img.b2bpic.net/free-photo/bodybuilder-working-his-legs-with-weight-machine-gym-muscular-young-man-blue-shorts-doing-exercises_639032-2732.jpg",
    imageAlt: "Bodybuilder working on his legs with weight machine at the gym. Muscular young man in blue shorts doing exercises.",
    badge: "Fictional Concept Build",
    clientType: "Elite Athletic Training Facility",
    impactMetric: "+3.5x High-Tier Membership Inquiries",
  },
  {
    title: "EMBER",
    category: "Dining / Reservations",
    tagline: "Sensory Culinary Destination",
    description: "Cinematic digital showroom with immersive venue highlights and automated table reservation routing.",
    rationale: "Immerses guests in atmosphere prior to arrival, driving high-margin private party bookings and weekend table reservations.",
    intendedAction: "Table Reservation & Private Event Inquiry Routing",
    imageSrc: "https://img.b2bpic.net/free-photo/top-view-painted-black-baked-tomatoes-spices_23-2148425615.jpg",
    imageAlt: "Top view painted black baked tomatoes and spices",
    badge: "Fictional Concept Build",
    clientType: "High-End Culinary Restaurant",
    impactMetric: "Fully Booked Weekend Private Dining Slots",
  },
  {
    title: "ShineLine Detail Co.",
    category: "Detailing / Quotes",
    tagline: "Exotic Paint Correction & Ceramic Studio",
    description: "Bespoke digital quotes engine and high-resolution craftsmanship gallery for luxury automotive detailers.",
    rationale: "Demonstrates meticulous craftsmanship through interactive service tiers, converting car enthusiasts into recurring subscribers.",
    intendedAction: "Custom Quote Request & Vehicle Scheduling",
    imageSrc: "https://img.b2bpic.net/free-photo/blue-pads-wheel-car_114579-4034.jpg",
    imageAlt: "Blue pads on the wheel of a car.",
    badge: "Fictional Concept Build",
    clientType: "Luxury Automotive Workshop",
    impactMetric: "+68% Higher Average Ticket Value",
  },
];

const COPIES = 4;

function Header({ label, title, kit, reduce }: { label: string; title: string; kit: KitMotion; reduce: boolean | null }) {
  const words = title.trim().split(/\s+/).filter(Boolean);
  const steps = Math.max(1, label.length);
  const typed = steps * 0.02;
  return (
    <div className="flex flex-col gap-[1.5rem] lg:flex-row lg:items-end lg:justify-between lg:gap-[var(--gap)]">
      <div className="flex min-w-0 flex-col gap-[1.75rem] lg:gap-[2.5rem]">
        {label && (
          <div className="flex items-center gap-[14px] font-mono text-[length:var(--text-label)] uppercase leading-[1.5]">
            <span className="size-2 rounded-full bg-[var(--cyan)]" />
            <motion.p
              initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
              whileInView={{ clipPath: "inset(0 0% 0 0)" }}
              viewport={{ once: true }}
              transition={{ duration: typed, ease: (t: number) => Math.floor(t * steps) / steps }}
              className="whitespace-nowrap text-[var(--cyan)] font-semibold tracking-widest"
            >
              {label}
            </motion.p>
          </div>
        )}
        {words.length > 0 && (
          <h2 aria-label={title} className="max-w-[14em] text-balance font-heading text-[length:var(--text-h2)] leading-none tracking-[-0.045em]">
            {words.map((word, i) => (
              <div key={i} aria-hidden="true" className="mr-[0.25em] -mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-top last:mr-0">
                <motion.div
                  initial={reduce ? false : { y: "110%" }}
                  whileInView={{ y: "0%" }}
                  viewport={{ once: true }}
                  transition={{ duration: kit.slow, ease: kit.ease, delay: typed * 0.5 + i * 0.04 }}
                >
                  {word}
                </motion.div>
              </div>
            ))}
          </h2>
        )}
      </div>
      <div className="hidden lg:block font-mono text-xs uppercase tracking-wider text-muted-foreground">
        Click any panel to explore full concept build breakdown →
      </div>
    </div>
  );
}

function Panel({
  item,
  index,
  total,
  x,
  kit,
  reduce,
  onSelect,
}: {
  item: CaseStudy;
  index: number;
  total: number;
  x: MotionValue<number>;
  kit: KitMotion;
  reduce: boolean | null;
  onSelect: (item: CaseStudy) => void;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const geo = useRef({ base: 0, width: 1, view: 1 });
  const isAccent = index % 2 === 1;
  const dir = index % 2 === 0 ? 1 : -1;

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const measure = () => {
      const rect = row.getBoundingClientRect();
      geo.current = { base: rect.left - x.get(), width: rect.width || 1, view: window.innerWidth || 1 };
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(row);
    return () => observer.disconnect();
  }, [x]);

  const offset = (v: number) => {
    const { base, width, view } = geo.current;
    return base + v + width / 2 - view / 2;
  };
  const wordX = useTransform(x, (v) => -offset(v) * 0.4 * dir);
  const wordOpacity = useTransform(x, (v) => 0.15 + 0.85 * Math.max(0, 1 - Math.abs(offset(v)) / (geo.current.view * 0.5)));

  const number = String(index + 1).padStart(2, "0");
  const count = String(total).padStart(2, "0");

  return (
    <article className="h-[max(22rem,calc(100svh-28rem))] w-[100vw] px-[var(--gutter)] lg:h-[max(26rem,calc(100svh-16rem))]">
      <div
        onClick={() => onSelect(item)}
        className={cn(
          "grid size-full grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden p-[var(--gutter)] cursor-pointer transition-all duration-300 group border",
          isAccent ? "border-[var(--primary)] bg-[rgba(59,91,255,0.08)] text-foreground backdrop-blur-[12px] hover:border-[var(--cyan)]" : "kit-glass hover:border-[var(--primary)]"
        )}
      >
        <div className="flex items-start justify-between gap-6 font-mono text-[length:var(--text-label)] uppercase leading-[1.5]">
          <div className="flex items-center gap-3">
            <span className="text-[var(--cyan)] font-bold">{number}</span>
            <span className="text-muted-foreground">/ {item.category}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-[var(--coral)]/15 border border-[var(--coral)]/40 px-2.5 py-0.5 text-[10px] text-[var(--coral)] font-semibold tracking-wider">
              {item.badge ?? "Fictional Concept Build"}
            </span>
            <span className="whitespace-nowrap text-muted-foreground">{number} / {count}</span>
          </div>
        </div>

        <div
          ref={rowRef}
          aria-hidden="true"
          className="relative flex items-center overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
        >
          <motion.div
            style={reduce ? undefined : { x: wordX, opacity: wordOpacity }}
            className="absolute left-1/2 top-1/2 flex w-max -translate-x-1/2 -translate-y-1/2 items-center gap-[0.22em] whitespace-nowrap font-heading text-[length:min(clamp(4.5rem,16vw,16rem),24svh)] leading-none tracking-[-0.065em] will-change-transform"
          >
            {Array.from({ length: COPIES }, (_, i) => (
              <div key={i} className="flex items-center gap-[0.22em]">
                <p>{item.title}</p>
                <div className="size-[0.13em] rounded-full bg-[var(--cyan)]" />
              </div>
            ))}
          </motion.div>
        </div>

        <div className="relative z-10 flex items-end justify-between gap-[var(--gap)] pt-2 border-t border-border/40">
          <motion.div initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.2 }} className="w-[clamp(9rem,18vw,18rem)] shrink-0">
            <motion.div
              variants={reduce ? undefined : { hidden: { clipPath: "inset(100% 0 0 0)" }, shown: { clipPath: "inset(0% 0 0 0)" } }}
              transition={{ duration: kit.slow, ease: kit.ease }}
            >
              <motion.div variants={reduce ? undefined : { hidden: { scale: 1.08 }, shown: { scale: 1 } }} transition={{ duration: kit.slow, ease: kit.ease }}>
                <ImageScrollParallax imageSrc={item.imageSrc} imageAlt={item.imageAlt ?? item.title} strength={0.1} className="rounded aspect-video object-cover border border-border" />
              </motion.div>
            </motion.div>
          </motion.div>

          <div className="flex flex-col items-end gap-2 text-right">
            <p className="max-w-[25rem] text-balance text-[length:var(--text-small)] leading-[1.5] opacity-90 lg:text-[length:var(--text-body)] font-heading">{item.tagline}</p>
            <span className="font-mono text-[length:var(--text-label)] uppercase tracking-wider text-[var(--cyan)] group-hover:underline flex items-center gap-1">
              Explore Concept Breakdown <span className="transition-transform group-hover:translate-x-1">→</span>
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function GalleryWordPanels({
  label = "01 / FLAGSHIP WORK",
  title = "Case Studies built to earn trust.",
  items = DEFAULT_ITEMS,
  ariaLabel,
  className,
}: GalleryWordPanelsProps) {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const x = useMotionValue(0);
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);

  // Grooming and Athletic items prioritized for Swing Poster Carousel
  const groomingAndAthleticItems = items.filter(
    (item) => item.category.toLowerCase().includes("grooming") || item.category.toLowerCase().includes("fitness") || item.category.toLowerCase().includes("athletic")
  );
  const swingItems: SwingPosterItem[] = (groomingAndAthleticItems.length > 0 ? groomingAndAthleticItems : items).concat(
    items.filter((item) => !groomingAndAthleticItems.includes(item))
  );

  const liquidItems: LiquidGlassItem[] = items.map((item) => ({
    image: item.imageSrc,
    title: item.title,
    subtitle: item.tagline,
    category: item.category,
    alt: item.imageAlt ?? item.title,
    badge: item.badge,
    impactMetric: item.impactMetric,
  }));

  const handleLiquidGlassSelect = (liquidItem: LiquidGlassItem) => {
    const match = items.find((i) => i.title === liquidItem.title);
    if (match) setSelectedCase(match);
  };

  return (
    <section aria-label={ariaLabel ?? "Selected work"} className={cn("relative overflow-x-clip text-foreground space-y-16 lg:space-y-24", className)}>
      {/* 1. Original Flagship Horizontal Panels */}
      <HorizontalScrollSection
        compact
        progress={false}
        x={x}
        header={<Header label={label} title={title} kit={kit} reduce={reduce} />}
        headerClassName="w-[var(--container)] max-w-none px-0"
        trackClassName="gap-0 px-0 md:gap-0"
        className="py-0"
      >
        {items.map((item, index) => (
          <Panel key={index} item={item} index={index} total={items.length} x={x} kit={kit} reduce={reduce} onSelect={setSelectedCase} />
        ))}
      </HorizontalScrollSection>

      {/* 2. Swing Poster Carousel (Highlighting Grooming and Athletic Case Studies) */}
      <div className="pt-8 border-t border-border/40">
        <SwingPosterCarousel
          items={swingItems}
          label="01A / GROOMING & ATHLETIC CASE STUDIES"
          title="Swing Poster Showcase"
          ariaLabel="Grooming and Athletic Case Studies Swing Carousel"
          onSelect={(item) => setSelectedCase(item as CaseStudy)}
        />
      </div>

      {/* 3. Liquid Glass Lens Carousel */}
      <div className="pt-8 border-t border-border/40">
        <LiquidGlassCarousel
          items={liquidItems}
          label="01B / LIQUID GLASS INTERACTIVE GALLERY"
          title="Liquid Glass Case Study Lens"
          description="Photos bend through a precision liquid glass lens as visitors drag."
          onSelect={handleLiquidGlassSelect}
        />
      </div>

      {/* Expandable Case Study Modal */}
      <AnimatePresence>
        {selectedCase && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[var(--background)]/95 backdrop-blur-xl"
            onClick={() => setSelectedCase(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative kit-glass w-full max-w-4xl max-h-[92vh] overflow-y-auto p-6 lg:p-10 text-foreground shadow-2xl border border-[var(--border)]"
            >
              <button
                onClick={() => setSelectedCase(null)}
                className="absolute top-6 right-6 font-mono text-[length:var(--text-label)] uppercase tracking-widest text-muted-foreground hover:text-[var(--cyan)] transition-colors"
              >
                [ Close ]
              </button>

              <div className="flex flex-wrap items-center gap-3 font-mono text-[length:var(--text-label)] uppercase tracking-widest text-[var(--cyan)]">
                <span>{selectedCase.category}</span>
                <span>•</span>
                <span className="text-muted-foreground">{selectedCase.clientType}</span>
                <span>•</span>
                <span className="rounded-full bg-[var(--coral)]/20 border border-[var(--coral)]/50 px-3 py-0.5 text-[10px] text-[var(--coral)] font-bold">
                  {selectedCase.badge ?? "Fictional Concept Build"}
                </span>
              </div>

              <h2 className="mt-4 font-heading text-[length:var(--text-h2)] text-foreground leading-tight">{selectedCase.title}</h2>
              <p className="mt-2 text-[length:var(--text-body-lg)] text-[var(--sand)] font-heading">{selectedCase.tagline}</p>

              {/* Art-Directed Mockup Showcase */}
              <div className="mt-6 overflow-hidden kit-card p-4 lg:p-6 border border-border bg-[var(--card)]/90">
                <div className="flex items-center justify-between pb-3 border-b border-border font-mono text-[length:var(--text-label)] text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <span className="size-2.5 rounded-full bg-[var(--coral)]" />
                    <span className="size-2.5 rounded-full bg-[var(--sand)]" />
                    <span className="size-2.5 rounded-full bg-[var(--cyan)]" />
                    <span className="ml-4 truncate text-xs text-foreground font-semibold">
                      kyzyne-preview.internal/{selectedCase.title.toLowerCase().replace(/\s+/g, '-')}
                    </span>
                  </div>
                  <span className="text-[10px] uppercase font-mono bg-[var(--primary)]/20 text-[var(--primary)] px-2.5 py-0.5 rounded border border-[var(--primary)]/40">
                    Interactive Concept Build
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 lg:grid-cols-3 gap-5">
                  <div className="lg:col-span-2 overflow-hidden border border-border rounded relative group">
                    <img src={selectedCase.imageSrc} alt={selectedCase.imageAlt ?? selectedCase.title} className="w-full h-[280px] object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)]/80 via-transparent to-transparent flex items-end p-4">
                      <span className="font-mono text-xs uppercase tracking-wider text-[var(--cyan)] bg-[var(--background)]/90 px-3 py-1 border border-[var(--cyan)]/30 rounded">
                        Desktop Viewport
                      </span>
                    </div>
                  </div>
                  
                  <div className="border border-border bg-[var(--background)]/70 p-5 rounded flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between font-mono text-xs uppercase text-[var(--cyan)]">
                        <span>Mobile Viewport</span>
                        <span className="size-2 rounded-full bg-emerald-400 animate-ping" />
                      </div>
                      <p className="mt-3 font-heading text-[length:var(--text-body)] text-foreground leading-snug">
                        {selectedCase.description}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-border/60">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground block">Key Metric Target</span>
                      <p className="font-mono text-sm font-bold text-[var(--sand)] mt-1">{selectedCase.impactMetric}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-border">
                <div>
                  <h4 className="font-mono text-[length:var(--text-label)] uppercase tracking-widest text-[var(--cyan)]">Strategic Rationale</h4>
                  <p className="mt-2 text-[length:var(--text-body)] text-muted-foreground leading-relaxed">{selectedCase.rationale}</p>
                </div>
                <div>
                  <h4 className="font-mono text-[length:var(--text-label)] uppercase tracking-widest text-[var(--cyan)]">Intended Action</h4>
                  <p className="mt-2 text-[length:var(--text-body)] text-muted-foreground leading-relaxed">{selectedCase.intendedAction}</p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-border/50">
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Fictional Concept Build • Designed by Jakai Flagg
                </p>
                <a
                  href="#contact"
                  onClick={() => setSelectedCase(null)}
                  className="btn-primary"
                >
                  <span className="btn-label">Build Similar Platform For Your Business</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
