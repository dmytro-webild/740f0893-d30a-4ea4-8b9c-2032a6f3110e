import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useLenis } from "lenis/react";
import BlurReveal from "@/components/kit/BlurReveal";
import PerspectiveTiles, { type CaseStudyTile } from "@/components/showcase/PerspectiveTiles";
import ShineLineConceptMiniSite from "./ShineLineConceptMiniSite";

export type CaseStudy = CaseStudyTile & {
  phoneSrc?: string;
  desktopSrc?: string;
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
    imageSrc: "https://img.b2bpic.net/free-photo/close-up-details-hairdresser-salon_23-2149205862.jpg",
    imageAlt: "Close up details of hairdresser salon",
    badge: "Concept Build",
    clientType: "Boutique Grooming Studio",
    impactMetric: "+42% Recurring VIP Member Conversions",
    phoneSrc: "https://img.b2bpic.net/free-photo/close-up-details-hairdresser-salon_23-2149205862.jpg",
    desktopSrc: "https://img.b2bpic.net/free-photo/brown-vintage-leather-chair-stylish-barber-shop_627829-6180.jpg",
    images: [
      {
        src: "https://img.b2bpic.net/free-photo/illustrator-tools-arrangement-still-life_23-2150174529.jpg",
        alt: "Illustrator tools arrangement still life",
        label: "01 / Primary Digital Flagship & Booking Hero",
      },
      {
        src: "https://img.b2bpic.net/free-photo/empty-professional-psychotherapy-office-with-modern-couch-furniture_482257-124895.jpg",
        alt: "Empty professional psychotherapy office with a modern couch and furniture",
        label: "02 / Service Scope & Craftsmanship Detail",
      },
      {
        src: "https://img.b2bpic.net/free-photo/it-employees-startup-office-working-computer-desks_482257-125003.jpg",
        alt: "IT employees in startup office working at computer desks",
        label: "03 / Studio Atmosphere & VIP Lounge",
      },
      {
        src: "https://img.b2bpic.net/free-vector/gradient-brand-manual-presentation_23-2149851331.jpg",
        alt: "Gradient brand manual presentation",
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
    imageSrc: "https://img.b2bpic.net/free-photo/coworkers-office-with-architecture-plans-computer_329181-12346.jpg",
    imageAlt: "Coworkers at office with architecture plans and a computer",
    badge: "Concept Build",
    clientType: "Elite Athletic Training Facility",
    impactMetric: "+3.5x High-Tier Membership Inquiries",
    phoneSrc: "https://img.b2bpic.net/free-photo/muscular-man-lifting-dumbbells_23-2147688206.jpg",
    desktopSrc: "https://img.b2bpic.net/free-photo/athlete-with-barbell-swings-his-arms-gym-sport-lifestyle_169016-58380.jpg",
    images: [
      {
        src: "https://img.b2bpic.net/free-photo/athlete-with-barbell-swings-his-arms-gym-sport-lifestyle_169016-58380.jpg",
        alt: "An athlete with a barbell swings his arms in the gym",
        label: "01 / Membership Showcase & Assessment Hero",
      },
      {
        src: "https://img.b2bpic.net/free-photo/high-angle-children-s-desk-with-calculator-laptop_23-2149025222.jpg",
        alt: "High angle of childrens desk with calculator and laptop",
        label: "02 / Performance Equipment & Iron Rig Detail",
      },
      {
        src: "https://img.b2bpic.net/free-photo/side-view-woman-garage-sale_23-2150574510.jpg",
        alt: "Side view woman at garage sale",
        label: "03 / High-Intensity Program & Coaching View",
      },
      {
        src: "https://img.b2bpic.net/free-photo/top-view-perfumes-arrangement_23-2149234323.jpg",
        alt: "Top view perfumes arrangement",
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
    imageSrc: "https://img.b2bpic.net/free-photo/middle-aged-hispanic-business-people_23-2151099207.jpg",
    imageAlt: "Middle aged hispanic business people",
    badge: "Concept Build",
    clientType: "High-End Culinary Restaurant",
    impactMetric: "Fully Booked Weekend Private Dining Slots",
    phoneSrc: "https://img.b2bpic.net/free-photo/dessert-with-strawberry-cafe_181624-26180.jpg",
    desktopSrc: "https://img.b2bpic.net/free-photo/delicious-smoke-cooked-food_23-2151259634.jpg",
    images: [
      {
        src: "https://img.b2bpic.net/free-photo/top-view-cup-coffee-with-watercolors_23-2148563646.jpg",
        alt: "Top view cup of coffee with watercolors",
        label: "01 / Culinary Showcase & Reservation Hero",
      },
      {
        src: "https://img.b2bpic.net/free-photo/white-board-office-from-close-perspective_1153-3801.jpg",
        alt: "White board in the office from close perspective",
        label: "02 / Kitchen Craft & Wood-Fired Preparation",
      },
      {
        src: "https://img.b2bpic.net/free-photo/interior-designer-working-out-office_23-2150379234.jpg",
        alt: "Interior designer working out of the office",
        label: "03 / Mixology & Beverage Program Highlight",
      },
      {
        src: "https://img.b2bpic.net/free-photo/still-life-graphic-design-studio_23-2151320714.jpg",
        alt: "Still life of graphic design studio",
        label: "04 / Venue Atmosphere & Private Event Suite",
      },
    ],
  },
  {
    title: "ShineLine Detail Co.",
    category: "Detailing / Quotes",
    tagline: "Exotic Paint Correction & Ceramic Studio",
    description: "Bespoke digital quotes engine and high-resolution craftsmanship gallery for luxury automotive detailers.",
    rationale: "A self-initiated concept exploring how a detailing studio could turn service tiers into a clear quote request.",
    intendedAction: "Custom Quote Request & Vehicle Scheduling",
    imageSrc: "https://img.b2bpic.net/free-photo/cropped-shot-female-hands-drawing-digital-graphic-tablet-with-pen-sitting-with-cup-coffee-o_1258-137867.jpg",
    imageAlt: "Cropped shot of female hands drawing on digital graphic tablet with pen sitting with cup of coffee o",
    badge: "Concept Build",
    clientType: "Luxury Automotive Workshop",
    impactMetric: "+68% Higher Average Ticket Value",
    phoneSrc: "https://img.b2bpic.net/free-photo/close-up-car-care-process_23-2149193578.jpg",
    desktopSrc: "https://img.b2bpic.net/free-photo/man-car-service-doing-car-ceramic-procedure_1303-29063.jpg",
    images: [
      {
        src: "https://img.b2bpic.net/free-photo/cropped-shot-female-hands-drawing-digital-graphic-tablet-with-pen-sitting-with-cup-coffee-o_1258-137867.jpg",
        alt: "Cropped shot of female hands drawing on digital graphic tablet with pen sitting with cup of coffee o",
        label: "01 / Mobile Quote Flow & Paint Correction",
      },
      {
        src: "https://img.b2bpic.net/free-photo/aesthetic-abstract-chromatography-background-blue-tone_53876-129346.jpg",
        alt: "Aesthetic abstract chromatography background in blue tone",
        label: "02 / Desktop Ceramic Coating & Workshop View",
      },
      {
        src: "https://img.b2bpic.net/free-photo/studio-with-props-photography_23-2148885663.jpg",
        alt: "Studio with props for photography",
        label: "03 / Studio Craftsmanship & Inspection Lighting",
      },
      {
        src: "https://img.b2bpic.net/free-photo/concentrated-male-worker-stylish-office_23-2147689383.jpg",
        alt: "Concentrated male worker in stylish office",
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
  const [deviceView, setDeviceView] = useState<"phone" | "desktop">("phone");
  const openerRef = useRef<HTMLElement | null>(null);
  const scrollYRef = useRef<number>(0);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lenis = useLenis();

  const handleSelectCase = (item: CaseStudy, e?: React.SyntheticEvent) => {
    if (e?.target) {
      openerRef.current = e.target as HTMLElement;
    } else {
      openerRef.current = document.activeElement as HTMLElement;
    }
    setSelectedCase(item);
    setActiveImageIdx(0);
    setDeviceView("phone");
  };

  const handleClose = () => {
    setSelectedCase(null);
    if (openerRef.current) {
      openerRef.current.focus();
    }
  };

  const handleNavigateToContact = () => {
    handleClose();
    setTimeout(() => {
      const contactEl = document.getElementById("contact");
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: "smooth" });
      } else {
        window.location.hash = "contact";
      }
    }, 60);
  };

  /* Scroll lock for open dialog & Lenis integration */
  useEffect(() => {
    if (selectedCase) {
      const currentScroll = window.scrollY || window.pageYOffset || 0;
      scrollYRef.current = currentScroll;
      lenis?.stop();
      document.body.style.position = "fixed";
      document.body.style.top = `-${currentScroll}px`;
      document.body.style.width = "100%";
      document.body.style.overflow = "hidden";

      setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 50);
    } else {
      if (document.body.style.position === "fixed") {
        const savedScroll = scrollYRef.current;
        document.body.style.position = "";
        document.body.style.top = "";
        document.body.style.width = "";
        document.body.style.overflow = "";
        window.scrollTo(0, savedScroll);
        if (lenis) {
          lenis.scrollTo(savedScroll, { immediate: true });
          lenis.start();
        }
      }
    }

    return () => {
      if (document.body.style.position === "fixed") {
        const savedScroll = scrollYRef.current;
        document.body.style.position = "";
        document.body.style.top = "";
        document.body.style.width = "";
        document.body.style.overflow = "";
        window.scrollTo(0, savedScroll);
        if (lenis) {
          lenis.scrollTo(savedScroll, { immediate: true });
          lenis.start();
        }
      }
    };
  }, [selectedCase, lenis]);

  /* Keyboard accessibility & focus trapping: Escape key closes modal */
  useEffect(() => {
    const handleOpenShineLine = () => {
      const shineLine = items.find((item) => item.title.includes("ShineLine")) ?? items[3];
      if (shineLine) {
        handleSelectCase(shineLine);
      }
    };
    window.addEventListener("kyzyne:open-shineline", handleOpenShineLine);
    return () => window.removeEventListener("kyzyne:open-shineline", handleOpenShineLine);
  }, [items]);

  useEffect(() => {
    if (!selectedCase) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
        return;
      }

      if (e.key === "Tab" && modalRef.current) {
        const focusables = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;

        const firstElement = focusables[0];
        const lastElement = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedCase]);

  const currentCaseImages = selectedCase?.images ?? [
    {
      src: selectedCase?.imageSrc ?? "",
      alt: selectedCase?.imageAlt ?? selectedCase?.title ?? "",
      label: "01 / Primary View",
    },
  ];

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
            3D Interactive Photo Ring · <span className="hidden sm:inline">Click any project to explore</span><span className="sm:hidden">Tap any project to explore</span>
          </BlurReveal>
        </div>

        {/* Tap-to-Open ShineLine Preview */}
        {(() => {
          const shineLine = items.find((item) => item.title.includes("ShineLine")) ?? items[3];
          if (!shineLine) return null;
          return (
            <BlurReveal delay={0.1}>
              <div
                onClick={(e) => handleSelectCase(shineLine, e)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSelectCase(shineLine, e);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label="Open ShineLine Detail Co. interactive preview"
                className="group relative cursor-pointer border border-border bg-[color-mix(in_srgb,var(--background)_90%,transparent)] p-5 sm:p-6 transition-all duration-300 hover:border-foreground/50 hover:bg-foreground/[0.03] active:scale-[0.995] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <div className="mx-auto max-w-[720px] flex flex-col sm:flex-row items-center gap-6">
                  {/* Mobile Screenshot Frame */}
                  <div className="relative shrink-0 w-full sm:w-[240px] aspect-[9/16] rounded-2xl border-2 border-border bg-background shadow-lg overflow-hidden flex flex-col group-hover:border-foreground/50 transition-colors">
                    <div className="h-4 w-full bg-background border-b border-border flex justify-center items-center shrink-0">
                      <div className="w-8 h-1 rounded-full bg-muted-foreground/30"></div>
                    </div>
                    <img
                      src={shineLine.phoneSrc ?? shineLine.images?.[0]?.src ?? shineLine.imageSrc}
                      alt={shineLine.images?.[0]?.alt ?? shineLine.imageAlt ?? "ShineLine Detail Co. Mobile Quote Flow"}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Info & Call to Action */}
                  <div className="flex flex-col justify-between flex-1 gap-3 text-center sm:text-left w-full">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-widest bg-foreground/10 text-foreground px-2.5 py-0.5 rounded border border-foreground/20">
                          Interactive concept · Mobile detailing
                        </span>
                      </div>
                      <h3 className="font-heading text-[length:var(--text-h3)] font-light text-[#FFFFFF]">
                        {shineLine.title}
                      </h3>
                      
                      {/* Before / After comparison */}
                      <div className="grid grid-cols-1 gap-2 pt-1 font-sans text-xs text-left">
                        <div className="p-2.5 rounded bg-background/60 border border-border/60 text-muted-foreground leading-relaxed">
                          <span className="font-mono text-[10px] uppercase text-red-400 font-medium block mb-0.5">Before</span>
                          “How much for a detail?”
                        </div>
                        <div className="p-2.5 rounded bg-foreground/[0.06] border border-foreground/20 text-foreground leading-relaxed">
                          <span className="font-mono text-[10px] uppercase text-[#64CFFF] font-medium block mb-0.5">After</span>
                          Service, vehicle, and ZIP code in the first message.
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-border/50 flex items-center justify-center sm:justify-start">
                      <span className="btn-secondary inline-flex items-center gap-2 px-5 py-2 text-xs font-mono uppercase tracking-wider text-foreground group-hover:bg-foreground group-hover:text-background transition-colors">
                        <span>Try a sample quote</span>
                        <svg className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </span>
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
            onSelect={(item) => handleSelectCase(item)}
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
            className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 bg-background/90 backdrop-blur-md overflow-hidden"
            onClick={handleClose}
          >
            <motion.div
              ref={modalRef}
              tabIndex={-1}
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              data-lenis-prevent-touch
              data-lenis-prevent-wheel
              className="relative kit-glass w-full max-w-5xl h-[90vh] max-h-[90dvh] overflow-y-auto overscroll-contain p-4 sm:p-6 lg:p-10 text-foreground shadow-2xl border border-border focus:outline-none"
              style={{ overscrollBehavior: "contain" }}
            >
              {/* Obvious Close Button */}
              <button
                ref={closeButtonRef}
                type="button"
                onClick={handleClose}
                aria-label="Close preview"
                className="absolute top-4 right-4 sm:top-6 sm:right-6 flex items-center gap-2 border border-border bg-background px-3 py-1.5 font-mono text-[length:var(--text-label)] uppercase tracking-widest text-foreground hover:bg-foreground hover:text-background transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground z-10"
              >
                <span>✕</span>
                <span>Close</span>
              </button>

              <div className="flex flex-wrap items-center gap-3 font-mono text-[length:var(--text-label)] uppercase tracking-widest text-muted-foreground pr-24">
                <span className="text-foreground">{selectedCase.category}</span>
                <span>·</span>
                <span>{selectedCase.clientType}</span>
                <span>·</span>
                <span className="border border-border bg-background px-2.5 py-0.5 text-[length:var(--text-label)] text-foreground">
                  {selectedCase.badge ?? "Concept Build"}
                </span>
              </div>

              <h3 className="mt-4 font-heading text-[length:var(--text-h3)] font-light text-foreground">{selectedCase.title}</h3>
              <p className="mt-2 text-[length:var(--text-body-lg)] text-muted-foreground font-sans">
                {selectedCase.title.includes("ShineLine") ? "Request a detailing quote right from your phone." : selectedCase.tagline}
              </p>

              {/* Viewport Control Carousel: Phone / Desktop Switches */}
              <div className="mt-6 border border-border bg-background p-3 sm:p-4 lg:p-6 rounded-lg">
                <div className="flex flex-wrap items-center justify-between pb-3 border-b border-border gap-3">
                  <div className="flex items-center gap-2 font-mono text-[length:var(--text-label)] text-muted-foreground">
                    <span className="size-2 rounded-full bg-border" />
                    <span className="size-2 rounded-full bg-border" />
                    <span className="size-2 rounded-full bg-border" />
                  </div>

                  {/* Labeled Phone vs Desktop Controls */}
                  <div className="flex items-center gap-1.5 border border-border bg-background p-1 rounded" role="tablist" aria-label="Viewport Controls">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={deviceView === "phone"}
                      onClick={() => setDeviceView("phone")}
                      className={`px-3 py-1 font-mono text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                        deviceView === "phone"
                          ? "bg-foreground text-background font-semibold shadow-sm"
                          : "text-muted-foreground hover:text-foreground hover:bg-foreground/5"
                      }`}
                    >
                      Phone
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={deviceView === "desktop"}
                      onClick={() => setDeviceView("desktop")}
                      className={`px-3 py-1 font-mono text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                        deviceView === "desktop"
                          ? "bg-foreground text-background font-semibold shadow-sm"
                          : "text-muted-foreground hover:text-foreground hover:bg-foreground/5"
                      }`}
                    >
                      Desktop
                    </button>
                  </div>
                </div>

                {/* Switcher Frame Preview */}
                <div className="mt-4 flex flex-col items-center justify-center min-h-[300px] bg-[#16191F] border border-[#262A30] p-2 sm:p-4 rounded-lg">
                  <AnimatePresence mode="wait">
                    {selectedCase.title.includes("ShineLine") ? (
                      deviceView === "phone" ? (
                        <motion.div
                          key="shineline-phone-frame"
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.98 }}
                          transition={{ duration: 0.2 }}
                          className="relative w-full max-w-[375px] mx-auto rounded-[32px] border border-[#383F4A] bg-[#0A0B0E] p-1 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_2px_1px_rgba(255,255,255,0.05)] overflow-hidden flex flex-col"
                        >
                          <div className="h-5 w-full bg-[#0A0B0E] border-b border-[#262A30]/80 flex justify-center items-center shrink-0 pointer-events-none">
                            <div className="w-14 h-1.5 rounded-full bg-[#262A30]" />
                          </div>
                          <div
                            data-lenis-prevent
                            data-lenis-prevent-touch
                            data-lenis-prevent-wheel
                            className="w-full box-border h-[480px] max-h-[55vh] sm:max-h-[580px] overflow-y-auto overscroll-contain touch-pan-y"
                            style={{ overscrollBehavior: "contain" }}
                          >
                            <ShineLineConceptMiniSite deviceView="phone" onNavigateToContact={handleNavigateToContact} />
                          </div>
                          <div className="h-4 w-full bg-[#0A0B0E] border-t border-[#262A30]/80 flex justify-center items-center shrink-0 pointer-events-none">
                            <div className="w-20 h-1 rounded-full bg-[#262A30]" />
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="shineline-desktop-frame"
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.98 }}
                          transition={{ duration: 0.2 }}
                          className="relative w-full rounded-lg border-2 border-[#1E293B] bg-[#090B0D] shadow-2xl overflow-hidden flex flex-col"
                        >
                          <div className="h-7 w-full bg-[#0F172A] border-b border-[#1E293B] px-3 flex items-center justify-between shrink-0">
                            <div className="flex items-center gap-1.5">
                              <div className="size-2.5 rounded-full bg-red-500/80" />
                              <div className="size-2.5 rounded-full bg-yellow-500/80" />
                              <div className="size-2.5 rounded-full bg-green-500/80" />
                            </div>
                            <div className="font-mono text-[10px] text-slate-400 bg-[#090B0D] px-3 py-0.5 rounded border border-[#1E293B]">
                              https://shineline.kyzyne.preview
                            </div>
                            <div className="w-10" />
                          </div>
                          <div className="p-2 sm:p-4 max-h-[700px] overflow-y-auto overscroll-contain">
                            <ShineLineConceptMiniSite deviceView="desktop" onNavigateToContact={handleNavigateToContact} />
                          </div>
                        </motion.div>
                      )
                    ) : deviceView === "phone" ? (
                      <motion.div
                        key="phone-frame"
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.25 }}
                        className="relative w-full max-w-[280px] aspect-[9/17] rounded-3xl border-4 border-border bg-background shadow-2xl overflow-hidden flex flex-col"
                      >
                        <div className="h-5 w-full bg-background border-b border-border flex justify-center items-center shrink-0">
                          <div className="w-12 h-1.5 rounded-full bg-muted-foreground/30" />
                        </div>
                        <img
                          src={selectedCase.phoneSrc ?? currentCaseImages[0]?.src ?? selectedCase.imageSrc}
                          alt={currentCaseImages[0]?.alt ?? selectedCase.imageAlt ?? `${selectedCase.title} Phone View`}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute bottom-2 left-0 right-0 flex justify-center pointer-events-none">
                          <div className="w-20 h-1 rounded-full bg-white/40" />
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="desktop-frame"
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.25 }}
                        className="relative w-full aspect-[16/10] rounded-lg border-2 border-border bg-background shadow-2xl overflow-hidden flex flex-col"
                      >
                        <div className="h-6 w-full bg-border/40 border-b border-border px-3 flex items-center gap-1.5 shrink-0">
                          <div className="size-2 rounded-full bg-red-400/70" />
                          <div className="size-2 rounded-full bg-yellow-400/70" />
                          <div className="size-2 rounded-full bg-green-400/70" />
                        </div>
                        <img
                          src={selectedCase.desktopSrc ?? currentCaseImages[1]?.src ?? selectedCase.imageSrc}
                          alt={currentCaseImages[1]?.alt ?? `${selectedCase.title} Desktop View`}
                          className="w-full h-full object-cover"
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Thumbnail Strip */}
                <div className="mt-5 pt-4 border-t border-border">
                  <div className="flex items-center justify-between mb-3 font-mono text-[length:var(--text-label)] uppercase tracking-wider text-muted-foreground">
                    <span>Concept Imagery Placeholders ({currentCaseImages.length} Views)</span>
                    <span>Click thumbnail to inspect</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {currentCaseImages.map((img, idx) => (
                      <button
                        key={img.src + idx}
                        onClick={() => {
                          setActiveImageIdx(idx);
                          setDeviceView(idx % 2 === 0 ? "phone" : "desktop");
                        }}
                        className={`group relative flex flex-col overflow-hidden border text-left transition-all duration-200 cursor-pointer ${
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
                  <p className="mt-2 text-[length:var(--text-body)] text-foreground leading-relaxed font-sans">{selectedCase.rationale}</p>
                </div>
                <div>
                  <h4 className="font-mono text-[length:var(--text-label)] uppercase tracking-widest text-muted-foreground">Intended Action</h4>
                  <p className="mt-2 text-[length:var(--text-body)] text-foreground leading-relaxed font-sans">{selectedCase.intendedAction}</p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-border">
                <p className="font-mono text-[length:var(--text-label)] uppercase tracking-wider text-muted-foreground">
                  Concept Build · Designed by Jakai Flagg
                </p>
                <button
                  type="button"
                  onClick={handleNavigateToContact}
                  className="btn-primary btn-accent-sweep active:scale-[0.98] transition-transform duration-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-foreground cursor-pointer"
                >
                  <span className="btn-label">
                    {selectedCase.title.includes("ShineLine")
                      ? "Work directly with Jakai. Get the scope and price in writing before you pay a deposit."
                      : "Build Similar Platform For Your Business"}
                  </span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

