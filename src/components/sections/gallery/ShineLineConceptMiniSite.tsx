import { useState, useRef } from "react";

type Service = {
  id: string;
  name: string;
  price: number;
  duration: string;
  benefit: string;
  description: string;
  popular?: boolean;
};

const SERVICES: Service[] = [
  {
    id: "interior-reset",
    name: "Interior Reset",
    price: 180,
    duration: "2–3 hrs",
    benefit: "Restores cabin to factory freshness with zero chemical residue.",
    description: "Deep steam sanitization, leather conditioning, ozone odor elimination, and carpet extraction.",
  },
  {
    id: "exterior-detail",
    name: "Exterior Detail",
    price: 220,
    duration: "3–4 hrs",
    benefit: "Removes light swirl marks and elevates gloss for a deep wet-look shine.",
    description: "pH-neutral foam bath, iron decontamination, single-stage machine polish & 6-month ceramic sealant.",
    popular: true,
  },
  {
    id: "full-detail",
    name: "Full Detail & Ceramic",
    price: 350,
    duration: "5–6 hrs",
    benefit: "Maximum gloss restoration and hydrophobic protection against elemental wear.",
    description: "Complete Interior Reset combined with multi-stage paint correction & 2-year ceramic coating application.",
  },
];

type ShineLineConceptMiniSiteProps = {
  deviceView: "phone" | "desktop";
  onNavigateToContact?: () => void;
};

export default function ShineLineConceptMiniSite({
  deviceView,
  onNavigateToContact,
}: ShineLineConceptMiniSiteProps) {
  const [selectedServices, setSelectedServices] = useState<string[]>(["exterior-detail"]);
  const [vehicleDetails, setVehicleDetails] = useState<string>("2023 Porsche 911 GT3");
  const [zipCode, setZipCode] = useState<string>("33139");
  const [quoteSubmitted, setQuoteSubmitted] = useState<boolean>(false);
  const quoteRef = useRef<HTMLDivElement | null>(null);

  const toggleService = (id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((s) => s !== id) : prev) : [...prev, id]
    );
  };

  const calculatedTotal = selectedServices.reduce((sum, id) => {
    const srv = SERVICES.find((s) => s.id === id);
    return sum + (srv ? srv.price : 0);
  }, 0);

  const scrollToQuote = () => {
    if (quoteRef.current) {
      quoteRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const useSampleDetails = () => {
    setVehicleDetails("2023 Porsche 911 GT3");
    setZipCode("33139");
    setSelectedServices(["exterior-detail"]);
  };

  return (
    <div className="w-full box-border min-w-0 bg-[#101215] text-[#F4F2EE] font-sans selection:bg-[#64CFFF]/30 selection:text-white border border-[#22262B]">
      {/* Editorial Concept Banner Header */}
      <div className="bg-[#14171A] border-b border-[#22262B] px-3 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-sans w-full box-border min-w-0">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 min-w-0">
          <span className="size-1.5 rounded-full bg-[#64CFFF] shrink-0" />
          <span className="text-[#64CFFF] font-mono font-semibold uppercase tracking-wider text-[11px] truncate">
            ShineLine Detail Co.
          </span>
          <span className="text-[#AAB1BA]">/</span>
          <span className="text-[#AAB1BA] font-mono text-[11px] truncate">Mobile Detailing Concept</span>
        </div>
        <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 border border-[#22262B] bg-[#101215] text-[#AAB1BA] shrink-0">
          Demo only: nothing is sent
        </span>
      </div>

      <div className="p-3 sm:p-5 space-y-6 sm:space-y-8 w-full box-border min-w-0">
        {/* HERO SECTION: Editorial split on desktop, stacked on mobile */}
        {deviceView === "desktop" ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2 w-full box-border min-w-0">
            <div className="lg:col-span-7 space-y-5 min-w-0">
              <span className="text-[#64CFFF] font-mono text-xs font-medium uppercase tracking-widest block">
                SHINELINE DETAIL CO.
              </span>
              <h1 className="text-3xl lg:text-4xl font-heading font-light text-[#F4F2EE] leading-[1.15] tracking-[-0.035em] break-words">
                A sharper finish. <br />
                <span className="text-[#64CFFF] font-normal">Right in your driveway.</span>
              </h1>
              <p className="text-base text-[#AAB1BA] leading-relaxed max-w-xl font-sans break-words">
                Bespoke mobile paint correction, multi-stage ceramic coatings, and interior restoration delivered straight to your home or office with 100% self-contained water and power.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4 min-w-0">
                <button
                  type="button"
                  onClick={scrollToQuote}
                  className="px-6 py-3.5 bg-[#64CFFF] text-[#101215] font-semibold text-xs uppercase tracking-wider hover:bg-[#82d7ff] transition-colors cursor-pointer shrink-0"
                >
                  Try the quote flow ↓
                </button>
                <div className="text-xs text-[#AAB1BA] flex items-center gap-2 font-mono shrink-0">
                  <span className="text-[#64CFFF]">✓</span> Direct Studio Booking
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 relative min-w-0">
              <div className="relative aspect-[4/3] border border-[#22262B] bg-[#14171A] overflow-hidden w-full box-border">
                <img
                  src="https://img.b2bpic.net/free-photo/superhero-car-vintage-style_23-2151636143.jpg"
                  alt="Superhero car in vintage style"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101215]/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-[11px] text-[#F4F2EE] bg-[#101215]/90 backdrop-blur-sm p-2.5 border border-[#22262B] flex flex-wrap justify-between items-center gap-1 font-mono min-w-0">
                  <span className="truncate">PAINT CORRECTION & CERAMIC</span>
                  <span className="text-[#64CFFF] shrink-0">MOBILE STUDIO</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Phone stacked layout: headline, CTA, then image */
          <div className="space-y-4 pt-1 w-full box-border min-w-0">
            <span className="text-[#64CFFF] font-mono text-xs font-medium uppercase tracking-widest block break-words">
              SHINELINE DETAIL CO.
            </span>
            <h1 className="text-2xl font-heading font-light text-[#F4F2EE] leading-[1.15] tracking-[-0.035em] break-words">
              A sharper finish. <br />
              <span className="text-[#64CFFF] font-normal">Right in your driveway.</span>
            </h1>
            <p className="text-sm text-[#AAB1BA] leading-relaxed font-sans break-words">
              Mobile detailing at your home or office.
            </p>
            <div className="w-full box-border min-w-0">
              <button
                type="button"
                onClick={scrollToQuote}
                className="w-full py-3 bg-[#64CFFF] text-[#101215] font-semibold text-xs uppercase tracking-wider hover:bg-[#82d7ff] transition-colors cursor-pointer"
              >
                Try the quote flow ↓
              </button>
            </div>
            <div className="relative aspect-[16/10] border border-[#22262B] bg-[#14171A] overflow-hidden mt-3 w-full box-border min-w-0">
              <img
                src="https://img.b2bpic.net/free-photo/details-car-with-sunset-sky-reflecting-it_181624-43732.jpg"
                alt="Details of a car with the sunset sky reflecting in it"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-2 left-2 right-2 text-[10px] text-[#F4F2EE] bg-[#101215]/90 p-2 border border-[#22262B] flex flex-wrap justify-between gap-1 font-mono min-w-0">
                <span className="truncate">SHINELINE MOBILE</span>
                <span className="text-[#64CFFF] shrink-0">EDITORIAL STUDIO</span>
              </div>
            </div>
          </div>
        )}

        {/* SERVICE CARDS SECTION: Stacked full-width cards */}
        <div className="space-y-4 pt-4 border-t border-[#22262B] w-full box-border min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#22262B] pb-3 gap-1.5 w-full box-border min-w-0">
            <div className="min-w-0">
              <span className="text-[#64CFFF] font-mono text-xs font-medium uppercase tracking-widest block mb-1">
                CURATED SERVICES
              </span>
              <h2 className="text-lg sm:text-2xl font-heading font-light text-[#F4F2EE] break-words">
                Precision Mobile Detailing Tiers
              </h2>
            </div>
            <span className="text-xs text-[#AAB1BA] font-sans break-words">
              Select service tiers to build your scope
            </span>
          </div>

          <div className="space-y-3.5 w-full box-border min-w-0">
            {SERVICES.map((service) => {
              const isSelected = selectedServices.includes(service.id);
              return (
                <div
                  key={service.id}
                  onClick={() => toggleService(service.id)}
                  className={`p-4 border transition-all duration-200 cursor-pointer flex flex-col justify-between w-full box-border min-w-0 ${
                    isSelected
                      ? "bg-[#14171A] border-[#64CFFF]"
                      : "bg-[#14171A]/70 border-[#22262B] hover:border-[#AAB1BA]/40 hover:bg-[#14171A]"
                  }`}
                >
                  <div className="space-y-2.5 w-full box-border min-w-0">
                    <div className="flex items-start justify-between gap-2 w-full min-w-0">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <h3 className="text-base font-heading font-normal text-[#F4F2EE] break-words">
                            {service.name}
                          </h3>
                          {service.popular && (
                            <span className="bg-[#64CFFF]/10 border border-[#64CFFF]/30 text-[#64CFFF] font-mono text-[9px] uppercase tracking-wider font-medium px-1.5 py-0.5 shrink-0">
                              Most Requested
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-[#AAB1BA] font-mono mt-0.5 block">{service.duration}</span>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-lg font-heading font-light text-[#64CFFF]">${service.price}</span>
                      </div>
                    </div>

                    <div className="p-2.5 bg-[#101215] border border-[#22262B] text-xs text-[#F4F2EE] leading-relaxed w-full box-border min-w-0 break-words">
                      <span className="text-[#64CFFF] font-mono font-medium uppercase text-[10px] tracking-wider block mb-0.5">Key Benefit:</span>
                      {service.benefit}
                    </div>

                    <p className="text-xs text-[#AAB1BA] leading-relaxed font-sans break-words">{service.description}</p>
                  </div>

                  <div className="pt-3 mt-3 border-t border-[#22262B] flex flex-wrap items-center justify-between gap-2 w-full min-w-0">
                    <span className="text-[11px] text-[#AAB1BA] font-mono">
                      {isSelected ? "Included in Scope" : "Click to Add Tier"}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleService(service.id);
                      }}
                      className={`px-3 py-1 text-xs font-semibold uppercase tracking-wider transition-colors shrink-0 ${
                        isSelected
                          ? "bg-[#64CFFF] text-[#101215]"
                          : "border border-[#22262B] text-[#F4F2EE] hover:bg-[#F4F2EE]/10"
                      }`}
                    >
                      {isSelected ? "Selected ✓" : "+ Select Tier"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* LOCAL-STATE QUOTE FLOW ENGINE & FORM */}
        <div ref={quoteRef} className="pt-4 border-t border-[#22262B] space-y-5 w-full box-border min-w-0">
          <div className="bg-[#14171A] border border-[#22262B] p-4 sm:p-5 space-y-4 w-full box-border min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#22262B] pb-3 w-full box-border min-w-0">
              <div className="min-w-0">
                <span className="text-[#64CFFF] font-mono text-xs font-medium uppercase tracking-widest block">Interactive Scope Builder</span>
                <h3 className="text-lg font-heading font-light text-[#F4F2EE] mt-0.5 break-words">Build a sample request</h3>
              </div>
              <div className="text-xs text-[#AAB1BA] font-mono bg-[#101215] px-3 py-1.5 border border-[#22262B] self-start sm:self-auto shrink-0">
                Estimated Scope Total: <span className="text-[#64CFFF] font-bold text-sm ml-1">${calculatedTotal}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full box-border min-w-0">
              <div className="w-full box-border min-w-0">
                <label className="block text-xs font-mono uppercase tracking-wider text-[#AAB1BA] mb-1.5 font-medium">
                  Vehicle Year / Make / Model
                </label>
                <input
                  type="text"
                  value={vehicleDetails}
                  onChange={(e) => setVehicleDetails(e.target.value)}
                  placeholder="e.g. 2023 Porsche 911 GT3"
                  className="w-full max-w-full box-border bg-[#101215] border border-[#22262B] px-3 py-2 text-xs font-sans text-[#F4F2EE] focus:outline-none focus:border-[#64CFFF] transition-colors placeholder:text-[#AAB1BA]/40"
                />
              </div>

              <div className="w-full box-border min-w-0">
                <label className="block text-xs font-mono uppercase tracking-wider text-[#AAB1BA] mb-1.5 font-medium">
                  Service ZIP Code
                </label>
                <input
                  type="text"
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value)}
                  placeholder="e.g. 33139"
                  className="w-full max-w-full box-border bg-[#101215] border border-[#22262B] px-3 py-2 text-xs font-sans text-[#F4F2EE] focus:outline-none focus:border-[#64CFFF] transition-colors placeholder:text-[#AAB1BA]/40"
                />
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-2 border-t border-[#22262B] w-full box-border min-w-0">
              <div className="text-xs text-[#AAB1BA] font-mono flex flex-wrap items-center gap-1.5 min-w-0 break-words">
                <span className="size-1.5 rounded-full bg-[#64CFFF] shrink-0" />
                <span className="break-words">Active Scope: {selectedServices.map((id) => SERVICES.find((s) => s.id === id)?.name).join(" + ")}</span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 w-full min-w-0">
                <button
                  type="button"
                  onClick={useSampleDetails}
                  className="text-xs text-[#64CFFF] hover:underline cursor-pointer font-medium font-mono"
                >
                  Use sample details
                </button>

                <button
                  type="button"
                  onClick={() => setQuoteSubmitted(true)}
                  className="w-full sm:w-auto px-5 py-2.5 bg-[#64CFFF] text-[#101215] font-semibold text-xs uppercase tracking-wider hover:bg-[#82d7ff] transition-colors cursor-pointer shrink-0"
                >
                  Generate sample request
                </button>
              </div>
            </div>
          </div>

          {/* CLEAN SAMPLE REQUEST CARD (Replacing SHINELINE INQUIRY SPECIFICATION & debug labels) */}
          <div className="bg-[#14171A] border border-[#22262B] p-3.5 sm:p-4 text-xs space-y-3 w-full box-border min-w-0 text-left">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#22262B] pb-2.5 w-full min-w-0">
              <div className="min-w-0">
                <h4 className="text-sm font-heading font-medium text-[#F4F2EE] uppercase tracking-wider">
                  Sample request
                </h4>
                <p className="text-[11px] font-sans text-[#AAB1BA] mt-0.5">
                  What the detailer would see.
                </p>
              </div>
              <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 border border-[#22262B] bg-[#101215] text-[#AAB1BA] shrink-0">
                Demo only: nothing is sent
              </span>
            </div>

            <div className="space-y-2 text-[#AAB1BA] text-xs leading-relaxed bg-[#101215] p-3 border border-[#22262B] w-full box-border min-w-0 text-left">
              <div className="flex flex-col gap-2 text-xs w-full min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-[#22262B]/60 pb-2 w-full min-w-0">
                  <span className="text-[#AAB1BA] font-mono text-[11px] uppercase tracking-wider shrink-0 text-left">Service</span>
                  <span className="text-[#F4F2EE] font-sans font-medium text-left sm:text-right break-words min-w-0">
                    {selectedServices.map((id) => SERVICES.find((s) => s.id === id)?.name).filter(Boolean).join(", ")}
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-[#22262B]/60 pb-2 w-full min-w-0">
                  <span className="text-[#AAB1BA] font-mono text-[11px] uppercase tracking-wider shrink-0 text-left">Vehicle</span>
                  <span className="text-[#F4F2EE] font-sans font-medium text-left sm:text-right break-words min-w-0">
                    {vehicleDetails || "Not specified"}
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 w-full min-w-0">
                  <span className="text-[#AAB1BA] font-mono text-[11px] uppercase tracking-wider shrink-0 text-left">ZIP Code</span>
                  <span className="text-[#F4F2EE] font-mono font-medium text-left sm:text-right break-words min-w-0">
                    {zipCode || "Not specified"}
                  </span>
                </div>
              </div>

              <div className="pt-2.5 mt-2.5 border-t border-[#22262B] flex flex-wrap items-baseline justify-between gap-2 w-full min-w-0">
                <span className="text-[#AAB1BA] font-mono text-xs font-medium text-left shrink-0">Sample estimate</span>
                <span className="text-[#64CFFF] font-mono font-bold text-base text-right min-w-0">
                  ${calculatedTotal}.00
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 min-w-0 text-left">
              <button
                type="button"
                onClick={useSampleDetails}
                className="text-xs text-[#64CFFF] hover:underline cursor-pointer font-medium font-mono"
              >
                Use sample details
              </button>
              <span className="text-[10px] text-[#AAB1BA] font-mono">
                Demo only. Nothing is sent.
              </span>
            </div>

            {quoteSubmitted && (
              <div className="p-2.5 bg-[#64CFFF]/10 border border-[#64CFFF]/30 text-[#64CFFF] text-xs font-mono flex items-center justify-between gap-2 w-full box-border min-w-0">
                <span className="break-words">✓ Sample request generated.</span>
                <button
                  type="button"
                  onClick={() => setQuoteSubmitted(false)}
                  className="text-[#AAB1BA] hover:text-[#F4F2EE] underline cursor-pointer shrink-0"
                >
                  Reset
                </button>
              </div>
            )}
          </div>

          {/* REQUIRED DEMO DISCLAIMER & KYZYNE CTA */}
          <div className="bg-[#14171A] border border-[#22262B] p-4 sm:p-5 space-y-3.5 w-full box-border min-w-0">
            <div className="flex items-center justify-between border-b border-[#22262B] pb-2.5 w-full min-w-0">
              <span className="text-xs font-mono uppercase tracking-wider text-[#AAB1BA]">
                Demo only: nothing is sent
              </span>
              <span className="size-1.5 rounded-full bg-[#64CFFF] shrink-0" />
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-1 w-full min-w-0">
              <div className="space-y-1 min-w-0">
                <h4 className="text-base sm:text-lg font-heading font-light text-[#F4F2EE] break-words">
                  Ready to build a high-converting web platform like ShineLine?
                </h4>
                <p className="text-xs text-[#AAB1BA] font-sans break-words">
                  Work directly with Jakai. Get the scope and price in writing before you pay a deposit.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (onNavigateToContact) {
                    onNavigateToContact();
                  } else {
                    const el = document.getElementById("contact");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="w-full sm:w-auto shrink-0 px-5 py-3 bg-[#64CFFF] text-[#101215] font-semibold text-xs uppercase tracking-wider hover:bg-[#82d7ff] transition-colors cursor-pointer"
              >
                Work directly with Jakai
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
