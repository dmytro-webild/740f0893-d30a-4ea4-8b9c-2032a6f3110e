import { Outlet } from "react-router-dom";
import MorphingDockMenu from "@/components/showcase/MorphingDockMenu";
import FooterWordmarkLanding from "@/components/sections/footer/FooterWordmarkLanding";
import VelocityCursor from "@/components/library/osmo/cursor/VelocityCursor";
import LightThreadsAccent from "@/components/kit/LightThreadsAccent";

export default function Layout() {
  return (
    <div
      className="relative isolate min-h-svh flex flex-col bg-background text-foreground"
      data-button="default"
      data-card="filled"
      data-pattern="none"
    >
      <VelocityCursor />
      <LightThreadsAccent />

      <div data-webild-section="Header">
        <MorphingDockMenu
          brand="Kyzyne"
          homeHref="#hero"
          links={[
            { name: "Work", href: "#gallery" },
            { name: "Approach", href: "#about" },
            { name: "Services", href: "#services" },
            { name: "Process", href: "#process" },
            { name: "Contact", href: "#contact" },
          ]}
          cta={{ text: "Request a Quote", href: "#contact" }}
        />
      </div>

      <main className="relative z-10 flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>

      <div data-webild-section="Footer" data-section="footer" className="relative z-[45]">
        <FooterWordmarkLanding
          brand="KYZYNE"
          links={[
            {
              text: "Privacy Policy",
              href: "#privacy",
              action: "privacy",
            },
            {
              text: "Terms of Service",
              href: "#terms",
              action: "terms",
            },
            {
              text: "Request a Quote",
              href: "#contact",
            },
          ]}
          tagline="Precision becoming presence."
          copyright="© 2026 Kyzyne Studio. All rights reserved."
        />
      </div>
    </div>
  );
}
