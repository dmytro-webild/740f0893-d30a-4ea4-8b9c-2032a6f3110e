import { useState } from "react";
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
    { text: "Terms of Service", href: "#terms", action: "terms" },
    { text: "Book Consultation", href: "#contact" },
  ],
  tagline = "Precision becoming presence.",
  copyright = "© 2026 Kyzyne Studio. All rights reserved.",
  ariaLabel,
  className,
}: FooterWordmarkLandingProps) {
  const [activeModal, setActiveModal] = useState<"privacy" | "terms" | null>(null);

  return (
    <footer aria-label={ariaLabel ?? "Footer"} className={`relative pb-[var(--gutter)] pt-[clamp(2.5rem,1.8rem+2.8vw,3rem)] ${className ?? ""}`}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-8 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between border-b border-border pb-6">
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
          <div className="flex flex-wrap gap-x-8 gap-y-3 font-mono text-[length:var(--text-label)] uppercase">
            {links.map((link, index) => (
              <div key={index}>
                {link.action ? (
                  <button
                    onClick={() => setActiveModal(link.action as "privacy" | "terms")}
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

        <div className="flex flex-col gap-2 border-t border-border pt-6 font-mono text-[length:var(--text-label)] uppercase text-muted-foreground lg:flex-row lg:items-center lg:justify-between">
          <p>South Florida Studio · National Engineering</p>
          {copyright && <p>{copyright}</p>}
        </div>
      </div>

      {/* Privacy Policy / Terms Modal */}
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
              className="relative kit-glass w-full max-w-3xl max-h-[85vh] overflow-y-auto p-6 lg:p-10 text-foreground shadow-2xl border border-border"
            >
              <button
                onClick={() => setActiveModal(null)}
                className="absolute top-6 right-6 font-mono text-[length:var(--text-label)] uppercase tracking-widest text-muted-foreground hover:text-foreground"
              >
                [ Close ]
              </button>

              {activeModal === "privacy" ? (
                <div className="space-y-4 font-mono">
                  <span className="text-[length:var(--text-label)] uppercase text-muted-foreground">Legal Information</span>
                  <h3 className="font-heading text-[length:var(--text-h3)] text-foreground font-light">Privacy Policy</h3>
                  <p className="text-[length:var(--text-label)] text-muted-foreground">Effective Date: December 2026</p>

                  <div className="space-y-3 text-[length:var(--text-small)] text-muted-foreground leading-relaxed pt-4 border-t border-border">
                    <p>
                      Kyzyne Studio ("Kyzyne", "we", "us") respects your privacy. This policy outlines how we handle information collected through project inquiry forms and direct correspondence.
                    </p>
                    <h4 className="font-bold text-foreground uppercase">1. Information Collection</h4>
                    <p>
                      We collect information that you voluntarily submit to us (such as name, business name, email address, phone number, and project scope details) when submitting inquiry forms or communicating with founder Jakai Flagg.
                    </p>
                    <h4 className="font-bold text-foreground uppercase">2. Use of Information</h4>
                    <p>
                      Submitted information is strictly utilized to evaluate project requirements, schedule consultation calls, provide project proposals, and maintain business communications. We do not sell, rent, or trade client information to third parties.
                    </p>
                    <h4 className="font-bold text-foreground uppercase">3. Code & Asset Protection</h4>
                    <p>
                      All client project briefs, concept ideas, trade secrets, and repository assets remain strictly confidential.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 font-mono">
                  <span className="text-[length:var(--text-label)] uppercase text-muted-foreground">Legal Information</span>
                  <h3 className="font-heading text-[length:var(--text-h3)] text-foreground font-light">Terms of Service</h3>
                  <p className="text-[length:var(--text-label)] text-muted-foreground">Effective Date: December 2026</p>

                  <div className="space-y-3 text-[length:var(--text-small)] text-muted-foreground leading-relaxed pt-4 border-t border-border">
                    <p>
                      By accessing Kyzyne.com or engaging Kyzyne Studio for digital engineering services, you agree to these Terms of Service.
                    </p>
                    <h4 className="font-bold text-foreground uppercase">1. Engagement & Deliverables</h4>
                    <p>
                      Kyzyne provides custom website strategy, design, and development services directly led by founder Jakai Flagg.
                    </p>
                    <h4 className="font-bold text-foreground uppercase">2. Intellectual Property</h4>
                    <p>
                      Upon full settlement of project invoices, complete ownership rights to custom source code and visual assets transfer to the client.
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
