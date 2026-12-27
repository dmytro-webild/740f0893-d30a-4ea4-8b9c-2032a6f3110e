import BlurReveal from "@/components/kit/BlurReveal";
import DotArrowFillButton from "@/components/showcase/DotArrowFillButton";

type Button = { text: string; href: string };

type HeroShapeSplitProps = {
  tag?: string;
  title?: string;
  description?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  tertiaryButton?: Button;
  scrollLabel?: string;
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

export default function HeroShapeSplit({
  tag = "KYZYNE STUDIO — SOUTH FLORIDA",
  title = "Make it easier for customers to request a quote.",
  description = "A founder-led South Florida digital-growth studio helping service businesses nationwide connect custom websites, search visibility, customer relationships, and marketing—built to earn trust and capture clearer inquiries.",
  primaryButton = { text: "Request a Quote", href: "#contact" },
  secondaryButton = { text: "Explore Demo", href: "#gallery" },
  tertiaryButton = { text: "Request a Consultation", href: "#contact" },
  scrollLabel = "Scroll to explore",
  introDelay = 0,
  ariaLabel,
  className,
}: HeroShapeSplitProps) {
  const handlePrimaryClick = () => {
    window.dispatchEvent(
      new CustomEvent("kyzyne:select-package", {
        detail: { packageName: "Not sure yet" },
      })
    );
  };

  const handleSecondaryClick = () => {
    window.dispatchEvent(new CustomEvent("kyzyne:open-shineline"));
  };

  return (
    <section data-drift="hero" aria-label={ariaLabel ?? "Introduction"} className={`relative min-h-[36rem] py-[var(--section-space)] overflow-x-clip ${className ?? ""}`}>
      {/* Scrim behind hero copy block to protect readability over orb & wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 72% at 24% 48%, rgba(16,18,21,0.9) 0%, rgba(16,18,21,0.68) 45%, rgba(16,18,21,0.12) 78%, rgba(16,18,21,0) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 lg:hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(16,18,21,0.52) 0%, rgba(16,18,21,0.72) 48%, rgba(16,18,21,0.88) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto flex min-h-[65vh] w-[var(--container)] flex-col justify-between pt-20 sm:pt-24 lg:pt-24">
        <div>
          {tag && (
            <BlurReveal delay={introDelay} className="mb-6 flex items-center gap-3 font-mono text-[length:var(--text-label)] uppercase tracking-widest text-[#AAB1BA]">
              <span className="size-2 rounded-full bg-[#64CFFF] animate-pulse motion-reduce:animate-none" />
              <span>{tag}</span>
            </BlurReveal>
          )}

          <h1 className="max-w-3xl text-balance text-[length:var(--text-display)] font-light leading-[1.12] tracking-[-0.035em] text-[#F4F2EE] h-auto overflow-visible opacity-100">
            {title}
          </h1>
        </div>

        <div className="relative mt-12 pt-6">
          <div aria-hidden="true" className="absolute -left-[50vw] -right-[50vw] top-0 h-px bg-border lg:bg-[linear-gradient(90deg,var(--border)_0_33%,transparent_33%_67%,var(--border)_67%)]" />
          
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between pt-2">
            {description && (
              <BlurReveal as="p" delay={introDelay + 0.15} className="max-w-[60ch] text-balance font-sans text-[length:var(--text-body-lg)] leading-[1.6] text-[#AAB1BA]">
                {description}
              </BlurReveal>
            )}

            <BlurReveal delay={introDelay + 0.3} className="flex flex-col gap-3 sm:items-end shrink-0">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center w-full sm:w-auto">
                {secondaryButton && (
                  <a
                    href={secondaryButton.href}
                    onClick={handleSecondaryClick}
                    className="btn-secondary inline-flex items-center justify-center px-6 py-3 text-sm font-medium transition-all"
                  >
                    <span className="btn-label">{secondaryButton.text}</span>
                  </a>
                )}
                {primaryButton && (
                  <DotArrowFillButton
                    text={primaryButton.text}
                    href={primaryButton.href}
                    onClick={handlePrimaryClick}
                    className="w-full sm:w-auto"
                  />
                )}
              </div>
              {tertiaryButton && (
                <a
                  href={tertiaryButton.href}
                  onClick={handlePrimaryClick}
                  className="btn-link self-start sm:self-end font-mono text-[length:var(--text-label)] uppercase tracking-[0.04em] text-[#AAB1BA] hover:text-[#64CFFF] focus-visible:text-[#64CFFF] transition-colors"
                >
                  <span>{tertiaryButton.text}</span>
                  <span aria-hidden="true">→</span>
                </a>
              )}
            </BlurReveal>
          </div>

          <BlurReveal delay={introDelay + 0.4} className="mt-8 flex items-center justify-between border-t border-border pt-6 font-mono text-[length:var(--text-label)] uppercase text-[#AAB1BA]">
            <div className="flex items-center gap-3">
              <div className="size-7 border border-border bg-[#14171A] flex items-center justify-center font-bold text-[#64CFFF]">
                JF
              </div>
              <p>Founder-Led Studio · <span className="text-[#F4F2EE]">Jakai Flagg</span></p>
            </div>
            {scrollLabel && (
              <div className="hidden lg:flex items-center gap-2 text-[#AAB1BA]">
                <svg aria-hidden="true" viewBox="0 0 12 12" fill="none" className="size-3 text-[#64CFFF]">
                  <path d="M6 1.5v9M2.5 7L6 10.5 9.5 7" stroke="currentColor" strokeWidth="1" />
                </svg>
                <span>{scrollLabel}</span>
              </div>
            )}
          </BlurReveal>
        </div>
      </div>
    </section>
  );
}
