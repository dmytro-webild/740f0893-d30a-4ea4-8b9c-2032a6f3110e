import { Outlet } from "react-router-dom";
import NavbarMenuPill from "@/components/navbars/NavbarMenuPill";
import FooterWordmarkLanding from "@/components/sections/footer/FooterWordmarkLanding";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <div data-webild-section="Header">
        <NavbarMenuPill
          brand="Kyzyne"
          navItems={[
            {
              name: "Work",
              href: "#gallery"
            },
            {
              name: "Approach",
              href: "#about"
            },
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Process",
              href: "#process"
            },
            {
              name: "Contact",
              href: "#contact"
            }
          ]}
          contact={{
            text: "Kyzyne.studio@gmail.com",
            href: "mailto:Kyzyne.studio@gmail.com"
          }}
        />
      </div>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <div data-webild-section="Footer" data-section="footer" className="relative z-[45]">
        <FooterWordmarkLanding
          brand="KYZYNE"
          links={[
            {
              text: "Privacy Policy",
              href: "#privacy",
              action: "privacy"
            },
            {
              text: "Terms of Service",
              href: "#terms",
              action: "terms"
            },
            {
              text: "Request a Quote",
              href: "#contact"
            }
          ]}
          tagline="Precision becoming presence."
          copyright="© 2026 Kyzyne Studio. All rights reserved."
        />
      </div>
    </div>
  );
}
