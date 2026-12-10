import HeroShapeSplit from "@/components/sections/hero/HeroShapeSplit";
import GalleryWordPanels from "@/components/sections/gallery/GalleryWordPanels";
import AboutStatementBand from "@/components/sections/about/AboutStatementBand";
import ServicesGhostList from "@/components/sections/features/ServicesGhostList";
import CtaFloatingScreens from "@/components/sections/statement/CtaFloatingScreens";
import PricingScopeColumns from "@/components/sections/pricing/PricingScopeColumns";
import ProcessBentoPanels from "@/components/sections/features/ProcessBentoPanels";
import FaqHairlineIndex from "@/components/sections/faq/FaqHairlineIndex";
import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import ModelStage from "@/components/kit/ModelStage";
import LoaderWordmarkHandoff from "@/components/loaders/LoaderWordmarkHandoff";

export default function HomePage() {
  return (
    <>
      <ModelStage
        shape="arcs"
        fixed={{
          sm: {
            y: 0.8,
            scale: 0.7
          },
          scroll: {
            rotate: 540,
            tilt: 14,
            scale: 0.08,
            x: 0.05
          }
        }}
        dpr={{
          lg: 1.5,
          sm: 1.25
        }}
      />

      <LoaderWordmarkHandoff
        brand="KYZYNE"
      />

      <div id="hero" data-webild-section="HeroShapeSplit" data-webild-section-id="HeroShapeSplit-1" data-section="hero" className="relative z-[45]">
        <HeroShapeSplit
          tag="DESIGN STUDIO"
          title="Make your business impossible to ignore."
          description="Distinctive websites for ambitious local businesses, built directly with the founder."
          primaryButton={{
            text: "Book a Call",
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
          label="01 / Selected Work"
          title="Flagship Digital Experiences"
          items={[
            {
              title: "BLVCK",
              category: "Luxury Grooming",
              description: "Editorial booking platform and brand system built for high-end Miami male grooming lounge.",
              imageSrc: "https://img.b2bpic.net/free-photo/laptop-computer-mouse-glasses-white-table-night-top-view_169016-51634.jpg",
              imageAlt: "laptop mouse and glasses on table"
            },
            {
              title: "FORGE",
              category: "Athletic Club",
              description: "High-contrast membership showcase and digital identity for elite athletic training facility.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-sporty-woman-run-machine-gym_169016-57245.jpg",
              imageAlt: "Young sporty woman run on machine in the gym"
            },
            {
              title: "LUMEN",
              category: "Modern Lighting",
              description: "Cinematic digital showroom with immersive product highlights for architectural illumination.",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-laptop-keyboard-colorful-neon-illumination-backlit-keyboard_169016-29668.jpg",
              imageAlt: "Close up of laptop keyboard colorful neon illumination backlit keyboard"
            },
            {
              title: "AURA",
              category: "Fashion House",
              description: "Architectural web experience and seasonal digital catalogue for independent luxury label.",
              imageSrc: "https://img.b2bpic.net/free-photo/silhouette-businesspeople-rushing-work_1098-619.jpg",
              imageAlt: "Silhouette of businesspeople rushing to work"
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementBand" data-webild-section-id="AboutStatementBand-1" data-section="about" className="relative z-[45]">
        <AboutStatementBand
          tag="01 / PORTFOLIO"
          title="Different businesses. Distinct digital worlds."
          description="Hand-crafted bespoke digital platforms designed to elevate ambitious brands and scale presence nationwide."
          button={{
            text: "Our process",
            href: "#process"
          }}
          visionTag="02 / PILLARS"
          items={[
            {
              title: "PRECISION"
            },
            {
              title: "PRESENCE"
            },
            {
              title: "SYSTEMS"
            }
          ]}
          line="✦ Precision becoming presence."
        />
      </div>

      <div id="services" data-webild-section="ServicesGhostList" data-webild-section-id="ServicesGhostList-1" data-section="services" className="relative z-[45]">
        <ServicesGhostList
          tag="03 / Design Systems"
          items={[
            {
              title: "Typography",
              description: "Calculated type scales, fluid leading, and expressive editorial font pairing."
            },
            {
              title: "Grid Systems",
              description: "Asymmetrical spatial architectures built for flexible multi-device viewports."
            },
            {
              title: "Interaction",
              description: "Purposeful motion and atmospheric scroll mechanics that feel fluid and natural."
            },
            {
              title: "Performance",
              description: "Clean code structure ensuring rapid load times and impeccable responsiveness."
            },
            {
              title: "Design Tokens",
              description: "Standardized color rules, spatial variables, and component design standards.",
              button: {
                text: "Explore process",
                href: "#process"
              }
            }
          ]}
          description="Custom frameworks engineered for scale, speed, and visual impact."
        />
      </div>

      <div id="cta" data-webild-section="CtaFloatingScreens" data-webild-section-id="CtaFloatingScreens-1" data-section="cta" className="relative z-[45]">
        <CtaFloatingScreens
          tag="Core Offerings"
          title="Select your studio package."
          word="KYZYNE"
          primaryButton={{
            text: "Book a Call",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Explore Work",
            href: "#about"
          }}
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-desk-concept-arrangement_23-2148279730.jpg",
              imageAlt: "Top view desk concept arrangement "
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/young-woman-working-animation-studio_23-2149208026.jpg",
              imageAlt: "Young woman working in an animation studio"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-woman-working-late-night_23-2150170716.jpg",
              imageAlt: "Medium shot woman working late at night"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-portrait-smiling-businessman_171337-174.jpg",
              imageAlt: "Close up portrait of a smiling businessman"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/modern-urban-gym_23-2151918014.jpg",
              imageAlt: "Modern and urban gym"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/handsome-businessman-suit-headphones-with-microphone-looking-camera-happy-positive-pointing-with-index-fingers-up-standing-white-background_141793-53902.jpg",
              imageAlt: "Handsome businessman in suit and headphones with a microphone looking at camera happy and positive pointing with index fingers up standing over white background"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingScopeColumns" data-webild-section-id="PricingScopeColumns-1" data-section="pricing" className="relative z-[45]">
        <PricingScopeColumns
          tag="Investment Tiers"
          title="Clear scope. Fixed investment."
          description="Direct founder collaboration with upfront scope and clear deliverable timelines for ambitious local businesses."
          items={[
            {
              title: "Essential",
              description: "A focused web presence designed for high impact.",
              price: "$4,500",
              period: "USD / Starting at",
              specs: [
                {
                  label: "Scope",
                  value: "Up to 5 custom pages"
                },
                {
                  label: "Timeline",
                  value: "2 to 3 weeks build"
                },
                {
                  label: "Motion",
                  value: "Fluid interaction design"
                },
                {
                  label: "Delivery",
                  value: "Strategy, design & code"
                }
              ],
              button: {
                text: "Start Project",
                href: "#contact"
              }
            },
            {
              title: "Signature",
              description: "Complete brand experience with bespoke motion.",
              price: "$8,500",
              period: "USD / Starting at",
              specs: [
                {
                  label: "Scope",
                  value: "Up to 10 custom pages"
                },
                {
                  label: "Timeline",
                  value: "4 to 5 weeks build"
                },
                {
                  label: "Motion",
                  value: "Advanced 3D & WebGL"
                },
                {
                  label: "Delivery",
                  value: "Full design system"
                }
              ],
              button: {
                text: "Start Project",
                href: "#contact"
              }
            },
            {
              title: "Flagship",
              description: "Uncompromising digital presence for market leaders.",
              price: "$14,500",
              period: "USD / Starting at",
              specs: [
                {
                  label: "Scope",
                  value: "Bespoke full architecture"
                },
                {
                  label: "Timeline",
                  value: "6 to 8 weeks build"
                },
                {
                  label: "Motion",
                  value: "Cinematic art direction"
                },
                {
                  label: "Delivery",
                  value: "Complete design studio"
                }
              ],
              button: {
                text: "Start Project",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="ProcessBentoPanels" data-webild-section-id="ProcessBentoPanels-1" data-section="process" className="relative z-[45]">
        <ProcessBentoPanels
          tag="03 / METHODOLOGY"
          title="Our Process"
          description="A deliberate, iterative journey from concept to launch."
          items={[
            {
              title: "Deep Discovery",
              description: "We unpack your positioning, audience requirements, and strategic growth goals."
            },
            {
              title: "Strategic Design",
              description: "We craft custom architectural layouts with cinematic visual rhythm."
            },
            {
              title: "Fluid Execution",
              description: "We build modern, responsive web experiences directly led by the founder."
            },
            {
              title: "Persistent Growth",
              description: "We refine performance and maintain digital precision after launch."
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqHairlineIndex" data-webild-section-id="FaqHairlineIndex-1" data-section="faq" className="relative z-[45]">
        <FaqHairlineIndex
          tag="08 / QUESTIONS"
          title="FAQ"
          items={[
            {
              title: "Where is the studio based?",
              description: "Kyzyne is based in South Florida, partnering with ambitious local businesses and brands nationwide."
            },
            {
              title: "What is the project process?",
              description: "Every build follows five structured phases: discovery, visual strategy, bespoke design, engineering, and launch."
            },
            {
              title: "How long does a build take?",
              description: "Most studio builds take four to eight weeks from kickoff to deployment, depending on custom requirements."
            },
            {
              title: "Who will we work with directly?",
              description: "You collaborate directly with founder Jakai Flagg on every milestone, ensuring total design precision."
            },
            {
              title: "How do we initiate a project?",
              description: "Book a free call through our site, email Kyzyne.studio@gmail.com, or reach us directly at 240-802-0625."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactUnderlineForm" data-webild-section-id="ContactUnderlineForm-1" data-section="contact" className="relative z-[45]">
        <ContactUnderlineForm
          title="Start your Kyzyne project."
          fields={[
            {
              name: "name",
              label: "Your name",
              placeholder: "First and last name",
              required: true
            },
            {
              name: "email",
              label: "Email address",
              type: "email",
              placeholder: "Kyzyne.studio@gmail.com",
              required: true
            },
            {
              name: "phone",
              label: "Phone number",
              type: "tel",
              placeholder: "240-802-0625"
            },
            {
              name: "message",
              label: "Project details",
              type: "textarea",
              placeholder: "Tell us about your goals and timeline",
              required: true
            }
          ]}
          servicesLabel="Project scope"
          services={[
            "Web Design",
            "Development",
            "Brand Strategy",
            "Design Systems"
          ]}
          button={{
            text: "Send message"
          }}
          successText="Message sent to Kyzyne."
          sendingText="Sending message..."
          errorText="Error sending message."
        />
      </div>
    </>
  );
}
