import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import BlurReveal from "@/components/kit/BlurReveal";
import PerspectiveTiles, { type CaseStudyTile } from "@/components/showcase/PerspectiveTiles";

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
    imageAlt: "Bodybuilder working on his legs with weight machine at the gym.",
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
    <section data-drift="hero" aria-label={ariaLabel ?? "Selected work"} className={`relative py-[var(--section-space)] text-foreground ${className ?? ""}`}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)] border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between border-b border-border pb-6">
          <div>
            {label && (
              <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-2">
                {label}
              </BlurReveal>
            )}
            <BlurReveal as="h2" words={title} delay={0.05} className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-light" />
          </div>
          <BlurReveal delay={0.15} className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">
            3D Interactive Photo Ring · Click any project to explore
          </BlurReveal>
        </div>

        {/* 3D Turning Photo Ring */}
        <div className="py-4">
          <PerspectiveTiles
            items={items}
            onSelect={(item) => setSelectedCase(item)}
            ariaLabel="Interactive Case Studies 3D Ring"
          />
        </div>
      </div>

      {/* Expandable Case Study Breakdown Modal */}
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
              className="relative kit-glass w-full max-w-4xl max-h-[92vh] overflow-y-auto p-6 lg:p-10 text-foreground shadow-2xl border border-border"
            >
              <button
                onClick={() => setSelectedCase(null)}
                className="absolute top-6 right-6 font-mono text-[length:var(--text-label)] uppercase tracking-widest text-muted-foreground hover:text-foreground cursor-pointer"
              >
                [ Close ]
              </button>

              <div className="flex flex-wrap items-center gap-3 font-mono text-[length:var(--text-label)] uppercase tracking-widest text-muted-foreground">
                <span className="text-foreground">{selectedCase.category}</span>
                <span>·</span>
                <span>{selectedCase.clientType}</span>
                <span>·</span>
                <span className="border border-border bg-background px-2.5 py-0.5 text-[length:var(--text-label)] text-foreground">
                  {selectedCase.badge ?? "Fictional Concept Build"}
                </span>
              </div>

              <h2 className="mt-4 font-heading text-[length:var(--text-h2)] font-light text-foreground">{selectedCase.title}</h2>
              <p className="mt-2 text-[length:var(--text-body-lg)] text-muted-foreground font-sans">{selectedCase.tagline}</p>

              {/* Showcase Preview */}
              <div className="mt-6 border border-border bg-background p-4 lg:p-6">
                <div className="flex items-center justify-between pb-3 border-b border-border font-mono text-[length:var(--text-label)] text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-border" />
                    <span className="size-2 rounded-full bg-border" />
                    <span className="size-2 rounded-full bg-border" />
                    <span className="ml-4 truncate text-foreground font-mono">
                      kyzyne-preview.internal/{selectedCase.title.toLowerCase().replace(/\s+/g, '-')}
                    </span>
                  </div>
                  <span className="text-[length:var(--text-label)] uppercase font-mono border border-border px-2 py-0.5">
                    Concept Preview
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 lg:grid-cols-3 gap-5">
                  <div className="lg:col-span-2 overflow-hidden border border-border relative group">
                    <img src={selectedCase.imageSrc} alt={selectedCase.imageAlt ?? selectedCase.title} className="w-full h-[280px] object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent flex items-end p-4">
                      <span className="font-mono text-[length:var(--text-label)] uppercase tracking-wider text-foreground bg-background px-3 py-1 border border-border">
                        Desktop Viewport
                      </span>
                    </div>
                  </div>
                  
                  <div className="border border-border bg-background p-5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">
                        <span>Mobile Viewport</span>
                        <span className="size-2 rounded-full bg-foreground animate-ping" />
                      </div>
                      <p className="mt-3 font-sans text-[length:var(--text-body)] text-foreground leading-snug">
                        {selectedCase.description}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-border">
                      <span className="font-mono text-[length:var(--text-label)] uppercase tracking-wider text-muted-foreground block">Key Metric Target</span>
                      <p className="font-mono text-[length:var(--text-small)] font-bold text-foreground mt-1">{selectedCase.impactMetric}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-border">
                <div>
                  <h4 className="font-mono text-[length:var(--text-label)] uppercase tracking-widest text-muted-foreground">Strategic Rationale</h4>
                  <p className="mt-2 text-[length:var(--text-body)] text-foreground leading-relaxed">{selectedCase.rationale}</p>
                </div>
                <div>
                  <h4 className="font-mono text-[length:var(--text-label)] uppercase tracking-widest text-muted-foreground">Intended Action</h4>
                  <p className="mt-2 text-[length:var(--text-body)] text-foreground leading-relaxed">{selectedCase.intendedAction}</p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-border">
                <p className="font-mono text-[length:var(--text-label)] uppercase tracking-wider text-muted-foreground">
                  Fictional Concept Build · Designed by Jakai Flagg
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
