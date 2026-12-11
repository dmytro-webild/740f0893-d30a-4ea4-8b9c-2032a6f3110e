import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";

type Link = { text: string; href: string; action?: string };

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
    { text: "Request a Quote", href: "#contact" },
  ],
  tagline = "Precision becoming presence.",
  copyright = "© 2026 Kyzyne Studio. All rights reserved.",
  ariaLabel,
  className,
}: FooterWordmarkLandingProps) {
  const [activeModal, setActiveModal] = useState<"privacy" | null>(null);

  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === "#privacy") {
        setActiveModal("privacy");
      }
    };
    checkHash();
    window.addEventListener("hashchange", checkHash);
    return () => window.removeEventListener("hashchange", checkHash);
  }, []);

  return (
    <footer aria-label={ariaLabel ?? "Footer"} className={`relative pb-[var(--gutter)] pt-[clamp(2.5rem,1.8rem+2.8vw,3rem)] ${className ?? ""}`}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-6 sm:gap-8 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-5 sm:p-6 lg:p-8 backdrop-blur-[14px]">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-6">
          <a href="#" className="flex items-center gap-2.5 font-mono text-[length:var(--text-h2)] font-light tracking-[-0.035em]">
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

        {links.length > 0 && (
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[length:var(--text-label)] uppercase">
            {links.map((link, index) => (
              <div key={index}>
                {link.action ? (
                  <button
                    type="button"
                    onClick={() => setActiveModal(link.action as "privacy")}
                    className="btn-link cursor-pointer text-muted-foreground hover:text-foreground"
                  >
                    <span>{link.text}</span>
                    <svg viewBox="0 0 20 20" aria-hidden="true" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M5 15L15 5M7 5h8v8" />
                    </svg>
                  </button>
                ) : (
                  <a href={link.href} className="btn-link text-muted-foreground hover:text-foreground">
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

        <div className="flex flex-col gap-3 border-t border-border pt-6 font-mono text-[length:var(--text-label)] uppercase text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>South Florida Studio · National Engineering</p>
          {copyright && <p>{copyright}</p>}
        </div>
      </div>

      {/* Privacy Policy Modal */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/90 backdrop-blur-md"
            onClick={() => setActiveModal(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative kit-glass w-full max-w-2xl max-h-[85vh] overflow-y-auto p-6 lg:p-8 text-foreground shadow-2xl border border-border"
            >
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="absolute top-6 right-6 font-mono text-[length:var(--text-label)] uppercase tracking-widest text-muted-foreground hover:text-foreground cursor-pointer"
              >
                [ Close ]
              </button>

              <div className="space-y-4 font-mono">
                <span className="text-[length:var(--text-label)] uppercase text-muted-foreground">Notice on Inquiry Data</span>
                <h3 className="font-heading text-[length:var(--text-h3)] text-foreground font-light">Privacy & Inquiry Data Notice</h3>
                <p className="text-[length:var(--text-label)] text-muted-foreground">Effective Date: December 2026</p>

                <div className="space-y-4 text-[length:var(--text-small)] text-muted-foreground leading-relaxed pt-4 border-t border-border font-sans">
                  <p className="text-foreground font-medium">
                    Kyzyne Studio collects only the information submitted through our project inquiry form:
                  </p>
                  <ul className="list-disc pl-5 space-y-1 font-sans text-foreground">
                    <li>Full Name</li>
                    <li>Email Address</li>
                    <li>Phone number (optional, for a callback)</li>
                    <li>Business or Brand Name</li>
                    <li>Project details</li>
                    <li>Selected package choice</li>
                  </ul>
                  <h4 className="font-mono font-bold text-foreground uppercase text-[length:var(--text-label)] pt-2">How Inquiries Are Handled</h4>
                  <p>
                    Inquiries are processed and handled with assistance from Webild platform tools and Gmail to receive, evaluate, and respond to your messages. Phone numbers provided in the form are used solely to reach out for a requested callback regarding your project inquiry.
                  </p>
                  <h4 className="font-mono font-bold text-foreground uppercase text-[length:var(--text-label)]">Data Protection & Privacy</h4>
                  <p>
                    Your information is used solely to evaluate your project scope and provide estimates. We never sell, rent, or share your contact details or inquiry data with third-party advertisers or data brokers.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
