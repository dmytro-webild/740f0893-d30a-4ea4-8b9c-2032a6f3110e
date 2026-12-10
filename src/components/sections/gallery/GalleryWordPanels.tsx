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
    imageSrc: "photo://luxury barber shop chair with leather and dark wood interior",
    imageAlt: "BLVCK CHAIR luxury barber chair and dark wood grooming studio interior",
    badge: "Fictional Concept Build",
    clientType: "Boutique Grooming Studio",
    impactMetric: "+42% Recurring VIP Member Conversions",
    images: [
      {
        src: "photo://luxury barber shop chair with leather and dark wood interior",
        alt: "Luxury barber chair in dark leather grooming studio",
        label: "01 / Primary Digital Flagship & Booking Hero",
      },
      {
        src: "photo://straight razor hair grooming and beard trim styling",
        alt: "Precision straight razor grooming and beard care detail",
        label: "02 / Service Scope & Craftsmanship Detail",
      },
      {
        src: "photo://dark moody luxury barber lounge interior with warm mirror lighting",
        alt: "Dark moody luxury barber lounge interior with warm mirror lighting",
        label: "03 / Studio Atmosphere & VIP Lounge",
      },
      {
        src: "photo://man getting stylish hair cut in luxury grooming studio",
        alt: "VIP client grooming session in high-contrast salon studio",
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
    imageSrc: "photo://bodybuilder or athlete training with weight machine at modern gym",
    imageAlt: "FORGE Athletic bodybuilder working on weight machine at gym",
    badge: "Fictional Concept Build",
    clientType: "Elite Athletic Training Facility",
    impactMetric: "+3.5x High-Tier Membership Inquiries",
    images: [
      {
        src: "photo://bodybuilder or athlete training with weight machine at modern gym",
        alt: "Elite athlete training on leg press machine in gym",
        label: "01 / Membership Showcase & Assessment Hero",
      },
      {
        src: "photo://heavy iron barbell weights on gym floor moody athletic lighting",
        alt: "Heavy iron barbell weights and gym equipment in moody lighting",
        label: "02 / Performance Equipment & Iron Rig Detail",
      },
      {
        src: "photo://athletic athlete performing high intensity workout in training studio",
        alt: "Sprinter executing explosive training routine in athletic club",
        label: "03 / High-Intensity Program & Coaching View",
      },
      {
        src: "photo://modern athletic club facility interior with weights and turf",
        alt: "Architectural gym layout with synthetic turf lane and power racks",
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
    imageSrc: "photo://gourmet fine dining dish on black plate with spices and smoke",
    imageAlt: "EMBER gourmet culinary presentation on black plate with dark spices",
    badge: "Fictional Concept Build",
    clientType: "High-End Culinary Restaurant",
    impactMetric: "Fully Booked Weekend Private Dining Slots",
    images: [
      {
        src: "photo://gourmet fine dining dish on black plate with spices and smoke",
        alt: "Plated gourmet roasted delicacy with artisan garnishes and smoke",
        label: "01 / Culinary Showcase & Reservation Hero",
      },
      {
        src: "photo://chef plating gourmet dish in restaurant kitchen with wood fire glow",
        alt: "Executive chef precision-plating dish over open hearth flame",
        label: "02 / Kitchen Craft & Wood-Fired Preparation",
      },
      {
        src: "photo://craft cocktail glass at upscale modern cocktail bar",
        alt: "Craft cocktail with ice and botanicals at moody marble bar",
        label: "03 / Mixology & Beverage Program Highlight",
      },
      {
        src: "photo://moody dark upscale restaurant dining interior table setting",
        alt: "Sophisticated candlelit restaurant seating and private dining hall",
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
    imageSrc: "photo://blue polishing pad on sports car wheel during automotive detailing",
    imageAlt: "ShineLine Detail Co blue polishing pad on sports car wheel",
    badge: "Fictional Concept Build",
    clientType: "Luxury Automotive Workshop",
    impactMetric: "+68% Higher Average Ticket Value",
    images: [
      {
        src: "photo://blue polishing pad on sports car wheel during automotive detailing",
        alt: "Precision wheel polishing pad on high-end exotic vehicle wheel",
        label: "01 / Digital Quote Engine & Wheel Detail Hero",
      },
      {
        src: "photo://supercar ceramic coating high gloss paint reflection detail",
        alt: "Exotic car hood displaying hydrophobic ceramic coating reflection",
        label: "02 / Ceramic Coating & Paint Correction Gloss",
      },
      {
        src: "photo://auto detailer buffing car hood with dual action polisher",
        alt: "Master detailer operating orbital buffer under studio inspection lighting",
        label: "03 / Studio Craftsmanship & Inspection Lighting",
      },
      {
        src: "photo://exotic sports car headlight in sleek auto detailing studio",
        alt: "Finished supercar headlight and front fascia inside clean studio bay",
        label: "04 / Showroom Delivery & Finished Vehicle Gallery",
      },
    ],
  },
];

export default function GalleryWordPanels({
  label = "FLAGSHIP WORK",
  title = "Case Studies built to earn trust.",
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

        {/* 3D Turning Photo Ring */}
        <div className="py-4">
          <PerspectiveTiles
            items={items}
            onSelect={handleSelectCase}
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
