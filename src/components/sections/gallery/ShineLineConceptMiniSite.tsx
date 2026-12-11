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
    <div className="w-full bg-[#000000] text-[#E2E8F0] font-sans selection:bg-[#38BDF8]/30 selection:text-white border border-border shadow-2xl">
      {/* Concept Banner Header */}
      <div className="bg-[#090B0D] border-b border-border px-4 py-3 flex items-center justify-between font-mono text-[length:var(--text-label)]">
        <div className="flex items-center gap-2.5">
          <span className="size-2 rounded-full bg-[#38BDF8] animate-pulse" />
          <span className="text-[#38BDF8] font-semibold uppercase tracking-wider">ShineLine Detail Co.</span>
          <span className="text-muted-foreground">|</span>
          <span className="text-muted-foreground">Mobile Detailing Platform</span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 border border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[#38BDF8]">
          Demo Only: Nothing is sent
        </span>
      </div>

      <div className="p-4 sm:p-6 lg:p-8 space-y-8 sm:space-y-10">
        {/* HERO SECTION: Editorial split on desktop, stacked on mobile */}
        {deviceView === "desktop" ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#38BDF8]/10 border border-[#38BDF8]/30 text-[#38BDF8] font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)]">
                <span>SHINELINE DETAIL CO.</span>
              </div>
              <h1 className="text-[length:var(--text-h2)] lg:text-[length:var(--text-h1)] font-heading font-light text-foreground leading-[1.15] tracking-[-0.035em]">
                A sharper finish. <br />
                <span className="text-[#38BDF8] font-normal">Right in your driveway.</span>
              </h1>
              <p className="text-[length:var(--text-body)] text-muted-foreground leading-[1.6] font-sans max-w-xl">
                Bespoke mobile paint correction, multi-stage ceramic coatings, and interior restoration delivered straight to your home or office with 100% self-contained water and power.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={scrollToQuote}
                  className="px-6 py-3 bg-[#38BDF8] text-[#000000] font-mono font-medium text-[length:var(--text-label)] uppercase tracking-wider hover:bg-[#7DD3FC] transition-colors cursor-pointer active:scale-95 shadow-[0_0_20px_rgba(56,189,248,0.25)]"
                >
                  Try the quote flow ↓
                </button>
                <div className="font-mono text-[length:var(--text-label)] text-muted-foreground flex items-center gap-2">
                  <span className="text-[#38BDF8]">✓</span> Direct Studio Booking
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-[#38BDF8]/20 to-cyan-500/10 blur-lg opacity-70 group-hover:opacity-100 transition duration-500" />
              <div className="relative aspect-[4/3] border border-[#38BDF8]/30 bg-[#090B0D] overflow-hidden">
                <img
                  src="https://img.b2bpic.net/free-photo/man-car-service-doing-car-ceramic-procedure_1303-29063.jpg"
                  alt="ShineLine ceramic coating detail service"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-3 left-3 right-3 font-mono text-[11px] text-foreground bg-[#090B0D]/90 backdrop-blur-sm p-2.5 border border-border flex justify-between items-center">
                  <span>PAINT CORRECTION & CERAMIC</span>
                  <span className="text-[#38BDF8]">MOBILE UNIT</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Phone stacked layout: headline, CTA, then image */
          <div className="space-y-4 pt-1">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#38BDF8]/10 border border-[#38BDF8]/30 text-[#38BDF8] font-mono text-[10px] uppercase tracking-wider">
              <span>SHINELINE DETAIL CO.</span>
            </div>
            <h1 className="text-[length:var(--text-h2)] font-heading font-light text-foreground leading-[1.15] tracking-[-0.035em]">
              A sharper finish. <br />
              <span className="text-[#38BDF8] font-normal">Right in your driveway.</span>
            </h1>
            <p className="text-[length:var(--text-small)] text-muted-foreground leading-[1.6] font-sans">
              Bespoke mobile paint correction, multi-stage ceramic coatings, and interior restoration delivered straight to your location.
            </p>
            <div>
              <button
                type="button"
                onClick={scrollToQuote}
                className="w-full py-3 bg-[#38BDF8] text-[#000000] font-mono font-medium text-[length:var(--text-label)] uppercase tracking-wider hover:bg-[#7DD3FC] transition-colors cursor-pointer shadow-[0_0_15px_rgba(56,189,248,0.25)] active:scale-95"
              >
                Try the quote flow ↓
              </button>
            </div>
            <div className="relative aspect-[16/10] border border-[#38BDF8]/30 bg-[#090B0D] overflow-hidden mt-3">
              <img
                src="https://img.b2bpic.net/free-photo/man-car-service-doing-car-ceramic-procedure_1303-29063.jpg"
                alt="ShineLine mobile detailer performing ceramic procedure"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-2 left-2 right-2 font-mono text-[10px] text-foreground bg-[#090B0D]/95 p-2 border border-border flex justify-between">
                <span>SHINELINE MOBILE</span>
                <span className="text-[#38BDF8]">SOUTH FLORIDA</span>
              </div>
            </div>
          </div>
        )}

        {/* SERVICE CARDS SECTION */}
        <div className="space-y-5 pt-6 border-t border-border">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <div>
              <h2 className="font-mono text-[length:var(--text-label)] uppercase tracking-widest text-[#38BDF8] mb-1">
                Interactive Service Packages
              </h2>
              <p className="text-[length:var(--text-h3)] font-heading font-light text-foreground">
                Select detailing tiers for instant quote
              </p>
            </div>
            <span className="hidden sm:inline-block font-mono text-[10px] text-muted-foreground border border-border bg-[#090B0D] px-2.5 py-1">
              Tap card to select
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SERVICES.map((service) => {
              const isSelected = selectedServices.includes(service.id);
              return (
                <div
                  key={service.id}
                  onClick={() => toggleService(service.id)}
                  className={`group relative p-5 border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? "bg-[color-mix(in_srgb,#38BDF8_10%,#000000)] border-[#38BDF8] shadow-[0_0_20px_rgba(56,189,248,0.15)] ring-1 ring-[#38BDF8]/50"
                      : "bg-[#000000] border-border hover:border-foreground/40 hover:bg-[#090B0D]"
                  }`}
                >
                  {service.popular && (
                    <div className="absolute -top-2.5 right-3 bg-[#38BDF8] text-[#000000] font-mono text-[9px] uppercase tracking-widest font-bold px-2.5 py-0.5 shadow">
                      MOST POPULAR
                    </div>
                  )}

                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-[length:var(--text-h3)] font-heading font-light text-foreground group-hover:text-[#38BDF8] transition-colors">
                          {service.name}
                        </h3>
                        <span className="font-mono text-[length:var(--text-label)] text-muted-foreground">{service.duration}</span>
                      </div>
                      <div className="text-right">
                        <span className="font-mono text-[length:var(--text-h3)] font-light text-[#38BDF8]">${service.price}</span>
                      </div>
                    </div>

                    <div className="p-3 bg-[#090B0D] border border-border text-[length:var(--text-small)] font-sans text-muted-foreground">
                      <span className="font-mono text-[length:var(--text-label)] uppercase text-[#38BDF8] block mb-1 tracking-wider">Key Benefit:</span>
                      {service.benefit}
                    </div>

                    <p className="text-[length:var(--text-small)] text-muted-foreground font-sans leading-relaxed">{service.description}</p>
                  </div>

                  <div className="pt-4 mt-5 border-t border-border/70 flex items-center justify-between">
                    <span className="font-mono text-[length:var(--text-label)] text-muted-foreground">
                      {isSelected ? "Included in Quote" : "Click to Add"}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleService(service.id);
                      }}
                      className={`px-3.5 py-1.5 font-mono text-[length:var(--text-label)] uppercase tracking-wider transition-colors ${
                        isSelected
                          ? "bg-[#38BDF8] text-[#000000] font-semibold"
                          : "border border-border text-foreground hover:bg-foreground/10"
                      }`}
                    >
                      {isSelected ? "Selected ✓" : "+ Select"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* LOCAL-STATE QUOTE FLOW ENGINE & FORM */}
        <div ref={quoteRef} className="pt-6 border-t border-border space-y-6">
          <div className="bg-[#000000] border border-border p-5 sm:p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-4">
              <div>
                <span className="font-mono text-[length:var(--text-label)] uppercase tracking-widest text-[#38BDF8]">Interactive Quote Flow</span>
                <h3 className="text-[length:var(--text-h2)] font-heading font-light text-foreground mt-0.5">Simulate Detailing Request</h3>
              </div>
              <div className="font-mono text-[length:var(--text-small)] text-muted-foreground bg-[#090B0D] px-4 py-2 border border-border">
                Estimated Scope Total: <span className="text-[#38BDF8] font-bold text-base ml-1">${calculatedTotal}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block font-mono text-[length:var(--text-label)] uppercase tracking-wider text-muted-foreground mb-2">
                  Vehicle Year / Make / Model
                </label>
                <input
                  type="text"
                  value={vehicleDetails}
                  onChange={(e) => setVehicleDetails(e.target.value)}
                  placeholder="e.g. 2023 Porsche 911 GT3"
                  className="w-full bg-[#090B0D] border border-border px-4 py-2.5 text-[length:var(--text-body)] font-sans text-foreground focus:outline-none focus:border-[#38BDF8] transition-colors placeholder:text-muted-foreground/50"
                />
              </div>

              <div>
                <label className="block font-mono text-[length:var(--text-label)] uppercase tracking-wider text-muted-foreground mb-2">
                  Service ZIP Code
                </label>
                <input
                  type="text"
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value)}
                  placeholder="e.g. 33139"
                  className="w-full bg-[#090B0D] border border-border px-4 py-2.5 text-[length:var(--text-body)] font-sans text-foreground focus:outline-none focus:border-[#38BDF8] transition-colors placeholder:text-muted-foreground/50"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-border/50">
              <div className="font-mono text-[length:var(--text-label)] text-muted-foreground flex items-center gap-2">
                <span className="size-2 rounded-full bg-[#38BDF8]" />
                <span>Selected: {selectedServices.map((id) => SERVICES.find((s) => s.id === id)?.name).join(" + ")}</span>
              </div>

              <button
                type="button"
                onClick={() => setQuoteSubmitted(true)}
                className="w-full sm:w-auto px-6 py-3 bg-[#38BDF8] text-[#000000] font-mono font-semibold text-[length:var(--text-label)] uppercase tracking-wider hover:bg-[#7DD3FC] transition-all cursor-pointer active:scale-95 shadow-[0_0_15px_rgba(56,189,248,0.25)]"
              >
                Generate Owner View Summary
              </button>
            </div>
          </div>

          {/* SIMULATED OWNER INQUIRY SUMMARY ("Owner view" / "Sample") */}
          <div className="bg-[#000000] border border-border p-5 font-mono text-[length:var(--text-small)] space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div className="flex items-center gap-2.5">
                <span className="px-2.5 py-0.5 bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[10px] font-bold uppercase tracking-widest font-mono">
                  Sample
                </span>
                <span className="text-foreground font-semibold uppercase tracking-wider">Owner View Summary</span>
              </div>
              <span className="text-[10px] text-muted-foreground">FORMAT SIMULATION</span>
            </div>

            <div className="space-y-2 text-muted-foreground font-mono text-[length:var(--text-small)] leading-relaxed bg-[#090B0D] p-4 border border-border">
              <div className="text-[#38BDF8] font-semibold mb-1">=== SHINELINE INCOMING INQUIRY PAYLOAD ===</div>
              <div><span className="text-muted-foreground">TIMESTAMP:</span> {new Date().toISOString().replace('T', ' ').substring(0, 19)} EST</div>
              <div><span className="text-muted-foreground">VEHICLE:</span> <span className="text-foreground">{vehicleDetails || "Not specified"}</span></div>
              <div><span className="text-muted-foreground">LOCATION ZIP:</span> <span className="text-foreground">{zipCode || "Not specified"}</span></div>
              <div><span className="text-muted-foreground">REQUESTED PACKAGES:</span></div>
              {selectedServices.map((id) => {
                const s = SERVICES.find((item) => item.id === id);
                return (
                  <div key={id} className="pl-4 text-muted-foreground">
                    • <span className="text-foreground">{s?.name}</span> (${s?.price}) — <span className="text-muted-foreground">{s?.benefit}</span>
                  </div>
                );
              })}
              <div className="pt-1.5 border-t border-border/60 mt-2"><span className="text-muted-foreground">CALCULATED ESTIMATE:</span> <span className="text-[#38BDF8] font-bold">${calculatedTotal}.00</span></div>
              <div className="text-[10px] text-muted-foreground/70 pt-1">
                DEMO STATE: Pure local React state. No network request sent.
              </div>
            </div>

            {quoteSubmitted && (
              <div className="p-3 bg-[#38BDF8]/10 border border-[#38BDF8]/30 text-[#38BDF8] text-[length:var(--text-small)] flex items-center justify-between font-mono">
                <span>✓ Simulated request formatted successfully in local state.</span>
                <button
                  type="button"
                  onClick={() => setQuoteSubmitted(false)}
                  className="text-muted-foreground hover:text-foreground underline cursor-pointer"
                >
                  Reset
                </button>
              </div>
            )}
          </div>

          {/* REQUIRED DEMO DISCLAIMER & KYZYNE CTA */}
          <div className="bg-[#000000] border border-[#38BDF8]/40 p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <span className="font-mono text-[length:var(--text-label)] uppercase tracking-widest text-muted-foreground">
                Demo only: nothing is sent
              </span>
              <span className="size-2 rounded-full bg-[#38BDF8]" />
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 pt-1">
              <div className="space-y-1">
                <h4 className="text-[length:var(--text-h3)] font-heading font-light text-foreground">
                  Ready to build a high-converting web platform like ShineLine?
                </h4>
                <p className="text-[length:var(--text-body)] text-muted-foreground font-sans">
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
                className="w-full sm:w-auto shrink-0 px-6 py-3.5 bg-[#38BDF8] text-[#000000] font-mono font-semibold text-[length:var(--text-label)] uppercase tracking-wider hover:bg-[#7DD3FC] transition-colors cursor-pointer shadow-[0_0_20px_rgba(56,189,248,0.25)] active:scale-95"
              >
                Work directly with Jakai. Get the scope and price in writing before you pay a deposit.
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
