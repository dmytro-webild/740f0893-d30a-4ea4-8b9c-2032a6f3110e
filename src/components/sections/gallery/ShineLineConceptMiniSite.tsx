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

  return (
    <div className="w-full bg-[#101215] text-[#F4F2EE] font-sans selection:bg-[#64CFFF]/30 selection:text-white border border-[#1A1D21]">
      {/* Editorial Concept Banner Header */}
      <div className="bg-[#1A1D21] border-b border-[#262A30] px-4 py-3 flex items-center justify-between text-xs font-sans">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-[#64CFFF]" />
          <span className="text-[#64CFFF] font-semibold uppercase tracking-widest text-[11px]">ShineLine Detail Co.</span>
          <span className="text-[#AAB1BA]">/</span>
          <span className="text-[#AAB1BA]">Mobile Detailing Concept</span>
        </div>
        <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 border border-[#262A30] bg-[#101215] text-[#AAB1BA]">
          Demo only: nothing is sent
        </span>
      </div>

      <div className="p-4 sm:p-6 lg:p-8 space-y-8 sm:space-y-10">
        {/* HERO SECTION: Editorial split on desktop, stacked on mobile */}
        {deviceView === "desktop" ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2">
            <div className="lg:col-span-7 space-y-5">
              <span className="text-[#64CFFF] text-xs font-medium uppercase tracking-widest block">
                SHINELINE DETAIL CO.
              </span>
              <h1 className="text-3xl lg:text-4xl font-heading font-light text-[#F4F2EE] leading-tight tracking-tight">
                A sharper finish. <br />
                <span className="text-[#64CFFF] font-normal">Right in your driveway.</span>
              </h1>
              <p className="text-base text-[#AAB1BA] leading-relaxed max-w-xl font-sans">
                Bespoke mobile paint correction, multi-stage ceramic coatings, and interior restoration delivered straight to your home or office with 100% self-contained water and power.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={scrollToQuote}
                  className="px-6 py-3.5 bg-[#64CFFF] text-[#101215] font-semibold text-xs uppercase tracking-wider hover:bg-[#82d7ff] transition-colors cursor-pointer"
                >
                  Try the quote flow ↓
                </button>
                <div className="text-xs text-[#AAB1BA] flex items-center gap-2 font-sans">
                  <span className="text-[#64CFFF]">✓</span> Direct Studio Booking
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/3] border border-[#262A30] bg-[#1A1D21] overflow-hidden">
                <img
                  src="photo://graphite luxury sports car dusk paint reflections mobile detailing"
                  alt="Graphite luxury sports car at dusk with paint reflection"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101215]/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-[11px] text-[#F4F2EE] bg-[#101215]/90 backdrop-blur-sm p-2.5 border border-[#262A30] flex justify-between items-center font-sans">
                  <span>PAINT CORRECTION & CERAMIC</span>
                  <span className="text-[#64CFFF]">MOBILE STUDIO</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Phone stacked layout: headline, CTA, then image */
          <div className="space-y-4 pt-1">
            <span className="text-[#64CFFF] text-xs font-medium uppercase tracking-widest block">
              SHINELINE DETAIL CO.
            </span>
            <h1 className="text-2xl font-heading font-light text-[#F4F2EE] leading-tight tracking-tight">
              A sharper finish. <br />
              <span className="text-[#64CFFF] font-normal">Right in your driveway.</span>
            </h1>
            <p className="text-sm text-[#AAB1BA] leading-relaxed font-sans">
              Mobile detailing at your home or office.
            </p>
            <div>
              <button
                type="button"
                onClick={scrollToQuote}
                className="w-full py-3 bg-[#64CFFF] text-[#101215] font-semibold text-xs uppercase tracking-wider hover:bg-[#82d7ff] transition-colors cursor-pointer"
              >
                Try the quote flow ↓
              </button>
            </div>
            <div className="relative aspect-[16/10] border border-[#262A30] bg-[#1A1D21] overflow-hidden mt-3">
              <img
                src="photo://graphite luxury sports car dusk paint reflections mobile detailing"
                alt="Graphite luxury sports car at dusk with paint reflection"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-2 left-2 right-2 text-[10px] text-[#F4F2EE] bg-[#101215]/90 p-2 border border-[#262A30] flex justify-between font-sans">
                <span>SHINELINE MOBILE</span>
                <span className="text-[#64CFFF]">EDITORIAL STUDIO</span>
              </div>
            </div>
          </div>
        )}

        {/* SERVICE CARDS SECTION: Stacked full-width cards */}
        <div className="space-y-5 pt-6 border-t border-[#262A30]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#262A30] pb-4 gap-2">
            <div>
              <span className="text-[#64CFFF] text-xs font-medium uppercase tracking-widest block mb-1">
                CURATED SERVICES
              </span>
              <h2 className="text-xl sm:text-2xl font-heading font-light text-[#F4F2EE]">
                Precision Mobile Detailing Tiers
              </h2>
            </div>
            <span className="text-xs text-[#AAB1BA]">
              Select service tiers to build your scope
            </span>
          </div>

          <div className="space-y-4">
            {SERVICES.map((service) => {
              const isSelected = selectedServices.includes(service.id);
              return (
                <div
                  key={service.id}
                  onClick={() => toggleService(service.id)}
                  className={`p-5 border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? "bg-[#1A1D21] border-[#64CFFF]"
                      : "bg-[#1A1D21]/60 border-[#262A30] hover:border-[#AAB1BA]/40 hover:bg-[#1A1D21]"
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-lg font-heading font-normal text-[#F4F2EE]">
                            {service.name}
                          </h3>
                          {service.popular && (
                            <span className="bg-[#64CFFF]/10 border border-[#64CFFF]/30 text-[#64CFFF] text-[10px] uppercase tracking-wider font-medium px-2 py-0.5">
                              Most Requested
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-[#AAB1BA] mt-0.5 block">{service.duration}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-xl font-heading font-light text-[#64CFFF]">${service.price}</span>
                      </div>
                    </div>

                    <div className="p-3 bg-[#101215] border border-[#262A30] text-xs text-[#F4F2EE] leading-relaxed">
                      <span className="text-[#64CFFF] font-medium uppercase text-[10px] tracking-wider block mb-0.5">Key Benefit:</span>
                      {service.benefit}
                    </div>

                    <p className="text-xs text-[#AAB1BA] leading-relaxed font-sans">{service.description}</p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-[#262A30] flex items-center justify-between">
                    <span className="text-xs text-[#AAB1BA]">
                      {isSelected ? "Included in Scope" : "Click to Add Tier"}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleService(service.id);
                      }}
                      className={`px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                        isSelected
                          ? "bg-[#64CFFF] text-[#101215]"
                          : "border border-[#262A30] text-[#F4F2EE] hover:bg-[#F4F2EE]/10"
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
        <div ref={quoteRef} className="pt-6 border-t border-[#262A30] space-y-6">
          <div className="bg-[#1A1D21] border border-[#262A30] p-5 sm:p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#262A30] pb-4">
              <div>
                <span className="text-[#64CFFF] text-xs font-medium uppercase tracking-widest block">Interactive Scope Builder</span>
                <h3 className="text-xl font-heading font-light text-[#F4F2EE] mt-0.5">Build a sample request</h3>
              </div>
              <div className="text-xs text-[#AAB1BA] bg-[#101215] px-4 py-2 border border-[#262A30]">
                Estimated Scope Total: <span className="text-[#64CFFF] font-bold text-sm ml-1">${calculatedTotal}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#AAB1BA] mb-2 font-medium">
                  Vehicle Year / Make / Model
                </label>
                <input
                  type="text"
                  value={vehicleDetails}
                  onChange={(e) => setVehicleDetails(e.target.value)}
                  placeholder="e.g. 2023 Porsche 911 GT3"
                  className="w-full bg-[#101215] border border-[#262A30] px-4 py-2.5 text-sm font-sans text-[#F4F2EE] focus:outline-none focus:border-[#64CFFF] transition-colors placeholder:text-[#AAB1BA]/40"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#AAB1BA] mb-2 font-medium">
                  Service ZIP Code
                </label>
                <input
                  type="text"
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value)}
                  placeholder="e.g. 33139"
                  className="w-full bg-[#101215] border border-[#262A30] px-4 py-2.5 text-sm font-sans text-[#F4F2EE] focus:outline-none focus:border-[#64CFFF] transition-colors placeholder:text-[#AAB1BA]/40"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-[#262A30]">
              <div className="text-xs text-[#AAB1BA] flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-[#64CFFF]" />
                <span>Active Scope: {selectedServices.map((id) => SERVICES.find((s) => s.id === id)?.name).join(" + ")}</span>
              </div>

              <button
                type="button"
                onClick={() => setQuoteSubmitted(true)}
                className="w-full sm:w-auto px-6 py-3 bg-[#64CFFF] text-[#101215] font-semibold text-xs uppercase tracking-wider hover:bg-[#82d7ff] transition-colors cursor-pointer"
              >
                Generate sample request
              </button>
            </div>
          </div>

          {/* REBRANDED SAMPLE OWNER VIEW SUMMARY */}
          <div className="bg-[#1A1D21] border border-[#262A30] p-5 text-xs space-y-4">
            <div className="flex items-center justify-between border-b border-[#262A30] pb-3">
              <div className="flex items-center gap-2.5">
                <span className="px-2 py-0.5 bg-[#64CFFF]/10 border border-[#64CFFF]/30 text-[#64CFFF] text-[10px] font-medium uppercase tracking-wider">
                  Sample Request Summary
                </span>
                <span className="text-[#F4F2EE] font-medium uppercase tracking-wider text-[11px]">Owner View</span>
              </div>
              <span className="text-[10px] text-[#AAB1BA]">LOCAL SIMULATION</span>
            </div>

            <div className="space-y-3 text-[#AAB1BA] text-xs leading-relaxed bg-[#101215] p-4 border border-[#262A30]">
              <div className="text-[#64CFFF] font-medium uppercase text-[11px] tracking-wider mb-2 border-b border-[#262A30] pb-2">
                SHINELINE INQUIRY SPECIFICATION
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div><span className="text-[#AAB1BA]">TIMESTAMP:</span> <span className="text-[#F4F2EE]">{new Date().toISOString().replace('T', ' ').substring(0, 19)} EST</span></div>
                <div><span className="text-[#AAB1BA]">VEHICLE:</span> <span className="text-[#F4F2EE]">{vehicleDetails || "Not specified"}</span></div>
                <div><span className="text-[#AAB1BA]">LOCATION ZIP:</span> <span className="text-[#F4F2EE]">{zipCode || "Not specified"}</span></div>
                <div><span className="text-[#AAB1BA]">ESTIMATED TOTAL:</span> <span className="text-[#64CFFF] font-semibold">${calculatedTotal}.00</span></div>
              </div>
              <div className="pt-2 border-t border-[#262A30] mt-2">
                <span className="text-[#AAB1BA] block mb-1">SELECTED TIERS:</span>
                <div className="space-y-1">
                  {selectedServices.map((id) => {
                    const s = SERVICES.find((item) => item.id === id);
                    return (
                      <div key={id} className="pl-3 text-[#AAB1BA]">
                        • <span className="text-[#F4F2EE] font-medium">{s?.name}</span> (${s?.price}) — <span className="text-[#AAB1BA]">{s?.benefit}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="text-[10px] text-[#AAB1BA]/70 pt-2 border-t border-[#262A30]/60">
                Pure local React state simulation. No network request sent.
              </div>
            </div>

            {quoteSubmitted && (
              <div className="p-3 bg-[#64CFFF]/10 border border-[#64CFFF]/30 text-[#64CFFF] text-xs flex items-center justify-between">
                <span>✓ Sample request generated in local state.</span>
                <button
                  type="button"
                  onClick={() => setQuoteSubmitted(false)}
                  className="text-[#AAB1BA] hover:text-[#F4F2EE] underline cursor-pointer"
                >
                  Reset
                </button>
              </div>
            )}
          </div>

          {/* REQUIRED DEMO DISCLAIMER & KYZYNE CTA */}
          <div className="bg-[#1A1D21] border border-[#262A30] p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#262A30] pb-3">
              <span className="text-xs uppercase tracking-wider text-[#AAB1BA]">
                Demo only: nothing is sent
              </span>
              <span className="size-1.5 rounded-full bg-[#64CFFF]" />
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 pt-1">
              <div className="space-y-1">
                <h4 className="text-lg font-heading font-light text-[#F4F2EE]">
                  Ready to build a high-converting web platform like ShineLine?
                </h4>
                <p className="text-xs sm:text-sm text-[#AAB1BA]">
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
                className="w-full sm:w-auto shrink-0 px-6 py-3.5 bg-[#64CFFF] text-[#101215] font-semibold text-xs uppercase tracking-wider hover:bg-[#82d7ff] transition-colors cursor-pointer"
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
