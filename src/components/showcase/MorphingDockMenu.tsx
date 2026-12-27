"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import useMenuDialog from "@/components/kit/useMenuDialog";
import DotArrowFillButton from "@/components/showcase/DotArrowFillButton";

gsap.registerPlugin(CustomEase);

type NavLink = { name: string; href: string };

type MorphingDockMenuProps = {
  brand?: string;
  logoSrc?: string;
  logoAlt?: string;
  homeHref?: string;
  links?: NavLink[];
  cta?: { text: string; href: string };
  openLabel?: string;
  closeLabel?: string;
  ariaLabel?: string;
  className?: string;
};

const PANEL_OPEN_STOPS: [number, number][] = [
  [0, 0],
  [0.0105, 0.005],
  [0.021, 0.02],
  [0.047, 0.081],
  [0.157, 0.467],
  [0.189, 0.563],
  [0.221, 0.645],
  [0.253, 0.717],
  [0.285, 0.778],
  [0.32, 0.829],
  [0.358, 0.872],
  [0.401, 0.909],
  [0.449, 0.938],
  [0.503, 0.961],
  [0.565, 0.977],
  [0.636, 0.987],
  [0.723, 0.994],
  [1, 1],
];

const panelOpenEase = (progress: number) => {
  const p = Math.min(Math.max(progress, 0), 1);
  for (let i = 1; i < PANEL_OPEN_STOPS.length; i += 1) {
    const [endP, endV] = PANEL_OPEN_STOPS[i];
    if (p > endP) continue;
    const [startP, startV] = PANEL_OPEN_STOPS[i - 1];
    return startV + ((endV - startV) * (p - startP)) / (endP - startP);
  }
  return 1;
};

const DEFAULT_LINKS: NavLink[] = [
  { name: "Work", href: "#gallery" },
  { name: "Approach", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Process", href: "#process" },
  { name: "Contact", href: "#contact" },
];

export default function MorphingDockMenu({
  brand = "Kyzyne",
  logoSrc,
  logoAlt = "Kyzyne mark",
  homeHref = "#hero",
  links = DEFAULT_LINKS,
  cta = { text: "Request a Quote", href: "#contact" },
  openLabel = "Menu",
  closeLabel = "Close",
  ariaLabel = "Primary navigation",
  className = "",
}: MorphingDockMenuProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState<string>("");
  const rootRef = useRef<HTMLDivElement>(null);
  const dockRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const ctrlRef = useRef<{ open: () => void; close: () => void; toggle: () => void }>({
    open: () => {},
    close: () => {},
    toggle: () => {},
  });

  useMenuDialog(open, dockRef, () => ctrlRef.current.close(), false);

  // Subtle compact scroll morph + active section highlight
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sectionIds = links
      .map((l) => (l.href.startsWith("#") ? l.href.slice(1) : ""))
      .filter(Boolean);
    const els = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);

    if (!els.length) {
      return () => window.removeEventListener("scroll", onScroll);
    }

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveHash(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] },
    );
    els.forEach((el) => io.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, [links]);

  // GSAP morphing panel timeline for mobile / drawer menu
  useEffect(() => {
    const root = rootRef.current;
    const panel = panelRef.current;
    const surface = surfaceRef.current;
    const content = contentRef.current;
    const divider = dividerRef.current;
    const track = trackRef.current;
    if (!root || !panel || !surface || !content || !divider || !track) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pageLinks = gsap.utils.toArray<HTMLElement>("[data-dock-link]", root);
    const animated = [surface, content, divider, track, ...pageLinks];
    const panelCloseEase = CustomEase.create("kyzyne-dock-close", "0.645,0.045,0.355,1");
    const contentFadeEase = CustomEase.create("kyzyne-dock-content", "0.25,0.46,0.45,0.94");
    const linkEase = CustomEase.create("kyzyne-dock-link", "0.19,1,0.22,1");
    let activeTimeline: gsap.core.Timeline | null = null;
    let isOpen = false;

    const getBarHeight = () => {
      const h = parseFloat(getComputedStyle(root).getPropertyValue("--dock-bar-h"));
      return Number.isFinite(h) && h > 0 ? h : 54;
    };

    const getPanelHeight = () => {
      return panel.scrollHeight || 390;
    };

    const setClosedVisuals = () => {
      gsap.set(surface, { height: 0, autoAlpha: 0 });
      gsap.set(content, { autoAlpha: 0 });
      gsap.set(pageLinks, { yPercent: 105 });
      gsap.set(divider, { scaleX: 0, transformOrigin: "left center" });
      gsap.set(track, { y: 0 });
    };

    const openMenu = () => {
      if (isOpen) return;
      isOpen = true;
      setOpen(true);
      activeTimeline?.kill();
      const targetH = Math.max(getBarHeight(), getPanelHeight());
      const tl = gsap.timeline({ defaults: { overwrite: "auto" } });
      tl.set(surface, { autoAlpha: 1 }, 0);
      tl.to(surface, { height: targetH, duration: reduce ? 0.01 : 0.52, ease: panelOpenEase }, 0);
      tl.to(track, { y: "-1em", duration: reduce ? 0.01 : 0.45, ease: linkEase }, 0);
      tl.set(content, { autoAlpha: 1 }, reduce ? 0 : 0.08);
      tl.to(
        pageLinks,
        { yPercent: 0, duration: reduce ? 0.01 : 0.65, ease: linkEase, stagger: reduce ? 0 : 0.045 },
        reduce ? 0 : 0.14,
      );
      tl.to(divider, { scaleX: 1, duration: reduce ? 0.01 : 0.7, ease: panelOpenEase }, reduce ? 0 : 0.18);
      activeTimeline = tl;
    };

    const closeMenu = () => {
      if (!isOpen) return;
      isOpen = false;
      setOpen(false);
      activeTimeline?.kill();
      const tl = gsap.timeline({ defaults: { overwrite: "auto" } });
      tl.to(content, { autoAlpha: 0, duration: reduce ? 0.01 : 0.2, ease: contentFadeEase }, 0);
      tl.to(track, { y: 0, duration: reduce ? 0.01 : 0.35, ease: linkEase }, 0);
      tl.to(surface, { height: 0, duration: reduce ? 0.01 : 0.38, ease: panelCloseEase }, reduce ? 0 : 0.04);
      tl.set(surface, { autoAlpha: 0 });
      tl.set(pageLinks, { yPercent: 105 });
      tl.set(divider, { scaleX: 0 });
      activeTimeline = tl;
    };

    ctrlRef.current = {
      open: openMenu,
      close: closeMenu,
      toggle: () => (isOpen ? closeMenu() : openMenu()),
    };

    setClosedVisuals();

    return () => {
      activeTimeline?.kill();
      gsap.killTweensOf(animated);
      gsap.set(animated, { clearProps: "all" });
      ctrlRef.current = { open: () => {}, close: () => {}, toggle: () => {} };
    };
  }, []);

  const handleLinkClick = (href: string) => {
    ctrlRef.current.close();
    if (href.startsWith("#")) {
      const target = document.getElementById(href.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <div
      ref={rootRef}
      data-open={open}
      className={`group/dock pointer-events-none fixed inset-x-0 top-0 z-[70] text-foreground [--dock-bar-h:56px] ${className}`}
    >
      {/* Click-outside backdrop when drawer is open */}
      <button
        type="button"
        tabIndex={-1}
        aria-label="Close navigation menu"
        onClick={() => ctrlRef.current.close()}
        className="invisible pointer-events-none fixed inset-0 z-[1] cursor-default bg-background/55 backdrop-blur-[2px] transition-opacity duration-300 opacity-0 group-data-[open=true]/dock:visible group-data-[open=true]/dock:pointer-events-auto group-data-[open=true]/dock:opacity-100"
      />

      <header className="relative z-[2] mx-auto flex w-full justify-center px-3 pt-3 sm:px-6 sm:pt-4">
        <nav
          ref={dockRef}
          aria-label={ariaLabel}
          className={`pointer-events-auto relative flex flex-col w-full transition-[max-width,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none rounded-[1.75rem] border backdrop-blur-[18px] ${
            scrolled || open
              ? "max-w-[58rem] border-foreground/20 bg-[color-mix(in_srgb,var(--background)_88%,transparent)] shadow-[0_18px_48px_-18px_rgba(0,0,0,0.85)]"
              : "max-w-[74rem] border-border/80 bg-[color-mix(in_srgb,var(--background)_72%,transparent)] shadow-[0_8px_28px_-16px_rgba(0,0,0,0.65)]"
          }`}
        >
          {/* Top Compact Dock Row */}
          <div className="flex h-[var(--dock-bar-h)] items-center justify-between gap-3 px-4 sm:px-5">
            {/* Brand Logo + K/Orbit Mark */}
            <a
              href={homeHref}
              onClick={(e) => {
                if (homeHref.startsWith("#")) {
                  e.preventDefault();
                  handleLinkClick(homeHref);
                }
              }}
              className="group/brand inline-flex shrink-0 items-center gap-2.5 text-foreground no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-full pr-2"
            >
              {logoSrc ? (
                <img src={logoSrc} alt={logoAlt} className="h-5 w-auto object-contain" />
              ) : (
                <span
                  aria-hidden="true"
                  className="relative grid size-7 place-items-center rounded-full border border-foreground/20 bg-foreground/[0.06] transition-transform duration-300 group-hover/brand:scale-105"
                >
                  <svg viewBox="0 0 24 24" className="size-4" fill="none">
                    <ellipse
                      cx="12"
                      cy="12"
                      rx="9.5"
                      ry="4.2"
                      transform="rotate(-26 12 12)"
                      stroke="var(--accent)"
                      strokeWidth="1.25"
                      strokeOpacity="0.85"
                    />
                    <path
                      d="M9.2 6.8V17.2M15.4 7.5L10 12.1L15.6 16.7"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              )}
              <span className="font-heading text-[15px] font-medium tracking-[-0.015em] text-foreground">
                {brand}
              </span>
            </a>

            {/* Desktop Inline Dock Links */}
            <ul className="hidden lg:flex items-center gap-1 rounded-full border border-border/60 bg-foreground/[0.03] p-1">
              {links.map((item) => {
                const isActive = activeHash === item.href;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        if (item.href.startsWith("#")) {
                          e.preventDefault();
                          handleLinkClick(item.href);
                        }
                      }}
                      className={`inline-flex h-8 items-center rounded-full px-3.5 font-mono text-[11px] uppercase tracking-[0.06em] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                        isActive
                          ? "bg-foreground/12 text-foreground shadow-[inset_0_0_0_1px_rgba(255,255,255,0.14)]"
                          : "text-muted-foreground hover:bg-foreground/[0.07] hover:text-foreground"
                      }`}
                    >
                      {item.name}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Desktop Quote CTA + Mobile Morph Trigger */}
            <div className="flex shrink-0 items-center gap-2">
              <div className="hidden sm:block">
                <DotArrowFillButton
                  text={cta.text}
                  href={cta.href}
                  size="sm"
                  onClick={(e) => {
                    if (cta.href.startsWith("#")) {
                      e.preventDefault();
                      handleLinkClick(cta.href);
                    }
                  }}
                />
              </div>

              <button
                ref={toggleRef}
                type="button"
                aria-label={open ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={open}
                aria-controls="kyzyne-morphing-dock-panel"
                onClick={() => ctrlRef.current.toggle()}
                className="lg:hidden grid h-10 cursor-pointer place-items-center rounded-full border border-foreground/20 bg-foreground px-4 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-background transition-colors duration-200 hover:bg-foreground/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <span aria-hidden="true" className="block h-[1em] overflow-hidden leading-none">
                  <span ref={trackRef} className="flex flex-col will-change-transform">
                    <span className="block h-[1em] flex-none basis-[1em]">{openLabel}</span>
                    <span className="block h-[1em] flex-none basis-[1em]">{closeLabel}</span>
                  </span>
                </span>
              </button>
            </div>
          </div>

          {/* Mobile / Tablet Morphing Panel */}
          <div
            ref={surfaceRef}
            id="kyzyne-morphing-dock-panel"
            aria-hidden={!open}
            inert={!open}
            className="overflow-hidden lg:hidden will-change-[height]"
          >
            <div ref={panelRef}>
              <div
                ref={contentRef}
                className="px-5 pb-6 pt-3 opacity-0"
              >
                <div
                  ref={dividerRef}
                  aria-hidden="true"
                  className="mb-4 block h-px w-full origin-left bg-border"
                />
                <ul className="m-0 flex list-none flex-col gap-1 p-0 text-[1.75rem] font-light leading-[1.25] [&:has(a:focus-visible)_a:not(:focus-visible)_span]:opacity-[0.35] [&:has(a:hover)_a:not(:hover)_span]:opacity-[0.35]">
                  {links.map((item) => (
                    <li key={item.href} className="overflow-hidden">
                      <a
                        data-dock-link
                        href={item.href}
                        onClick={(e) => {
                          if (item.href.startsWith("#")) {
                            e.preventDefault();
                            handleLinkClick(item.href);
                          }
                        }}
                        className="group/w relative inline-flex items-center py-1 text-foreground no-underline before:absolute before:left-0 before:top-1/2 before:h-0.5 before:w-[0.45em] before:origin-left before:-translate-y-1/2 before:scale-x-0 before:bg-accent before:transition-transform before:duration-300 before:content-[''] hover:before:scale-x-100 focus-visible:before:scale-x-100 focus-visible:outline-none"
                      >
                        <span className="block font-heading transition-[transform,opacity] duration-300 group-hover/w:translate-x-[0.7em] group-focus-visible/w:translate-x-[0.7em]">
                          {item.name}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-col gap-3 border-t border-border pt-4">
                  <DotArrowFillButton
                    text={cta.text}
                    href={cta.href}
                    className="w-full"
                    onClick={(e) => {
                      if (cta.href.startsWith("#")) {
                        e.preventDefault();
                        handleLinkClick(cta.href);
                      }
                    }}
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.05em] text-muted-foreground">
                    <span>South Florida · Nationwide</span>
                    <a
                      href="tel:2408020625"
                      className="text-foreground hover:text-accent transition-colors"
                    >
                      240-802-0625
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </nav>
      </header>
    </div>
  );
}
