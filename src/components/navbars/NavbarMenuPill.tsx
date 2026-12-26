"use client";

import { useRef, useState } from "react";
import useMenuDialog from "@/components/kit/useMenuDialog";

type NavItem = { name: string; href: string };

type NavbarMenuPillProps = {
  brand?: string;
  logoSrc?: string;
  mark?: string;
  navItems?: NavItem[];
  contact?: { text: string; href: string };
  menuText?: string;
  closeText?: string;
  className?: string;
};

const DEFAULT_NAV: NavItem[] = [
  { name: "Work", href: "#gallery" },
  { name: "Approach", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Process", href: "#process" },
  { name: "Contact", href: "#contact" },
];

export default function NavbarMenuPill({
  brand = "KYZYNE",
  logoSrc,
  navItems = DEFAULT_NAV,
  contact = { text: "Kyzyne.studio@gmail.com", href: "mailto:Kyzyne.studio@gmail.com" },
  menuText = "Menu",
  closeText = "Close",
  className,
}: NavbarMenuPillProps) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  useMenuDialog(open, panelRef, () => setOpen(false));

  return (
    <header className={`fixed left-1/2 top-3.5 z-50 w-[min(48rem,100%-2*var(--gutter))] -translate-x-1/2 ${className ?? ""}`}>
      <div ref={panelRef} className="relative border border-border bg-[color-mix(in_srgb,var(--background)_72%,transparent)] text-foreground backdrop-blur-[14px]">
        <div className="flex h-[2.875rem] items-center justify-between gap-4 py-[7px] pl-4 pr-[7px]">
          <a href="#" className="flex items-center gap-2.5 text-[length:var(--text-body)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground">
            {logoSrc ? (
              <img src={logoSrc} alt="" className="size-[18px] object-contain" />
            ) : (
              <svg viewBox="0 0 18 18" aria-hidden="true" className="size-[18px]">
                <g fill="currentColor">
                  <circle cx="9" cy="2.2" r="1.3" />
                  <circle cx="15.8" cy="9" r="1.3" />
                  <circle cx="9" cy="15.8" r="1.3" />
                  <circle cx="2.2" cy="9" r="1.3" />
                  <circle cx="13.8" cy="4.2" r=".9" />
                  <circle cx="13.8" cy="13.8" r=".9" />
                  <circle cx="4.2" cy="13.8" r=".9" />
                  <circle cx="4.2" cy="4.2" r=".9" />
                  <circle cx="9" cy="9" r="1.6" />
                </g>
              </svg>
            )}
            <p className="whitespace-nowrap font-mono text-[length:var(--text-small)] tracking-[0.04em] uppercase font-bold">{brand}</p>
          </a>
          <nav aria-label="Main" className="hidden items-center gap-[1.25rem] lg:flex">
            {navItems.map((item) => (
              <a key={item.href + item.name} href={item.href} className="whitespace-nowrap font-mono text-[length:var(--text-label)] uppercase tracking-[0.02em] text-muted-foreground transition-colors duration-300 hover:text-foreground focus-visible:text-foreground focus-visible:outline-none">
                {item.name}
              </a>
            ))}
          </nav>
          <div className="flex h-full items-center gap-1.5">
            <a
              href="#contact"
              className="btn-primary hidden h-full min-h-0 items-center justify-center gap-2 px-4 font-mono text-[length:var(--text-label)] uppercase font-bold text-primary-foreground bg-primary rounded-full transition-all duration-200 hover:opacity-90 lg:flex"
            >
              <span className="btn-label">Request a Quote</span>
            </a>
            <button
              type="button"
              aria-label={open ? closeText : menuText}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="relative flex aspect-square h-full items-center justify-center shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--foreground)_40%,transparent)] lg:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              <div aria-hidden="true" className={`absolute h-px w-3.5 bg-current transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[3px]"}`} />
              <div aria-hidden="true" className={`absolute h-px w-3.5 bg-current transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[3px]"}`} />
            </button>
          </div>
        </div>
        <div className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out)] lg:absolute lg:right-[-1px] lg:top-full lg:mt-[7px] lg:w-[22rem] lg:bg-background lg:border lg:border-border lg:backdrop-blur-[14px] ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`} inert={!open}>
          <div className="overflow-hidden">
            <nav aria-label="Mobile" className="flex flex-col border-t border-border px-4 pb-4 pt-2">
              {navItems.map((item) => (
                <a key={item.href + item.name} href={item.href} onClick={() => setOpen(false)} className="border-b border-border py-3.5 font-mono text-[length:var(--text-small)] uppercase tracking-wider text-foreground hover:text-muted-foreground">
                  {item.name}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="btn-primary mt-4 w-full justify-center text-center font-mono text-xs uppercase py-3 rounded-full bg-primary text-primary-foreground font-bold block"
              >
                <span className="btn-label">Request a Quote</span>
              </a>
              {contact && (
                <a href={contact.href} onClick={() => setOpen(false)} className="mt-2 block text-center font-mono text-xs text-muted-foreground hover:text-foreground py-2">
                  {contact.text}
                </a>
              )}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
