import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";

type LegalAction = "privacy" | "terms";

type Link = { text: string; href: string; action?: LegalAction };

type FooterWordmarkLandingProps = {
  brand?: string;
  mark?: string;
  links?: Link[];
  tagline?: string;
  copyright?: string;
  ariaLabel?: string;
  className?: string;
};

export default function FooterWordmarkLanding({
  brand = "KYZYNE",
  links = [
    { text: "Privacy Policy", href: "#privacy", action: "privacy" },
    { text: "Terms of Service", href: "#terms", action: "terms" },
    { text: "Request a Quote", href: "#contact" },
  ],
  tagline = "Precision becoming presence.",
  copyright = "© 2026 Kyzyne Studio. All rights reserved.",
  ariaLabel,
  className,
}: FooterWordmarkLandingProps) {
  const [activeModal, setActiveModal] = useState<LegalAction | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const scrollYRef = useRef<number>(0);
  const lenis = useLenis();

  const openModal = (action: LegalAction, trigger?: HTMLElement | null) => {
    if (trigger) openerRef.current = trigger;
    setActiveModal(action);
  };

  const closeModal = () => {
    setActiveModal(null);
    if (window.location.hash === "#privacy" || window.location.hash === "#terms") {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    if (openerRef.current?.isConnected) {
      openerRef.current.focus({ preventScroll: true });
    }
    openerRef.current = null;
  };

  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === "#privacy") {
        setActiveModal("privacy");
      } else if (window.location.hash === "#terms") {
        setActiveModal("terms");
      }
    };
    checkHash();
    window.addEventListener("hashchange", checkHash);
    return () => window.removeEventListener("hashchange", checkHash);
  }, []);

  useEffect(() => {
    if (!activeModal) return;

    const currentScroll = window.scrollY || window.pageYOffset || 0;
    scrollYRef.current = currentScroll;
    lenis?.stop();
    const lockScroll = (y: number) => {
      document.body.style.setProperty("position", "fixed");
      document.body.style.setProperty("top", `-${y}px`);
      document.body.style.setProperty("width", "100%");
      document.body.style.setProperty("overflow", "hidden");
    };
    const unlockScroll = (y: number) => {
      if (document.body.style.position !== "fixed") return;
      document.body.style.removeProperty("position");
      document.body.style.removeProperty("top");
      document.body.style.removeProperty("width");
      document.body.style.removeProperty("overflow");
      window.scrollTo(0, y);
      if (lenis) {
        lenis.scrollTo(y, { immediate: true });
        lenis.start();
      }
    };
    lockScroll(currentScroll);

    const timer = window.setTimeout(() => closeButtonRef.current?.focus({ preventScroll: true }), 40);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeModal();
        return;
      }

      if (e.key === "Tab" && modalRef.current) {
        const focusables = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.getClientRects().length > 0);
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const activeEl = document.activeElement as HTMLElement | null;

        if (!activeEl || !modalRef.current.contains(activeEl)) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
          return;
        }

        if (e.shiftKey && (activeEl === first || activeEl === modalRef.current)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && activeEl === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
      unlockScroll(scrollYRef.current);
    };
  }, [activeModal, lenis]);

  return (
    <footer aria-label={ariaLabel ?? "Footer"} className={`relative pb-[var(--gutter)] pt-[clamp(2.5rem,1.8rem+2.8vw,3rem)] ${className ?? ""}`}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-6 sm:gap-8 border border-border bg-[color-mix(in_srgb,var(--background)_92%,transparent)] p-5 sm:p-6 lg:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-6">
          <a href="#hero" className="flex items-center gap-2.5 font-mono text-[length:var(--text-h2)] font-light tracking-[-0.035em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground">
            <svg viewBox="0 0 18 18" aria-hidden="true" className="size-[22px]">
              <g fill="currentColor">
                <circle cx="9" cy="2.2" r="1.3" />
                <circle cx="15.8" cy="9" r="1.3" />
                <circle cx="9" cy="15.8" r="1.3" />
                <circle cx="2.2" cy="9" r="1.3" />
                <circle cx="9" cy="9" r="1.6" />
              </g>
            </svg>
            <span>{brand}</span>
          </a>
          {tagline && <p className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">{tagline}</p>}
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {links.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[length:var(--text-label)] uppercase">
              {links.map((link) => (
                <div key={link.text + link.href}>
                  {link.action ? (
                    <button
                      type="button"
                      onClick={(e) => openModal(link.action as LegalAction, e.currentTarget)}
                      className="btn-link cursor-pointer text-muted-foreground hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
                    >
                      <span>{link.text}</span>
                      <svg viewBox="0 0 20 20" aria-hidden="true" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M5 15L15 5M7 5h8v8" />
                      </svg>
                    </button>
                  ) : (
                    <a href={link.href} className="btn-link text-muted-foreground hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground">
                      <span>{link.text}</span>
                      <svg viewBox="0 0 20 20" aria-hidden="true" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M5 15L15 5M7 5h8v8" />
                      </svg>
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[length:var(--text-label)] text-muted-foreground">
            <a href="mailto:Kyzyne.studio@gmail.com" className="hover:text-foreground transition-colors">
              Kyzyne.studio@gmail.com
            </a>
            <a href="tel:2408020625" className="hover:text-foreground transition-colors">
              240-802-0625
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-border pt-6 font-mono text-[length:var(--text-label)] uppercase text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>South Florida Studio · Serving Businesses Nationwide</p>
          {copyright && <p>{copyright}</p>}
        </div>
      </div>

      {/* Privacy Policy & Terms of Service Modal (portaled above fixed navbar stacking context) */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {activeModal && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-background/90 backdrop-blur-md overflow-hidden"
                onClick={closeModal}
              >
                <motion.div
                  ref={modalRef}
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby={activeModal === "privacy" ? "legal-privacy-title" : "legal-terms-title"}
                  tabIndex={-1}
                  initial={{ scale: 0.95, opacity: 0, y: 20 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.95, opacity: 0, y: 20 }}
                  onClick={(e) => e.stopPropagation()}
                  data-lenis-prevent
                  data-lenis-prevent-touch
                  data-lenis-prevent-wheel
                  className="relative kit-glass w-full max-w-2xl max-h-[88dvh] overflow-y-auto overscroll-contain text-foreground shadow-2xl border border-border focus:outline-none"
                  style={{ overscrollBehavior: "contain" }}
                >
                  <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-border bg-[color-mix(in_srgb,var(--background)_92%,transparent)] px-5 py-3.5 sm:px-6 lg:px-8 backdrop-blur-md">
                    <span className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground truncate">
                      {activeModal === "privacy" ? "Notice on Inquiry Data" : "Website Use Terms · Draft for Owner Review"}
                    </span>
                    <button
                      ref={closeButtonRef}
                      type="button"
                      onClick={closeModal}
                      aria-label="Close dialog"
                      className="shrink-0 flex items-center gap-2 border border-border bg-background px-3 py-1.5 font-mono text-[length:var(--text-label)] uppercase tracking-wider text-foreground hover:bg-foreground hover:text-background transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                    >
                      <span aria-hidden="true">✕</span>
                      <span>Close</span>
                    </button>
                  </div>

                  <div className="p-5 sm:p-6 lg:p-8">
                    {activeModal === "privacy" ? (
                      <div className="space-y-4">
                        <h3 id="legal-privacy-title" className="font-heading text-[length:var(--text-h3)] text-foreground font-light">
                          Privacy &amp; Inquiry Data Notice
                        </h3>
                        <p className="font-mono text-[length:var(--text-label)] text-muted-foreground">Effective Date: December 2026</p>

                        <div className="space-y-4 text-[length:var(--text-small)] text-muted-foreground leading-relaxed pt-4 border-t border-border font-sans">
                          <p className="text-foreground font-medium">
                            Kyzyne Studio collects only the information submitted through our project inquiry form:
                          </p>
                          <ul className="list-disc pl-5 space-y-1 font-sans text-foreground">
                            <li>Full Name</li>
                            <li>Email Address</li>
                            <li>Phone number (optional, for a callback)</li>
                            <li>Business or Brand Name (optional)</li>
                            <li>Consultation preference (Virtual, In-person South Florida, or Not sure)</li>
                            <li>Preferred South Florida general area (optional, only if you request an in-person meeting)</li>
                            <li>Project details</li>
                            <li>Selected package choice</li>
                          </ul>
                          <p>
                            Please do not submit passwords, payment details, or sensitive personal data through the inquiry form.
                          </p>
                          <h4 className="font-mono font-medium text-foreground uppercase text-[length:var(--text-label)] pt-2">
                            How Inquiries Are Handled
                          </h4>
                          <p>
                            Inquiries are processed and handled with assistance from Webild platform tools and Gmail to receive, evaluate, and respond to your messages. Phone numbers provided in the form are used solely to reach out for a requested callback regarding your project inquiry.
                          </p>
                          <h4 className="font-mono font-medium text-foreground uppercase text-[length:var(--text-label)]">
                            Site Analytics
                          </h4>
                          <p>
                            This site uses basic Webild website analytics to understand aggregate page visits and improve site clarity. We do not use advertising pixels or sell visitor data.
                          </p>
                          <h4 className="font-mono font-medium text-foreground uppercase text-[length:var(--text-label)]">
                            Data Protection &amp; Privacy
                          </h4>
                          <p>
                            Your information is used solely to evaluate your project scope, coordinate requested consultations, and provide estimates. We never sell, rent, or share your contact details or inquiry data with third-party advertisers or data brokers.
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <h3 id="legal-terms-title" className="font-heading text-[length:var(--text-h3)] text-foreground font-light">
                          Terms of Service
                        </h3>
                        <p className="font-mono text-[length:var(--text-label)] text-muted-foreground">
                          Status: Draft pending final owner review
                        </p>

                        <div className="space-y-4 text-[length:var(--text-small)] text-muted-foreground leading-relaxed pt-4 border-t border-border font-sans">
                          <h4 className="font-mono font-medium text-foreground uppercase text-[length:var(--text-label)] pt-1">
                            Lawful Use
                          </h4>
                          <p>
                            These terms apply solely to your use of the Kyzyne Studio website (kyzyne.com). By browsing this site or submitting an inquiry, you agree to use it only for lawful purposes and in a way that does not interfere with the site or other visitors.
                          </p>

                          <h4 className="font-mono font-medium text-foreground uppercase text-[length:var(--text-label)]">
                            Informational Estimates
                          </h4>
                          <p>
                            Pricing ranges, package outlines, and timelines shown on this website are informational starting points only. Sending an inquiry does not create a client relationship, confirm a calendar booking, reserve a start date, or obligate either party to a project.
                          </p>

                          <h4 className="font-mono font-medium text-foreground uppercase text-[length:var(--text-label)]">
                            Separate Project Agreements
                          </h4>
                          <p>
                            All website builds, SEO work, CRM integrations, marketing campaigns, and ongoing care plans are governed by a separate written proposal and project agreement. That agreement confirms exact scope, deliverables, payment schedule, revisions, domain ownership, file handoff, and hosting requirements before work begins.
                          </p>

                          <h4 className="font-mono font-medium text-foreground uppercase text-[length:var(--text-label)]">
                            Sample Demos &amp; Concept Builds
                          </h4>
                          <p>
                            Portfolio concepts and interactive demos displayed on this site (including ShineLine Detail Co.) are self-initiated examples created to demonstrate design and workflow ideas. They use sample/demo data only—no demo form submits real inquiries, collects payments, or confirms bookings.
                          </p>

                          <h4 className="font-mono font-medium text-foreground uppercase text-[length:var(--text-label)]">
                            Ownership &amp; Acceptable Use
                          </h4>
                          <p>
                            Original copy, layouts, graphics, and code presented on this site may not be copied, scraped, or republished for commercial use without permission. Do not attempt to disrupt site functionality, submit automated spam, bypass security controls, or misuse the inquiry form.
                          </p>

                          <h4 className="font-mono font-medium text-foreground uppercase text-[length:var(--text-label)]">
                            Contact
                          </h4>
                          <p>
                            For questions regarding website use or project agreements, contact Kyzyne Studio directly at{" "}
                            <a href="mailto:Kyzyne.studio@gmail.com" className="text-foreground underline hover:text-accent">
                              Kyzyne.studio@gmail.com
                            </a>
                            . Formal business entity details and governing-law language remain pending final owner review before removing this draft notice.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </footer>
  );
}
