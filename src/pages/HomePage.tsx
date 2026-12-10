import HeroShapeSplit from "@/components/sections/hero/HeroShapeSplit";
import GalleryWordPanels from "@/components/sections/gallery/GalleryWordPanels";
import AboutStatementBand from "@/components/sections/about/AboutStatementBand";
import ServicesGhostList from "@/components/sections/features/ServicesGhostList";
import PricingScopeColumns from "@/components/sections/pricing/PricingScopeColumns";
import ProcessBentoPanels from "@/components/sections/features/ProcessBentoPanels";
import FaqHairlineIndex from "@/components/sections/faq/FaqHairlineIndex";
import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import LoaderWordmarkHandoff from "@/components/loaders/LoaderWordmarkHandoff";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";

export default function HomePage() {
  return (
    <>
      <ParticleDriftStage variant="drift" />

      <LoaderWordmarkHandoff
        brand="KYZYNE"
      />

      <div id="hero" data-webild-section="HeroShapeSplit" data-webild-section-id="HeroShapeSplit-1" data-section="hero" className="relative z-[45]">
        <HeroShapeSplit
          tag="KYZYNE STUDIO — SOUTH FLORIDA"
          title="Make your business impossible to ignore."
          description="Custom websites built to earn trust and turn interest into inquiries."
          primaryButton={{
            text: "Book a Free Call",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Explore Work",
            href: "#gallery"
          }}
          scrollLabel="Scroll to explore"
          introDelay={0}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryWordPanels" data-webild-section-id="GalleryWordPanels-1" data-section="gallery" className="relative z-[45]" data-scene>
        <GalleryWordPanels
          label="01 / FLAGSHIP WORK"
          title="Case Studies built to earn trust."
        />
      </div>

      <div id="about" data-webild-section="AboutStatementBand" data-webild-section-id="AboutStatementBand-1" data-section="about" className="relative z-[45]">
        <AboutStatementBand
          tag="02 / FOUNDER-LED STUDIO"
          title="Direct collaboration with founder Jakai Flagg. Zero agency layers."
          description="Based in South Florida and serving ambitious local businesses nationwide. We engineer high-converting digital flagships that turn passive visitors into loyal clients."
          button={{
            text: "Our process",
            href: "#process"
          }}
          visionTag="03 / CORE PHILOSOPHY"
          items={[
            { title: "PRECISION" },
            { title: "PRESENCE" },
            { title: "CONVERSION" },
            { title: "SYSTEMS" }
          ]}
          line="✦ Precision becoming presence."
        />
      </div>

      <div id="services-list" data-webild-section="ServicesGhostList" data-webild-section-id="ServicesGhostList-1" data-section="services-list" className="relative z-[45]">
        <ServicesGhostList
          tag="04 / STUDIO SERVICES & SCOPE"
        />
      </div>

      <div id="services" data-webild-section="PricingScopeColumns" data-webild-section-id="PricingScopeColumns-1" data-section="services" className="relative z-[45]">
        <PricingScopeColumns
          tag="04B / TIERED INVESTMENT SCOPE"
          title="Transparent scope. Direct investment."
          description="No bloated agency retainers. Every build includes direct founder engineering, responsive optimization, and clean code delivery."
        />
      </div>

      <div id="process" data-webild-section="ProcessBentoPanels" data-webild-section-id="ProcessBentoPanels-1" data-section="process" className="relative z-[45]">
        <ProcessBentoPanels
          tag="05 / THE FOUR-STEP METHODOLOGY"
          title="Our Process."
          description="A deliberate, founder-guided journey from strategy to live digital flagship."
        />
      </div>

      <div id="faq" data-webild-section="FaqHairlineIndex" data-webild-section-id="FaqHairlineIndex-1" data-section="faq" className="relative z-[45]">
        <FaqHairlineIndex
          tag="07 / FREQUENTLY ASKED QUESTIONS"
          title="Clear answers before kickoff."
        />
      </div>

      <div id="contact" data-webild-section="ContactUnderlineForm" data-webild-section-id="ContactUnderlineForm-1" data-section="contact" className="relative z-[45]">
        <ContactUnderlineForm
          title="Start your Kyzyne project."
        />
      </div>
    </>
  );
}
