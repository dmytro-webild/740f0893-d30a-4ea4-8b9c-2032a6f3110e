import HeroShapeSplit from "@/components/sections/hero/HeroShapeSplit";
import GalleryWordPanels from "@/components/sections/gallery/GalleryWordPanels";
import AboutStatementBand from "@/components/sections/about/AboutStatementBand";
import PricingScopeColumns from "@/components/sections/pricing/PricingScopeColumns";
import ProcessBentoPanels from "@/components/sections/features/ProcessBentoPanels";
import FaqHairlineIndex from "@/components/sections/faq/FaqHairlineIndex";
import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import LoaderWordmarkHandoff from "@/components/loaders/LoaderWordmarkHandoff";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import SkewMarqueeCta from "@/components/library/scenes/cta/SkewMarqueeCta";

export default function HomePage() {
  return (
    <>
      <ParticleDriftStage variant="orbit" />

      <div id="hero" data-webild-section="HeroShapeSplit" data-webild-section-id="HeroShapeSplit-1" data-section="hero" className="relative z-[45] scroll-mt-24">
        <LoaderWordmarkHandoff brand="KYZYNE" />
        <HeroShapeSplit
          tag="KYZYNE STUDIO — SOUTH FLORIDA"
          title="Make it easier for customers to request a quote."
          description="A founder-led South Florida digital-growth studio helping service businesses nationwide connect custom websites, search visibility, customer relationships, and marketing—built to earn trust and capture clearer inquiries."
          primaryButton={{
            text: "Request a Quote",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Explore Demo",
            href: "#gallery"
          }}
          tertiaryButton={{
            text: "Request a Consultation",
            href: "#contact"
          }}
          scrollLabel="Scroll to explore"
          introDelay={0}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryWordPanels" data-webild-section-id="GalleryWordPanels-1" data-section="gallery" className="relative z-[45] scroll-mt-24" data-scene>
        <GalleryWordPanels
          label="CONCEPT SHOWCASE"
          title="Concept Builds"
        />
      </div>

      <div data-section="marquee-band" className="relative z-[40] overflow-x-clip">
        <SkewMarqueeCta
          text="WEBSITE CREATION · SEO · CRM · MARKETING CAMPAIGNS"
          speed={1.35}
          secondSpeed={0.82}
          scrollBoost={0.7}
          firstBand={{ background: "#64CFFF", text: "#0E1114" }}
          secondBand={{ background: "#14171A", text: "#F4F2EE" }}
          className="py-7 md:py-11"
        />
      </div>

      <div id="about" data-webild-section="AboutStatementBand" data-webild-section-id="AboutStatementBand-1" data-section="about" className="relative z-[45] scroll-mt-24">
        <AboutStatementBand
          tag="DIGITAL-GROWTH STUDIO"
          title="Direct collaboration with founder Jakai Flagg. Built to connect the whole inquiry path."
          description="Based in South Florida and helping service businesses nationwide. Instead of handing you an isolated website, Kyzyne connects websites, search visibility, customer relationships, and marketing around one practical goal: clearer, better-fit inquiries."
          button={{
            text: "Request a Consultation",
            href: "#contact"
          }}
          visionTag="CONNECTED FOCUS"
          items={[
            { title: "WEBSITES" },
            { title: "SEO" },
            { title: "CRM FOLLOW-UP" },
            { title: "MARKETING" }
          ]}
          line="✦ Precision becoming presence."
        />
      </div>

      <div id="services" data-webild-section="PricingScopeColumns" data-webild-section-id="PricingScopeColumns-1" data-section="services" className="relative z-[45] scroll-mt-24">
        <PricingScopeColumns
          tag="WEBSITE PACKAGES & SCOPE"
          title="Transparent scope. Direct investment."
          description="No bloated agency retainers. Every build includes direct founder collaboration and mobile-first optimization. You own your domain. Your proposal lists the files and accounts included in your handoff and any hosting requirements."
        />
      </div>

      <div id="process" data-webild-section="ProcessBentoPanels" data-webild-section-id="ProcessBentoPanels-1" data-section="process" className="relative z-[45] scroll-mt-24">
        <ProcessBentoPanels
          tag="HOW WE WORK"
          title="Our Process."
          description="A clear, founder-guided path from discovery and written scope to launch, handoff, and optional ongoing care."
        />
      </div>

      <div id="faq" data-webild-section="FaqHairlineIndex" data-webild-section-id="FaqHairlineIndex-1" data-section="faq" className="relative z-[45] scroll-mt-24">
        <FaqHairlineIndex
          tag="FREQUENTLY ASKED QUESTIONS"
          title="Clear answers before kickoff."
        />
      </div>

      <div id="contact" data-webild-section="ContactUnderlineForm" data-webild-section-id="ContactUnderlineForm-1" data-section="contact" className="relative z-[45] scroll-mt-24">
        <ContactUnderlineForm
          tag="DIRECT FOUNDER INQUIRY"
          title="Request a quote or consultation."
        />
      </div>
    </>
  );
}
