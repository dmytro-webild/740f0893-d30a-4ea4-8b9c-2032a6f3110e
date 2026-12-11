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
    imageSrc: "https://img.b2bpic.net/free-photo/close-up-details-hairdresser-salon_23-2149205862.jpg",
    imageAlt: "Close up details of hairdresser salon",
    badge: "Concept Build",
    clientType: "Boutique Grooming Studio",
    impactMetric: "+42% Recurring VIP Member Conversions",
    images: [
      {
        src: "https://img.b2bpic.net/free-photo/brown-vintage-leather-chair-stylish-barber-shop_627829-6180.jpg",
        alt: "Brown vintage leather chair at stylish barber shop",
        label: "01 / Primary Digital Flagship & Booking Hero",
      },
      {
        src: "https://img.b2bpic.net/free-photo/brave-enough-brutal-lumberjack-cutting-wood-sharp-blade-brutality-masculinity-bearded-lumberjack-lumberjack-style-man-with-axe-bearded-man-hold-axe-isolated-white-danger-concept_231208-8923.jpg",
        alt: "Brave enough. Brutal lumberjack. Cutting wood. Sharp blade. Brutality and masculinity. Bearded lumberjack. Lumberjack st",
        label: "02 / Service Scope & Craftsmanship Detail",
      },
      {
        src: "https://img.b2bpic.net/free-photo/modern-minimalist-office-black-white_23-2151777533.jpg",
        alt: "Modern and minimalist office in black and white",
        label: "03 / Studio Atmosphere & VIP Lounge",
      },
      {
        src: "https://img.b2bpic.net/free-photo/child-getting-haircut-salon_23-2150462472.jpg",
        alt: "Child getting a haircut at the salon",
        label: "04 / VIP Client Experience & Membership View",
      },
    ],
  },
  {
    title: "FORGE Athletic",
    category: "Fitness / Memberships",
    tagline: "Architectural Performance Club",
    description: "High-contrast membership showcase and digital identity for elite athletic training facility.",
    rationale: "Positions local training facility as an elite regional athletic club, maximizing membership conversion rates.",
    intendedAction: "Private Assessment Booking & Membership Enrollment",
    imageSrc: "https://img.b2bpic.net/free-photo/muscular-man-lifting-dumbbells_23-2147688206.jpg",
    imageAlt: "Muscular man lifting dumbbells",
    badge: "Concept Build",
    clientType: "Elite Athletic Training Facility",
    impactMetric: "+3.5x High-Tier Membership Inquiries",
    images: [
      {
        src: "https://img.b2bpic.net/free-photo/athlete-with-barbell-swings-his-arms-gym-sport-lifestyle_169016-58380.jpg",
        alt: "An athlete with a barbell swings his arms in the gym Sport lifestyle",
        label: "01 / Membership Showcase & Assessment Hero",
      },
      {
        src: "https://img.b2bpic.net/free-photo/kettlebells-gym_23-2152017165.jpg",
        alt: "Kettlebells in gym",
        label: "02 / Performance Equipment & Iron Rig Detail",
      },
      {
        src: "https://img.b2bpic.net/free-photo/pensive-black-man-using-gym-equipment-looking-away_1262-16356.jpg",
        alt: "Pensive black man using gym equipment and looking away",
        label: "03 / High-Intensity Program & Coaching View",
      },
      {
        src: "https://img.b2bpic.net/free-photo/modern-urban-gym_23-2151918003.jpg",
        alt: "Modern and urban gym",
        label: "04 / Training Grounds & Facility Layout",
      },
    ],
  },
  {
    title: "EMBER",
    category: "Dining / Reservations",
    tagline: "Sensory Culinary Destination",
    description: "Cinematic digital showroom with immersive venue highlights and automated table reservation routing.",
    rationale: "Immerses guests in atmosphere prior to arrival, driving high-margin private party bookings and weekend table reservations.",
    intendedAction: "Table Reservation & Private Event Inquiry Routing",
    imageSrc: "https://img.b2bpic.net/free-photo/dessert-with-strawberry-cafe_181624-26180.jpg",
    imageAlt: "Dessert with strawberry in a cafe",
    badge: "Concept Build",
    clientType: "High-End Culinary Restaurant",
    impactMetric: "Fully Booked Weekend Private Dining Slots",
    images: [
      {
        src: "https://img.b2bpic.net/free-photo/delicious-smoke-cooked-food_23-2151259634.jpg",
        alt: "Delicious smoke-cooked food",
        label: "01 / Culinary Showcase & Reservation Hero",
      },
      {
        src: "https://img.b2bpic.net/free-photo/unrecognizable-man-holding-eating-asian-curry-soup-with-vegetables-dark-background-selective-focus_1220-7662.jpg",
        alt: "Unrecognizable man holding eating asian curry soup with vegetables on dark background Selective focus",
        label: "02 / Kitchen Craft & Wood-Fired Preparation",
      },
      {
        src: "https://img.b2bpic.net/free-photo/delicious-cocktail-table-with-ice_23-2150124856.jpg",
        alt: "Delicious cocktail on table with ice",
        label: "03 / Mixology & Beverage Program Highlight",
      },
      {
        src: "https://img.b2bpic.net/free-photo/restaurant-with-green-wall-wooden-table-with-row-tables-planter-with-plant-background_188544-37710.jpg",
        alt: "A restaurant with a green wall and a wooden table with a row of tables and a planter with a plant in the background.",
        label: "04 / Venue Atmosphere & Private Event Suite",
      },
    ],
  },
  {
    title: "ShineLine Detail Co.",
    category: "Detailing / Quotes",
    tagline: "Exotic Paint Correction & Ceramic Studio",
    description: "Bespoke digital quotes engine and high-resolution craftsmanship gallery for luxury automotive detailers.",
    rationale: "Demonstrates meticulous craftsmanship through interactive service tiers, converting car enthusiasts into recurring subscribers.",
    intendedAction: "Custom Quote Request & Vehicle Scheduling",
    imageSrc: "https://img.b2bpic.net/free-photo/close-up-car-care-process_23-2149193578.jpg",
    imageAlt: "Close up on car care process",
    badge: "Concept Build",
    clientType: "Luxury Automotive Workshop",
    impactMetric: "+68% Higher Average Ticket Value",
    images: [
      {
        src: "https://img.b2bpic.net/free-photo/man-car-service-doing-car-ceramic-procedure_1303-29063.jpg",
        alt: "Man at car service doing car ceramic procedure",
        label: "01 / Digital Quote Engine & Wheel Detail Hero",
      },
      {
        src: "https://img.b2bpic.net/free-photo/modern-minimalist-office-black-white_23-2151777533.jpg",
        alt: "Modern and minimalist office in black and white",
        label: "02 / Ceramic Coating & Paint Correction Gloss",
      },
      {
        src: "https://img.b2bpic.net/free-photo/beautiful-car-polishing-service_23-2149212246.jpg",
        alt: "Beautiful car at polishing service",
        label: "03 / Studio Craftsmanship & Inspection Lighting",
      },
      {
        src: "https://img.b2bpic.net/free-photo/headlight-lamp-car_1339-3034.jpg",
        alt: "Headlight lamp car",
        label: "04 / Showroom Delivery & Finished Vehicle Gallery",
      },
    ],
  },
];

export default function GalleryWordPanels({
  label = "FLAGSHIP WORK",
  title = "Concept Builds",
  items = DEFAULT_ITEMS,
  ariaLabel,
  className,
}: GalleryWordPanelsProps) {
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);
  const [activeImageIdx, setActiveImageIdx] = useState<number>(0);

  const handleSelectCase = (item: CaseStudy) => {
    setSelectedCase(item);
    setActiveImageIdx(0);
  };

  const currentCaseImages = selectedCase?.images ?? [
    {
      src: selectedCase?.imageSrc ?? "",
      alt: selectedCase?.imageAlt ?? selectedCase?.title ?? "",
      label: "01 / Primary Digital Flagship View",
    },
  ];

  const activePhoto = currentCaseImages[activeImageIdx] ?? currentCaseImages[0];

  return (
    <section data-drift="hero" aria-label={ariaLabel ?? "Selected work"} className={`relative py-[var(--section-space)] text-foreground ${className ?? ""}`}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)] border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-6 lg:p-8 backdrop-blur-[14px]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between border-b border-border pb-6">
          <div>
            {label && (
              <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-2">
                {label}
              </BlurReveal>
            )}
            <BlurReveal as="h2" words={title} delay={0.05} className="max-w-3xl text-balance text-[length:var(--text-h2)] font-light" />
          </div>
          <BlurReveal delay={0.15} className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">
            3D Interactive Photo Ring · Click any project to explore
          </BlurReveal>
        </div>

        {/* Tap-to-Open ShineLine Preview */}
        {(() => {
          const shineLine = items.find((item) => item.title.includes("ShineLine")) ?? items[3];
          if (!shineLine) return null;
          return (
            <BlurReveal delay={0.1}>
              <div
                onClick={() => handleSelectCase(shineLine)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSelectCase(shineLine);
                  }
                }}
                role="button"
                tabIndex={0}
                className="group relative cursor-pointer border border-border bg-[color-mix(in_srgb,var(--background)_90%,transparent)] p-5 sm:p-6 transition-all duration-300 hover:border-foreground/50 hover:bg-foreground/[0.03] active:scale-[0.995] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
              >
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  {/* Mobile Screenshot Frame */}
                  <div className="relative shrink-0 w-36 sm:w-40 aspect-[9/16] rounded-2xl border-2 border-border bg-background shadow-lg overflow-hidden flex flex-col group-hover:border-foreground/50 transition-colors">
                    <div className="h-4 w-full bg-background border-b border-border flex justify-center items-center shrink-0">
                      <div className="w-8 h-1 rounded-full bg-muted-foreground/30"></div>
                    </div>
                    <img
                      src={shineLine.images?.[0]?.src ?? shineLine.imageSrc}
                      alt={shineLine.images?.[0]?.alt ?? shineLine.imageAlt ?? "ShineLine Detail Co. Mobile Quote Flow"}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Info & Call to Action */}
                  <div className="flex flex-col justify-between flex-1 gap-3 text-center sm:text-left">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-widest bg-foreground/10 text-foreground px-2.5 py-0.5 rounded border border-foreground/20">
                          Tap-to-Open Preview
                        </span>
                        <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-wider">
                          {shineLine.category}
                        </span>
                      </div>
                      <h3 className="font-heading text-[length:var(--text-h3)] font-light text-foreground">
                        {shineLine.title}
                      </h3>
                      <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed max-w-2xl">
                        Request a detailing quote directly from your phone in under 60 seconds.
                      </p>
                    </div>

                    <div className="pt-3 border-t border-border/50 flex items-center justify-center sm:justify-start gap-2 font-mono text-[length:var(--text-label)] text-foreground group-hover:underline">
                      <span>Tap to open ShineLine interactive preview</span>
                      <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </BlurReveal>
          );
        })()}

        {/* 3D Turning Photo Ring */}
        <div className="py-4">
          <PerspectiveTiles
            items={items}
            onSelect={handleSelectCase}
            ariaLabel="Interactive Concept Builds 3D Ring"
          />
        </div>
      </div>

      {/* Expandable Concept Build Breakdown Modal */}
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
                  {selectedCase.badge ?? "Concept Build"}
                </span>
              </div>

              <h3 className="mt-4 font-heading text-[length:var(--text-h3)] font-light text-foreground">{selectedCase.title}</h3>
              <p className="mt-2 text-[length:var(--text-body-lg)] text-muted-foreground font-sans">{selectedCase.tagline}</p>

              {/* Showcase Preview & 4 Imagery Placeholders Gallery */}
              <div className="mt-6 border border-border bg-background p-4 lg:p-6">
                <div className="flex flex-wrap items-center justify-between pb-3 border-b border-border font-mono text-[length:var(--text-label)] text-muted-foreground gap-2">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-border" />
                    <span className="size-2 rounded-full bg-border" />
                    <span className="size-2 rounded-full bg-border" />
                    <span className="ml-4 truncate text-foreground font-mono">
                      kyzyne-preview.internal/{selectedCase.title.toLowerCase().replace(/\s+/g, '-')}
                    </span>
                  </div>
                  <span className="text-[length:var(--text-label)] uppercase font-mono border border-border px-2 py-0.5">
                    Concept Gallery · View {activeImageIdx + 1} of {currentCaseImages.length}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 lg:grid-cols-3 gap-5">
                  <div className="lg:col-span-2 overflow-hidden border border-border relative group bg-black/40">
                    <img
                      src={activePhoto.src}
                      alt={activePhoto.alt}
                      className="w-full h-[280px] lg:h-[320px] object-cover transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent flex items-end p-4">
                      <span className="font-mono text-[length:var(--text-label)] uppercase tracking-wider text-foreground bg-background px-3 py-1 border border-border">
                        {activePhoto.label}
                      </span>
                    </div>
                  </div>
                  
                  <div className="border border-border bg-background p-5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">
                        <span>Concept Aesthetics</span>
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

                {/* 4 High-Quality Imagery Placeholders Selector Strip */}
                <div className="mt-5 pt-4 border-t border-border">
                  <div className="flex items-center justify-between mb-3 font-mono text-[length:var(--text-label)] uppercase tracking-wider text-muted-foreground">
                    <span>Industry Imagery Placeholders ({currentCaseImages.length} Views)</span>
                    <span>Click thumbnail to switch preview</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {currentCaseImages.map((img, idx) => (
                      <button
                        key={img.src + idx}
                        onClick={() => setActiveImageIdx(idx)}
                        className={`group relative flex flex-col overflow-hidden border text-left transition-all duration-300 cursor-pointer ${
                          activeImageIdx === idx
                            ? "border-foreground ring-1 ring-foreground bg-foreground/5"
                            : "border-border opacity-70 hover:opacity-100 hover:border-foreground/50"
                        }`}
                      >
                        <div className="aspect-[16/10] w-full overflow-hidden relative">
                          <img
                            src={img.src}
                            alt={img.alt}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute top-1.5 left-1.5 font-mono text-[9px] uppercase px-1.5 py-0.5 bg-background/90 text-foreground border border-border">
                            0{idx + 1}
                          </div>
                        </div>
                        <div className="p-2 font-mono text-[10px] uppercase truncate text-foreground border-t border-border bg-background">
                          {img.label.split("/")[1]?.trim() ?? img.label}
                        </div>
                      </button>
                    ))}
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
                  Concept Build · Designed by Jakai Flagg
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
