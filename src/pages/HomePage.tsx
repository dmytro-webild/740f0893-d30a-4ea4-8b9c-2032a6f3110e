import HeroShapeSplit from "@/components/sections/hero/HeroShapeSplit";
import GalleryWordPanels from "@/components/sections/gallery/GalleryWordPanels";
import AboutStatementBand from "@/components/sections/about/AboutStatementBand";
import PricingScopeColumns from "@/components/sections/pricing/PricingScopeColumns";
import ProcessBentoPanels from "@/components/sections/features/ProcessBentoPanels";
import FaqHairlineIndex from "@/components/sections/faq/FaqHairlineIndex";
import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import LoaderWordmarkHandoff from "@/components/loaders/LoaderWordmarkHandoff";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";

export default function HomePage() {
  return (
    <>
      <ParticleDriftStage variant="orbit" />

      <div id="hero" data-webild-section="HeroShapeSplit" data-webild-section-id="HeroShapeSplit-1" data-section="hero" className="relative z-[45]">
        <LoaderWordmarkHandoff brand="KYZYNE" />
        <HeroShapeSplit
          tag="KYZYNE STUDIO — SOUTH FLORIDA"
          title="Make it easier for customers to request a quote."
          description="Custom websites built for local service businesses and high-growth brands. Turn online interest into direct-to-founder inquiries with zero agency bloat."
          primaryButton={{
            text: "Request a Quote",
            href: "#contact"
          }}
          secondaryButton={{
            text: "See a working demo",
            href: "#gallery"
          }}
          scrollLabel="Scroll to explore"
          introDelay={0}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryWordPanels" data-webild-section-id="GalleryWordPanels-1" data-section="gallery" className="relative z-[45]" data-scene>
        <GalleryWordPanels
          label="FLAGSHIP WORK"
          title="Concept Builds"
        />
      </div>

      <div id="about" data-webild-section="AboutStatementBand" data-webild-section-id="AboutStatementBand-1" data-section="about" className="relative z-[45]">
        <AboutStatementBand
          tag="FOUNDER-LED STUDIO"
          title="Direct collaboration with founder Jakai Flagg. Zero agency layers."
          description="Based in South Florida and serving ambitious local businesses nationwide. We engineer high-converting digital flagships that turn passive visitors into loyal clients."
          button={{
            text: "Our process",
            href: "#process"
          }}
          visionTag="CORE PHILOSOPHY"
          items={[
            { title: "PRECISION" },
            { title: "PRESENCE" },
            { title: "CONVERSION" },
            { title: "SYSTEMS" }
          ]}
          line="✦ Precision becoming presence."
        />
      </div>

      <div id="services" data-webild-section="PricingScopeColumns" data-webild-section-id="PricingScopeColumns-1" data-section="services" className="relative z-[45]">
        <PricingScopeColumns
          tag="TIERED INVESTMENT SCOPE"
          title="Transparent scope. Direct investment."
          description="No bloated agency retainers. Every build includes direct founder engineering and responsive optimization. You own your domain. Your proposal lists the files and accounts included in your handoff and any hosting requirements."
        />
      </div>

      <div id="process" data-webild-section="ProcessBentoPanels" data-webild-section-id="ProcessBentoPanels-1" data-section="process" className="relative z-[45]">
        <ProcessBentoPanels
          tag="THE FOUR-STEP METHODOLOGY"
          title="Our Process."
          description="A deliberate, founder-guided journey from strategy to live digital flagship."
        />
      </div>

      <div id="faq" data-webild-section="FaqHairlineIndex" data-webild-section-id="FaqHairlineIndex-1" data-section="faq" className="relative z-[45]">
        <FaqHairlineIndex
          tag="FREQUENTLY ASKED QUESTIONS"
          title="Clear answers before kickoff."
        />
      </div>

      <div id="contact" data-webild-section="ContactUnderlineForm" data-webild-section-id="ContactUnderlineForm-1" data-section="contact" className="relative z-[45]">
        <ContactUnderlineForm
          tag="DIRECT FOUNDER INQUIRY"
          title="Request a quote for your project."
        />
      </div>
    </>
  );
}
