import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";
import { useLenis } from "lenis/react";
import BlurReveal from "@/components/kit/BlurReveal";
import { type CaseStudyTile } from "@/components/showcase/PerspectiveTiles";
import SpatialCardSlider from "@/components/showcase/SpatialCardSlider";
import WeightShiftHeading from "@/components/showcase/WeightShiftHeading";
import DotArrowFillButton from "@/components/showcase/DotArrowFillButton";
import ShineLineConceptMiniSite from "./ShineLineConceptMiniSite";
import { trackDemoOpen, type DemoSource } from "@/utils/analytics";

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
    tagline: "Editorial Barber Lounge & Appointment Flow",
    description: "Refined booking experience built to present grooming services clearly and guide clients straight into an appointment.",
    rationale: "Reduces back-and-forth scheduling by grouping services, barber craft, and appointment timing in one focused flow.",
    intendedAction: "Appointment Selection & Lounge Inquiry",
    problem: "Walk-in and social-media prospects often drop off when pricing, services, and how to reserve a chair are scattered across DMs.",
    solution: "A high-contrast, mobile-first service showcase that presents cuts, grooming tiers, and lounge standards with one clear booking path.",
    customerJourney: "Discover lounge → review services and craft → pick a preferred appointment option → submit inquiry or booking request.",
    keyFeature: "Structured service cards paired with mobile-friendly appointment routing.",
    practicalValue: "Helps prospective clients understand value before arriving and cuts repetitive scheduling messages.",
    imageSrc: "https://img.b2bpic.net/free-photo/young-bearded-man-getting-haircut-by-hairdresser-while-sitting-chair-barbershop-barber-soul_627829-6357.jpg",
    imageAlt: "Young bearded man getting haircut by hairdresser while sitting in chair at barbershop Barber soul",
    badge: "Concept Build",
    clientType: "Boutique Grooming Studio",
    phoneSrc: "https://img.b2bpic.net/free-photo/hairdresser-cutting-man-s-hair-barber-shop_23-2149186470.jpg",
    desktopSrc: "https://img.b2bpic.net/free-photo/male-barber-sitting-his-shop_23-2149186519.jpg",
    images: [
      {
        src: "https://img.b2bpic.net/free-photo/barber-equipment-working-surface-by-mirror-barbershop_627829-8282.jpg",
        alt: "Barber equipment on the working surface by the mirror in the barbershop",
        label: "Booking Hero & Lounge Overview",
      },
      {
        src: "https://img.b2bpic.net/free-photo/high-angle-barber-shaving-client-s-beard_23-2148242861.jpg",
        alt: "High angle barber shaving clients beard",
        label: "Service Craft & Grooming Detail",
      },
      {
        src: "https://img.b2bpic.net/free-photo/top-view-male-self-care-setting-still-life_23-2150326591.jpg",
        alt: "Top view male self-care setting still life",
        label: "Appointment Experience",
      },
      {
        src: "https://img.b2bpic.net/free-photo/young-bearded-man-getting-haircut-by-hairdresser-while-sitting-chair-barbershop-barber-soul_627829-6322.jpg",
        alt: "Row of illuminated mirrors and grooming stations inside an upscale men's barber lounge",
        label: "Lounge Atmosphere & Membership View",
      },
    ],
  },
  {
    title: "FORGE Athletic",
    category: "Fitness / Memberships",
    tagline: "Modern Strength Training Club",
    description: "Focused membership showcase and intro-assessment path designed for a serious local strength facility.",
    rationale: "Communicates equipment quality, coaching focus, and how to start—turning curious locals into scheduled gym tours.",
    intendedAction: "Assessment Booking & Membership Inquiry",
    problem: "Prospective members hesitate to join when websites feel generic or hide what the training floor and coaching actually look like.",
    solution: "Authentic facility visuals paired with straightforward program summaries and a friction-free intro-assessment request.",
    customerJourney: "Explore training space → compare programs → book an intro assessment → receive direct follow-up.",
    keyFeature: "Program clarity blocks with a single, low-friction assessment inquiry path.",
    practicalValue: "Attracts better-fit inquiries by setting clear expectations about the facility and coaching style up front.",
    imageSrc: "https://img.b2bpic.net/free-photo/female-bodybuilder-sitting-giant-tire_651396-1609.jpg",
    imageAlt: "Female bodybuilder sitting on giant tire",
    badge: "Concept Build",
    clientType: "Strength & Performance Gym",
    phoneSrc: "https://img.b2bpic.net/free-photo/bodybuilder-with-broken-leg-bandage-doing-biceps-workout-with-barbell_613910-7802.jpg",
    desktopSrc: "https://img.b2bpic.net/free-photo/bearded-man-before-training_23-2147688196.jpg",
    images: [
      {
        src: "https://img.b2bpic.net/free-photo/serious-sportsman-carrying-plates-barbell-gym_7502-10708.jpg",
        alt: "Serious sportsman carrying plates for barbell in gym",
        label: "Membership Showcase & Assessment Hero",
      },
      {
        src: "https://img.b2bpic.net/free-photo/rows-metal-dumbbells-rack-gym-sport-club-weight-training-equipment_1439-11.jpg",
        alt: "Rows of metal dumbbells on rack in the gym / sport club. Weight Training Equipment.",
        label: "Strength Equipment & Rig Detail",
      },
      {
        src: "https://img.b2bpic.net/free-photo/young-man-workouts-fitness-gym_1150-14232.jpg",
        alt: "Young man workouts at fitness gym",
        label: "Coaching & Program View",
      },
      {
        src: "https://img.b2bpic.net/free-photo/young-male-working-out-park-with-wights-daytime_181624-41277.jpg",
        alt: "Young male working out in the park with wights at daytime",
        label: "Training Grounds & Facility Layout",
      },
    ],
  },
  {
    title: "EMBER",
    category: "Dining / Reservations",
    tagline: "Wood-Fired Dining & Private Events",
    description: "Warm, atmospheric restaurant concept pairing credible dining photography with clear table and private-event inquiry paths.",
    rationale: "Shows the room, menu craft, and beverage program clearly so guests can decide quickly and inquire about group dining.",
    intendedAction: "Table Reservation & Private Event Inquiry",
    problem: "Diners checking on mobile leave quickly when menus are hard to read or private-event inquiries require digging for an email.",
    solution: "A clean editorial presentation of the dining room, plated food, and bar paired with prominent reservation and event inquiry actions.",
    customerJourney: "Browse atmosphere and dishes → check dining & private-event details → tap to reserve or send an event inquiry.",
    keyFeature: "Dedicated split between everyday table reservations and private-event inquiries.",
    practicalValue: "Simplifies group inquiries by capturing event details early and keeps mobile guests moving toward a table.",
    imageSrc: "https://img.b2bpic.net/free-photo/set-round-table-light-part-restaurant_8353-9919.jpg",
    imageAlt: "The set of the round table in the light part of the restaurant",
    badge: "Concept Build",
    clientType: "Contemporary Restaurant",
    phoneSrc: "https://img.b2bpic.net/free-photo/hairdresser-cutting-man-s-hair-barber-shop_23-2149186470.jpg",
    desktopSrc: "https://img.b2bpic.net/free-photo/tables-chairs-arranged-empty-coffee-shop_107420-96463.jpg",
    images: [
      {
        src: "https://img.b2bpic.net/free-photo/blurred-illuminated-stools_1203-792.jpg",
        alt: "Blurred illuminated stools",
        label: "Dining Showcase & Reservation Hero",
      },
      {
        src: "https://img.b2bpic.net/free-photo/female-chef-kitchen-preparing-plate-steak_23-2149720769.jpg",
        alt: "Female chef in the kitchen preparing plate of steak",
        label: "Wood-Fired Kitchen Craft",
      },
      {
        src: "https://img.b2bpic.net/free-photo/refreshing-cocktail-glass-copy-space_23-2148340112.jpg",
        alt: "Refreshing cocktail in glass copy space",
        label: "Beverage & Bar Program",
      },
      {
        src: "https://img.b2bpic.net/free-photo/classic-luxury-restaurant-with-tables-chairs_140725-9388.jpg",
        alt: "Classic luxury restaurant with tables and chairs",
        label: "Private Dining & Event Space",
      },
    ],
  },
  {
    title: "ShineLine Detail Co.",
    category: "Detailing / Quotes",
    tagline: "Exotic Paint Correction & Ceramic Studio",
    description: "Interactive mobile quote concept built to show how a detailing business can collect cleaner quote requests up front.",
    rationale: "A self-initiated concept exploring how a detailing studio turns service tiers into a structured, ready-to-reply quote request.",
    intendedAction: "Interactive Sample Quote Flow (Demo Only)",
    problem: "Messages like “How much for a detail?” force owners to chase vehicle details, condition, and ZIP code before giving a ballpark.",
    solution: "A guided service-tier selector and sample quote builder that structures service, vehicle, and ZIP code in the first message.",
    customerJourney: "Compare detailing tiers → select service(s) → enter sample vehicle & ZIP → preview the structured quote request.",
    keyFeature: "Live interactive sample quote builder (runs locally as a demo—nothing is sent).",
    practicalValue: "Shows prospects how structured forms save reply time and turn casual clicks into actionable local leads.",
    imageSrc: "https://img.b2bpic.net/free-photo/closeup-shot-engine-start-buttons-inside-modern-sport-car_181624-33132.jpg",
    imageAlt: "Closeup shot of the engine start buttons inside a modern sport car",
    badge: "Interactive Concept",
    clientType: "Automotive Detailing Studio",
    phoneSrc: "https://img.b2bpic.net/free-photo/headlight-lamp-car_1339-3081.jpg",
    desktopSrc: "https://img.b2bpic.net/free-photo/stylish-rear-light-new-dark-auto_23-2147963018.jpg",
    images: [
      {
        src: "https://img.b2bpic.net/free-photo/rear-light-silver-automobile_23-2147962997.jpg",
        alt: "Rear light on silver automobile",
        label: "Mobile Quote Flow & Paint Correction",
      },
      {
        src: "https://img.b2bpic.net/free-photo/auto-service-salon-doign-car-wrapping_23-2149593877.jpg",
        alt: "Auto service salon doign car wrapping",
        label: "Ceramic Coating & Studio Process",
      },
      {
        src: "https://img.b2bpic.net/free-photo/headlight-lamp-car_1339-3081.jpg",
        alt: "Close-up of a polished car headlight showing clean detailing finish",
        label: "Inspection Lighting & Tooling",
      },
      {
        src: "https://img.b2bpic.net/free-photo/stylish-rear-light-new-dark-auto_23-2147963018.jpg",
        alt: "Dark automobile rear taillight and glossy bodywork after detailing",
        label: "Finished Vehicle & Delivery View",
      },
    ],
  },
];

export default function GalleryWordPanels({
  label = "CONCEPT SHOWCASE",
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
  const isShineLineOpenRef = useRef(false);
  const lenis = useLenis();

  const handleSelectCase = (
    item: CaseStudy,
    e?: React.SyntheticEvent,
    source: DemoSource = "showcase_slider"
  ) => {
    if (e?.target) {
      openerRef.current = e.target as HTMLElement;
    } else {
      openerRef.current = document.activeElement as HTMLElement;
    }
    if (item.title.includes("ShineLine") && !isShineLineOpenRef.current) {
      isShineLineOpenRef.current = true;
      trackDemoOpen(source);
    }
    setSelectedCase(item);
    setActiveImageIdx(0);
    setDeviceView("phone");
  };

  const handleClose = (restoreFocus = true) => {
    isShineLineOpenRef.current = false;
    setSelectedCase(null);
    if (restoreFocus && openerRef.current?.isConnected) {
      openerRef.current.focus({ preventScroll: true });
    }
    openerRef.current = null;
  };

  const handleNavigateToContact = () => {
    handleClose(false);
    window.setTimeout(() => {
      const contactEl = document.getElementById("contact");
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: "smooth" });
      } else {
        window.location.hash = "contact";
      }
    }, 80);
  };

  /* Scroll lock for open dialog & Lenis integration */
  useEffect(() => {
    let focusTimer: number | undefined;

    if (selectedCase) {
      const currentScroll = window.scrollY || window.pageYOffset || 0;
      scrollYRef.current = currentScroll;
      lenis?.stop();
      document.body.style.position = "fixed";
      document.body.style.top = `-${currentScroll}px`;
      document.body.style.width = "100%";
      document.body.style.overflow = "hidden";

      focusTimer = window.setTimeout(() => {
        closeButtonRef.current?.focus({ preventScroll: true });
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
      if (focusTimer !== undefined) window.clearTimeout(focusTimer);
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

  /* Event listener so hero / other CTAs can open ShineLine demo directly */
  useEffect(() => {
    const handleOpenShineLine = () => {
      const shineLine = items.find((item) => item.title.includes("ShineLine")) ?? items[3];
      if (shineLine) {
        handleSelectCase(shineLine, undefined, "hero_cta");
      }
    };
    window.addEventListener("kyzyne:open-shineline", handleOpenShineLine);
    return () => window.removeEventListener("kyzyne:open-shineline", handleOpenShineLine);
  }, [items]);

  /* Keyboard accessibility & focus trapping: Escape key closes modal */
  useEffect(() => {
    if (!selectedCase) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
        return;
      }

      if (e.key === "Tab" && modalRef.current) {
        const focusables = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.getClientRects().length > 0);
        if (focusables.length === 0) return;

        const firstElement = focusables[0];
        const lastElement = focusables[focusables.length - 1];
        const activeEl = document.activeElement as HTMLElement | null;

        if (!activeEl || !modalRef.current.contains(activeEl)) {
          e.preventDefault();
          (e.shiftKey ? lastElement : firstElement).focus();
          return;
        }

        if (e.shiftKey) {
          if (activeEl === firstElement || activeEl === modalRef.current) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (activeEl === lastElement) {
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
      label: "Primary View",
    },
  ];

  return (
    <section data-drift="hero" aria-label={ariaLabel ?? "Concept builds"} className={`relative py-[var(--section-space)] text-foreground ${className ?? ""}`}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)] border border-border bg-[color-mix(in_srgb,var(--background)_92%,transparent)] p-6 lg:p-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between border-b border-border pb-6">
          <div>
            {label && (
              <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-2">
                {label}
              </BlurReveal>
            )}
            <WeightShiftHeading
              lines={[title ?? "Concept Builds"]}
              as="h2"
              min={300}
              max={620}
              reach={2.6}
              className="max-w-3xl font-heading text-[length:var(--text-h2)] font-light text-foreground whitespace-normal sm:whitespace-nowrap"
            />
          </div>
          <BlurReveal delay={0.15} className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">
            Self-Initiated Concepts · <span className="hidden sm:inline">Select any build to explore</span><span className="sm:hidden">Tap any build to explore</span>
          </BlurReveal>
        </div>

        {/* Tap-to-Open ShineLine Preview */}
        {(() => {
          const shineLine = items.find((item) => item.title.includes("ShineLine")) ?? items[3];
          if (!shineLine) return null;
          return (
            <BlurReveal delay={0.1}>
              <div
                onClick={(e) => handleSelectCase(shineLine, e, "featured_card")}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSelectCase(shineLine, e, "featured_card");
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label="Open ShineLine Detail Co. interactive concept demo"
                className="group relative cursor-pointer border border-border bg-[color-mix(in_srgb,var(--background)_90%,transparent)] p-5 sm:p-6 transition-all duration-300 hover:border-foreground/50 hover:bg-foreground/[0.03] active:scale-[0.995] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <div className="mx-auto max-w-[760px] flex flex-col sm:flex-row items-center gap-6">
                  {/* Mobile Preview Frame */}
                  <div className="relative shrink-0 w-full sm:w-[240px] aspect-[9/16] rounded-2xl border-2 border-border bg-background shadow-lg overflow-hidden flex flex-col group-hover:border-foreground/50 transition-colors">
                    <div className="h-4 w-full bg-background border-b border-border flex justify-center items-center shrink-0">
                      <div className="w-8 h-1 rounded-full bg-muted-foreground/30"></div>
                    </div>
                    <img
                      src={shineLine.phoneSrc ?? shineLine.images?.[0]?.src ?? shineLine.imageSrc}
                      alt={shineLine.images?.[0]?.alt ?? shineLine.imageAlt ?? "ShineLine Detail Co. mobile detailing preview"}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Info & Call to Action */}
                  <div className="flex flex-col justify-between flex-1 gap-4 text-center sm:text-left w-full">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                        <span className="font-mono text-[11px] uppercase tracking-wider bg-foreground/10 text-foreground px-2.5 py-0.5 rounded border border-foreground/20">
                          Interactive concept · Mobile detailing
                        </span>
                      </div>
                      <h3 className="font-heading text-[length:var(--text-h3)] font-light text-foreground">
                        {shineLine.title}
                      </h3>
                      <p className="font-sans text-[length:var(--text-small)] leading-[1.6] text-muted-foreground">
                        Walk through a sample quote experience built for mobile visitors—ideal to explore solo or during a call. Uses demo data only; nothing is sent.
                      </p>

                      {/* Before / After comparison */}
                      <div className="grid grid-cols-1 gap-2 pt-1 font-sans text-xs text-left">
                        <div className="p-2.5 rounded bg-background/60 border border-border/60 text-muted-foreground leading-relaxed">
                          <span className="font-mono text-[10px] uppercase text-red-400 font-medium block mb-0.5">Before</span>
                          “How much for a detail?”
                        </div>
                        <div className="p-2.5 rounded bg-foreground/[0.06] border border-foreground/20 text-foreground leading-relaxed">
                          <span className="font-mono text-[10px] uppercase text-accent font-medium block mb-0.5">After</span>
                          Service, vehicle, and ZIP code in the first message.
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-border/50 flex flex-wrap items-center justify-center sm:justify-start gap-3">
                      <span className="btn-secondary inline-flex items-center gap-2 px-5 py-2 text-xs font-mono uppercase tracking-wider text-foreground group-hover:bg-foreground group-hover:text-background transition-colors">
                        <span>Explore Demo</span>
                        <svg aria-hidden="true" className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                        Sample data only
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </BlurReveal>
          );
        })()}

        {/* Curved Project Strip */}
        <div className="py-2">
          <SpatialCardSlider
            items={items}
            onSelect={(item) => handleSelectCase(item)}
            ariaLabel="Interactive Concept Builds Curved Strip"
          />
        </div>
      </div>

      {/* Concept Build Walkthrough Modal (portaled above fixed navbar stacking context) */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selectedCase && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 bg-background/90 backdrop-blur-md overflow-hidden"
                onClick={() => handleClose()}
              >
                <motion.div
                  ref={modalRef}
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="concept-modal-title"
                  tabIndex={-1}
                  initial={{ scale: 0.95, opacity: 0, y: 20 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.95, opacity: 0, y: 20 }}
                  onClick={(e) => e.stopPropagation()}
                  data-lenis-prevent
                  data-lenis-prevent-touch
                  data-lenis-prevent-wheel
                  className="relative kit-glass w-full max-w-5xl h-[92vh] max-h-[92dvh] overflow-y-auto overscroll-contain text-foreground shadow-2xl border border-border focus:outline-none"
                  style={{ overscrollBehavior: "contain" }}
                >
                  {/* Sticky Header Bar with Always-Reachable Close Button */}
                  <div className="sticky top-0 z-20 flex items-start justify-between gap-3 border-b border-border bg-[color-mix(in_srgb,var(--background)_92%,transparent)] px-4 py-3.5 sm:px-6 lg:px-10 backdrop-blur-md">
                    <div className="flex flex-1 flex-wrap items-center gap-2 sm:gap-3 font-mono text-[length:var(--text-label)] uppercase tracking-widest text-muted-foreground min-w-0">
                      <span className="text-foreground">{selectedCase.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{selectedCase.clientType}</span>
                      <span className="border border-border bg-background px-2 py-0.5 text-[11px] text-foreground shrink-0">
                        {selectedCase.badge ?? "Concept Build"}
                      </span>
                    </div>

                    <button
                      ref={closeButtonRef}
                      type="button"
                      onClick={() => handleClose()}
                      aria-label="Close preview"
                      className="shrink-0 flex items-center gap-2 border border-border bg-background px-3 py-1.5 font-mono text-[length:var(--text-label)] uppercase tracking-widest text-foreground hover:bg-foreground hover:text-background transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
                    >
                      <span aria-hidden="true">✕</span>
                      <span>Close</span>
                    </button>
                  </div>

                  <div className="p-4 sm:p-6 lg:p-10 pt-5">
                    <h3 id="concept-modal-title" className="font-heading text-[length:var(--text-h3)] font-light text-foreground">{selectedCase.title}</h3>
                    <p className="mt-2 text-[length:var(--text-body-lg)] text-muted-foreground font-sans">
                      {selectedCase.title.includes("ShineLine")
                        ? "Interactive detailing quote walkthrough using sample data only."
                        : selectedCase.tagline}
                    </p>

                    {/* Viewport Control Carousel: Phone / Desktop Switches */}
                    <div className="mt-6 border border-border bg-background p-3 sm:p-4 lg:p-6 rounded-lg">
                      <div className="flex flex-wrap items-center justify-between pb-3 border-b border-border gap-3">
                        <div className="flex items-center gap-2 font-mono text-[length:var(--text-label)] text-muted-foreground">
                          <span className="size-2 rounded-full bg-border" />
                          <span className="size-2 rounded-full bg-border" />
                          <span className="size-2 rounded-full bg-border" />
                          <span className="ml-2 text-[11px] uppercase tracking-wider">Concept Walkthrough · Demo Data</span>
                        </div>

                        {/* Labeled Phone vs Desktop Controls */}
                        <div className="flex items-center gap-1.5 border border-border bg-background p-1 rounded" role="tablist" aria-label="Viewport Controls">
                          <button
                            type="button"
                            role="tab"
                            aria-selected={deviceView === "phone"}
                            onClick={() => setDeviceView("phone")}
                            className={`px-3 py-1 font-mono text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground ${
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
                            className={`px-3 py-1 font-mono text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground ${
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
                                  <ShineLineConceptMiniSite
                                    deviceView="phone"
                                    onNavigateToContact={handleNavigateToContact}
                                    heroImageSrc={currentCaseImages[activeImageIdx]?.src ?? selectedCase.imageSrc}
                                    heroImageAlt={currentCaseImages[activeImageIdx]?.alt ?? selectedCase.imageAlt ?? "Exotic sports car in automotive detailing studio"}
                                  />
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
                                    shineline.kyzyne.preview
                                  </div>
                                  <div className="w-10" />
                                </div>
                                <div
                                  data-lenis-prevent
                                  data-lenis-prevent-touch
                                  data-lenis-prevent-wheel
                                  className="p-2 sm:p-4 max-h-[65vh] sm:max-h-[700px] overflow-y-auto overscroll-contain touch-pan-y"
                                  style={{ overscrollBehavior: "contain" }}
                                >
                                  <ShineLineConceptMiniSite
                                    deviceView="desktop"
                                    onNavigateToContact={handleNavigateToContact}
                                    heroImageSrc={currentCaseImages[activeImageIdx]?.src ?? selectedCase.imageSrc}
                                    heroImageAlt={currentCaseImages[activeImageIdx]?.alt ?? selectedCase.imageAlt ?? "Exotic sports car in automotive detailing studio"}
                                  />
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
                                src={currentCaseImages[activeImageIdx]?.src ?? selectedCase.phoneSrc ?? selectedCase.imageSrc}
                                alt={currentCaseImages[activeImageIdx]?.alt ?? selectedCase.imageAlt ?? `${selectedCase.title} Phone View`}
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
                                src={currentCaseImages[activeImageIdx]?.src ?? selectedCase.desktopSrc ?? selectedCase.imageSrc}
                                alt={currentCaseImages[activeImageIdx]?.alt ?? `${selectedCase.title} Desktop View`}
                                className="w-full h-full object-cover"
                              />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Thumbnail Strip */}
                      <div className="mt-5 pt-4 border-t border-border">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3 font-mono text-[length:var(--text-label)] uppercase tracking-wider text-muted-foreground">
                          <span>Concept Views</span>
                          <span>Select a frame to inspect</span>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          {currentCaseImages.map((img, idx) => (
                            <button
                              key={img.src + img.label}
                              type="button"
                              aria-pressed={activeImageIdx === idx}
                              onClick={() => setActiveImageIdx(idx)}
                              className={`group relative flex flex-col overflow-hidden border text-left transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground ${
                                activeImageIdx === idx
                                  ? "border-foreground ring-1 ring-foreground bg-foreground/5"
                                  : "border-border opacity-75 hover:opacity-100 hover:border-foreground/50"
                              }`}
                            >
                              <div className="aspect-[16/10] w-full overflow-hidden relative">
                                <img
                                  src={img.src}
                                  alt={img.alt}
                                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                              </div>
                              <div className="p-2 font-mono text-[10px] uppercase truncate text-foreground border-t border-border bg-background">
                                {img.label}
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Structured Client Walkthrough */}
                    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pt-6 border-t border-border">
                      <div className="border border-border bg-card p-4">
                        <h4 className="font-mono text-[length:var(--text-label)] uppercase tracking-widest text-accent">Business Problem</h4>
                        <p className="mt-2 text-[length:var(--text-small)] text-foreground leading-relaxed font-sans">
                          {selectedCase.problem ?? selectedCase.rationale}
                        </p>
                      </div>
                      <div className="border border-border bg-card p-4">
                        <h4 className="font-mono text-[length:var(--text-label)] uppercase tracking-widest text-accent">Solution</h4>
                        <p className="mt-2 text-[length:var(--text-small)] text-foreground leading-relaxed font-sans">
                          {selectedCase.solution ?? selectedCase.description}
                        </p>
                      </div>
                      <div className="border border-border bg-card p-4">
                        <h4 className="font-mono text-[length:var(--text-label)] uppercase tracking-widest text-accent">Customer Journey</h4>
                        <p className="mt-2 text-[length:var(--text-small)] text-foreground leading-relaxed font-sans">
                          {selectedCase.customerJourney ?? selectedCase.intendedAction}
                        </p>
                      </div>
                      <div className="border border-border bg-card p-4">
                        <h4 className="font-mono text-[length:var(--text-label)] uppercase tracking-widest text-accent">Key Feature</h4>
                        <p className="mt-2 text-[length:var(--text-small)] text-foreground leading-relaxed font-sans">
                          {selectedCase.keyFeature ?? selectedCase.intendedAction}
                        </p>
                      </div>
                      <div className="border border-border bg-card p-4 md:col-span-2 lg:col-span-2">
                        <h4 className="font-mono text-[length:var(--text-label)] uppercase tracking-widest text-accent">Practical Value</h4>
                        <p className="mt-2 text-[length:var(--text-small)] text-foreground leading-relaxed font-sans">
                          {selectedCase.practicalValue ?? selectedCase.rationale}
                        </p>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-border">
                      <p className="font-mono text-[length:var(--text-label)] uppercase tracking-wider text-muted-foreground">
                        Self-Initiated Concept Build · Demo Data Only
                      </p>
                      <DotArrowFillButton
                        text="Request a Quote for a Similar Build"
                        onClick={handleNavigateToContact}
                        size="sm"
                      />
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
