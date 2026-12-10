import { useEffect, useRef, useState } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { AnimatePresence, motion } from "motion/react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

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
  mark = "★",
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
  const rowRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const [activeModal, setActiveModal] = useState<"privacy" | "terms" | null>(null);

  useEffect(() => {
    const row = rowRef.current;
    const word = wordRef.current;
    if (!row || !word) return;
    const fit = () => {
      const current = parseFloat(getComputedStyle(row).fontSize) || 16;
      const k = word.offsetWidth / current;
      const width = row.clientWidth;
      if (!k || !width) return;
      row.style.fontSize = `${Math.floor((width / k) * 10) / 10}px`;
    };
    fit();
    let alive = true;
    document.fonts?.ready.then(() => alive && fit());
    const observer = new ResizeObserver(fit);
    observer.observe(row);
    return () => {
      alive = false;
      observer.disconnect();
    };
  }, [brand]);

  return (
    <footer aria-label={ariaLabel ?? "Footer"} className={cn("relative pb-[var(--gutter)] pt-[clamp(2.5rem,1.8rem+2.8vw,3rem)] text-foreground", className)}>
      <div className="kit-glass mx-auto flex w-[var(--container)] flex-col px-[1.375rem] pt-[1.375rem] lg:px-[clamp(2rem,3.5vw,3.5rem)] lg:pt-[clamp(2rem,3.5vw,3.5rem)]">
        <div ref={rowRef} className="flex text-[length:var(--text-display)]">
          <div ref={wordRef} aria-label={brand} role="img" className="flex w-max shrink-0 items-start">
            <p aria-hidden="true" className="whitespace-nowrap font-heading font-medium leading-[0.9] tracking-[-0.05em]">
              {brand}
            </p>
            {mark && (
              <p aria-hidden="true" className="ml-[0.04em] mt-[0.02em] flex size-[0.15em] items-center justify-center rounded-full border-[0.018em] border-accent font-mono text-[length:0.1em] font-medium leading-none text-accent">
                {mark}
              </p>
            )}
          </div>
        </div>

        {links.length > 0 && (
          <ul className="mt-[clamp(1.75rem,1.5rem+1vw,2.25rem)] flex flex-wrap gap-x-[clamp(1.25rem,2.2vw,2rem)] gap-y-[8px]">
            {links.map((link, index) => (
              <li key={index}>
                {link.action ? (
                  <button
                    onClick={() => setActiveModal(link.action as "privacy" | "terms")}
                    className="btn-link w-[clamp(10rem,15vw,12.5rem)] justify-between border-b border-border pb-[12px] pt-[12px] cursor-pointer"
                  >
                    <span className="whitespace-nowrap">{link.text}</span>
                    <svg viewBox="0 0 20 20" aria-hidden="true" className="size-[16px] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M5 15L15 5M7 5h8v8" />
                    </svg>
                  </button>
                ) : (
                  <a href={link.href} className="btn-link w-[clamp(10rem,15vw,12.5rem)] justify-between border-b border-border pb-[12px] pt-[12px]">
                    <span className="whitespace-nowrap">{link.text}</span>
                    <svg viewBox="0 0 20 20" aria-hidden="true" className="size-[16px] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M5 15L15 5M7 5h8v8" />
                    </svg>
                  </a>
                )}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)] grid grid-cols-1 gap-[8px] border-t border-border py-[28px] font-mono text-[length:var(--text-label)] uppercase leading-[1.5] text-muted-foreground lg:grid-cols-3 lg:items-center">
          <p className="text-left text-accent">South Florida Studio</p>
          {tagline && <p className="text-balance lg:text-center text-foreground">{tagline}</p>}
          {copyright && <p className="whitespace-nowrap lg:text-right">{copyright}</p>}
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
              className="relative kit-glass w-full max-w-3xl max-h-[85vh] overflow-y-auto p-6 lg:p-10 text-foreground shadow-2xl"
            >
              <button
                onClick={() => setActiveModal(null)}
                className="absolute top-6 right-6 font-mono text-[length:var(--text-label)] uppercase tracking-widest text-muted-foreground hover:text-accent"
              >
                [ Close ]
              </button>

              {activeModal === "privacy" ? (
                <div className="space-y-4">
                  <span className="font-mono text-[length:var(--text-label)] uppercase text-accent">Legal Information</span>
                  <h3 className="font-heading text-[length:var(--text-h3)] text-foreground">Privacy Policy</h3>
                  <p className="font-mono text-[length:var(--text-label)] text-muted-foreground">Effective Date: December 2026</p>

                  <div className="space-y-3 text-[length:var(--text-small)] text-muted-foreground leading-relaxed pt-4 border-t border-border">
                    <p>
                      Kyzyne Studio ("Kyzyne", "we", "us") respects your privacy. This policy outlines how we handle information collected through project inquiry forms and direct correspondence.
                    </p>
                    <h4 className="font-heading font-bold text-foreground">1. Information Collection</h4>
                    <p>
                      We collect information that you voluntarily submit to us (such as name, business name, email address, phone number, and project scope details) when submitting inquiry forms or communicating with founder Jakai Flagg.
                    </p>
                    <h4 className="font-heading font-bold text-foreground">2. Use of Information</h4>
                    <p>
                      Submitted information is strictly utilized to evaluate project requirements, schedule consultation calls, provide project proposals, and maintain business communications. We do not sell, rent, or trade client information to third parties.
                    </p>
                    <h4 className="font-heading font-bold text-foreground">3. Code & Asset Protection</h4>
                    <p>
                      All client project briefs, concept ideas, trade secrets, and repository assets remain strictly confidential. Proprietary materials provided to Kyzyne during discovery and build phases are protected under mutual non-disclosure standards.
                    </p>
                    <h4 className="font-heading font-bold text-foreground">4. Contact</h4>
                    <p>
                      For privacy inquiries or data requests, contact founder Jakai Flagg at Kyzyne.studio@gmail.com.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <span className="font-mono text-[length:var(--text-label)] uppercase text-accent">Legal Information</span>
                  <h3 className="font-heading text-[length:var(--text-h3)] text-foreground">Terms of Service</h3>
                  <p className="font-mono text-[length:var(--text-label)] text-muted-foreground">Effective Date: December 2026</p>

                  <div className="space-y-3 text-[length:var(--text-small)] text-muted-foreground leading-relaxed pt-4 border-t border-border">
                    <p>
                      By accessing Kyzyne.com or engaging Kyzyne Studio for digital engineering services, you agree to these Terms of Service.
                    </p>
                    <h4 className="font-heading font-bold text-foreground">1. Engagement & Deliverables</h4>
                    <p>
                      Kyzyne provides custom website strategy, design, and development services directly led by founder Jakai Flagg. Specific milestone schedules, scope parameters, and payment structures are defined in individual project agreements.
                    </p>
                    <h4 className="font-heading font-bold text-foreground">2. Intellectual Property</h4>
                    <p>
                      Upon full settlement of project invoices, complete ownership rights to custom source code and visual assets created specifically for the project transfer to the client.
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
