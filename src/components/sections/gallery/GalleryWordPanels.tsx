import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useTransform, type MotionValue, AnimatePresence } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import HorizontalScrollSection from "@/components/animation/HorizontalScrollSection";
import ImageScrollParallax from "@/components/animation/ImageScrollParallax";
import { useKitMotion, type KitMotion } from "@/components/kit/kitMotion";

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
    imageSrc: "photo://luxury black modern barber shop interior lounge",
    imageAlt: "BLVCK CHAIR digital booking mockup",
    badge: "Case Study Preview",
  },
  {
    title: "FORGE Athletic",
    category: "Fitness / Memberships",
    tagline: "Architectural Performance Club",
    description: "High-contrast membership showcase and digital identity for elite athletic training facility.",
    rationale: "Positions local training facility as an elite regional athletic club, maximizing membership conversion rates.",
    intendedAction: "Private Assessment Booking & Membership Enrollment",
    imageSrc: "photo://modern athletic training club gym equipment",
    imageAlt: "FORGE Athletic club website mockup",
    badge: "Case Study Preview",
  },
  {
    title: "EMBER",
    category: "Dining / Reservations",
    tagline: "Sensory Culinary Destination",
    description: "Cinematic digital showroom with immersive venue highlights and automated table reservation routing.",
    rationale: "Immerses guests in atmosphere prior to arrival, driving high-margin private party bookings and weekend table reservations.",
    intendedAction: "Table Reservation & Private Event Inquiry Routing",
    imageSrc: "photo://dark mood moody restaurant fine dining table setting",
    imageAlt: "EMBER dining website mockup",
    badge: "Case Study Preview",
  },
  {
    title: "ShineLine Detail Co.",
    category: "Detailing / Quotes",
    tagline: "Exotic Paint Correction & Ceramic Studio",
    description: "Bespoke digital quotes engine and high-resolution craftsmanship gallery for luxury automotive detailers.",
    rationale: "Demonstrates meticulous craftsmanship through interactive service tiers, converting car enthusiasts into recurring subscribers.",
    intendedAction: "Custom Quote Request & Vehicle Scheduling",
    imageSrc: "photo://luxury sports car ceramic coating detailing shop",
    imageAlt: "ShineLine Detail Co. auto detailing mockup",
    badge: "Case Study Preview",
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
            <motion.p
              initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
              whileInView={{ clipPath: "inset(0 0% 0 0)" }}
              viewport={{ once: true }}
              transition={{ duration: typed, ease: (t: number) => Math.floor(t * steps) / steps }}
              className="whitespace-nowrap text-foreground"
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
    <article className="h-[max(20rem,calc(100svh-30rem))] w-[100vw] px-[var(--gutter)] lg:h-[max(24rem,calc(100svh-18rem))]">
      <div
        onClick={() => onSelect(item)}
        className={cn(
          "grid size-full grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden p-[var(--gutter)] cursor-pointer transition-colors duration-300 group",
          isAccent ? "border border-accent bg-[var(--accent-glass)] text-accent-foreground backdrop-blur-[10px] lg:backdrop-blur-[16px]" : "kit-glass hover:border-accent"
        )}
      >
        <div className="flex items-start justify-between gap-6 font-mono text-[length:var(--text-label)] uppercase leading-[1.5]">
          <p className="min-w-0 truncate">
            {number} / {item.category}
          </p>
          <p className="whitespace-nowrap">
            {number} / {count}
          </p>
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
                <div className="size-[0.13em] rounded-full bg-current" />
              </div>
            ))}
          </motion.div>
        </div>

        <div className="relative z-10 flex items-end justify-between gap-[var(--gap)]">
          <motion.div initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.2 }} className="w-[clamp(8.5rem,17vw,16rem)] shrink-0">
            <motion.div
              variants={reduce ? undefined : { hidden: { clipPath: "inset(100% 0 0 0)" }, shown: { clipPath: "inset(0% 0 0 0)" } }}
              transition={{ duration: kit.slow, ease: kit.ease }}
            >
              <motion.div variants={reduce ? undefined : { hidden: { scale: 1.08 }, shown: { scale: 1 } }} transition={{ duration: kit.slow, ease: kit.ease }}>
                <ImageScrollParallax imageSrc={item.imageSrc} imageAlt={item.imageAlt ?? item.title} strength={0.1} className="rounded-none aspect-video object-cover" />
              </motion.div>
            </motion.div>
          </motion.div>

          <div className="flex flex-col items-end gap-2 text-right">
            <p className="max-w-[25rem] text-balance text-[length:var(--text-small)] leading-[1.5] opacity-90 lg:text-[length:var(--text-body)] font-heading">{item.tagline}</p>
            <span className="font-mono text-[length:var(--text-label)] uppercase tracking-wider text-accent group-hover:underline">View Case Study →</span>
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

  return (
    <section aria-label={ariaLabel ?? "Selected work"} className={cn("relative overflow-x-clip text-foreground", className)}>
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

      {/* Expandable Case Study Modal */}
      <AnimatePresence>
        {selectedCase && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/90 backdrop-blur-md"
            onClick={() => setSelectedCase(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative kit-glass w-full max-w-4xl max-h-[90vh] overflow-y-auto p-6 lg:p-10 text-foreground shadow-2xl"
            >
              <button
                onClick={() => setSelectedCase(null)}
                className="absolute top-6 right-6 font-mono text-[length:var(--text-label)] uppercase tracking-widest text-muted-foreground hover:text-accent"
              >
                [ Close ]
              </button>

              <div className="flex items-center gap-3 font-mono text-[length:var(--text-label)] uppercase tracking-widest text-accent">
                <span>{selectedCase.category}</span>
                {selectedCase.badge && (
                  <>
                    <span>•</span>
                    <span className="text-foreground">{selectedCase.badge}</span>
                  </>
                )}
              </div>

              <h2 className="mt-3 font-heading text-[length:var(--text-h2)] text-foreground">{selectedCase.title}</h2>
              <p className="mt-1 text-[length:var(--text-body-lg)] text-accent">{selectedCase.tagline}</p>

              {/* Bespoke Desktop & Mobile Website Mockup Showcase */}
              <div className="mt-6 overflow-hidden kit-card p-4 lg:p-6 border border-border">
                <div className="flex items-center gap-2 pb-3 border-b border-border font-mono text-[length:var(--text-label)] text-muted-foreground">
                  <span className="size-2.5 rounded-full bg-destructive" />
                  <span className="size-2.5 rounded-full bg-accent" />
                  <span className="size-2.5 rounded-full bg-foreground" />
                  <span className="ml-4 truncate">https://kyzyne-preview.internal/{selectedCase.title.toLowerCase().replace(/\s+/g, '-')}</span>
                </div>
                <div className="mt-4 grid grid-cols-1 lg:grid-cols-3 gap-4">
                  <div className="lg:col-span-2 overflow-hidden border border-border">
                    <img src={selectedCase.imageSrc} alt={selectedCase.imageAlt} className="w-full h-[260px] object-cover" />
                  </div>
                  <div className="border border-border bg-background/50 p-4 flex flex-col justify-between">
                    <div>
                      <span className="font-mono text-[length:var(--text-label)] uppercase text-accent">Mobile Viewport</span>
                      <p className="mt-2 font-heading text-[length:var(--text-body)] text-foreground">Optimized conversion funnel for handheld booking.</p>
                    </div>
                    <div className="mt-4 rounded border border-accent/40 bg-accent/10 p-3 text-xs text-accent font-mono">
                      Inert Demo Sandbox
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-border">
                <div>
                  <h4 className="font-mono text-[length:var(--text-label)] uppercase tracking-widest text-accent">Strategic Rationale</h4>
                  <p className="mt-2 text-[length:var(--text-body)] text-muted-foreground leading-relaxed">{selectedCase.rationale}</p>
                </div>
                <div>
                  <h4 className="font-mono text-[length:var(--text-label)] uppercase tracking-widest text-accent">Intended Action</h4>
                  <p className="mt-2 text-[length:var(--text-body)] text-muted-foreground leading-relaxed">{selectedCase.intendedAction}</p>
                </div>
              </div>

              <div className="mt-8 flex justify-end">
                <a
                  href="#contact"
                  onClick={() => setSelectedCase(null)}
                  className="btn-primary"
                >
                  <span className="btn-label">Build Similar Platform</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
