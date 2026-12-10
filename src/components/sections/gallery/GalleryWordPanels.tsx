import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import PerspectiveTiles, { type CaseStudyTile } from "@/components/showcase/PerspectiveTiles";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type CaseStudy = CaseStudyTile;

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

export default function GalleryWordPanels({
  label = "01 / FLAGSHIP WORK",
  title = "Case Studies built to earn trust.",
  items = DEFAULT_ITEMS,
  ariaLabel,
  className,
}: GalleryWordPanelsProps) {
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);

  return (
    <section aria-label={ariaLabel ?? "Selected work"} className={cn("relative overflow-x-clip text-foreground py-[var(--section-space)]", className)}>
      <div className="w-[var(--container)] mx-auto mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-3 font-mono text-[length:var(--text-label)] uppercase leading-[1.5] text-[var(--cyan)] mb-3">
            <span className="size-2 rounded-full bg-[var(--cyan)] animate-pulse" />
            <span className="font-semibold tracking-widest">{label}</span>
          </div>
          <h2 className="font-heading text-[length:var(--text-h2)] leading-none tracking-[-0.045em] text-foreground">
            {title}
          </h2>
        </div>
        <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground max-w-xs md:text-right">
          3D Interactive Photo Ring • Click any project to explore breakdown →
        </div>
      </div>

      {/* 3D Turning Photo Ring */}
      <PerspectiveTiles
        items={items}
        onSelect={(item) => setSelectedCase(item)}
        ariaLabel="Interactive Case Studies 3D Ring"
      />

      {/* Expandable Case Study Breakdown Modal */}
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
                className="absolute top-6 right-6 font-mono text-[length:var(--text-label)] uppercase tracking-widest text-muted-foreground hover:text-[var(--cyan)] transition-colors cursor-pointer"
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
