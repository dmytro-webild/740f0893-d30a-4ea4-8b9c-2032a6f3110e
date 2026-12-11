import BlurReveal from "@/components/kit/BlurReveal";
import StarButton from "@/components/kit/StarButton";

type Button = { text: string; href: string };

type HeroShapeSplitProps = {
  tag?: string;
  title?: string;
  description?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  scrollLabel?: string;
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

export default function HeroShapeSplit({
  tag = "KYZYNE STUDIO — SOUTH FLORIDA",
  title = "Make your business impossible to ignore.",
  description = "Custom websites built to earn trust, elevate perception, and turn attention into high-value inquiries.",
  primaryButton = { text: "Request a Quote", href: "#contact" },
  secondaryButton = { text: "Explore Work", href: "#gallery" },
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

  return (
    <section data-drift="hero" aria-label={ariaLabel ?? "Introduction"} className={`relative min-h-[36rem] py-[var(--section-space)] overflow-x-clip ${className ?? ""}`}>
      {/* Scrim behind hero copy block */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background: "radial-gradient(ellipse at 22% 55%, rgba(9,11,13,0.72), rgba(9,11,13,0) 70%)",
        }}
      />

      <div className="relative z-10 mx-auto flex min-h-[65vh] w-[var(--container)] flex-col justify-between pt-16 lg:pt-24">
        <div>
          {tag && (
            <BlurReveal delay={introDelay} className="mb-6 flex items-center gap-3 font-mono text-[length:var(--text-label)] uppercase tracking-widest text-muted-foreground">
              <span className="size-2 rounded-full bg-foreground animate-pulse" />
              <span>{tag}</span>
            </BlurReveal>
          )}

          <BlurReveal as="h1" words={title} delay={introDelay + 0.05} className="max-w-3xl text-balance text-[length:var(--text-display)] font-light leading-[1.15] tracking-[-0.035em]" />
        </div>

        <div className="relative mt-12 pt-6">
          <div aria-hidden="true" className="absolute -left-[50vw] -right-[50vw] top-0 h-px bg-border lg:bg-[linear-gradient(90deg,var(--border)_0_33%,transparent_33%_67%,var(--border)_67%)]" />
          
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between pt-2">
            {description && (
              <BlurReveal as="p" delay={introDelay + 0.15} className="max-w-[65ch] text-balance font-sans text-[length:var(--text-body-lg)] leading-[1.6] text-[#EDF1F0]">
                {description}
              </BlurReveal>
            )}

            <BlurReveal delay={introDelay + 0.3} className="flex flex-col gap-4 sm:flex-row sm:items-center shrink-0">
              {secondaryButton && (
                <a
                  href={secondaryButton.href}
                  className="btn-secondary inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-medium transition-all"
                  style={{
                    backgroundColor: "rgba(9,11,13,0.72)",
                    borderWidth: "1px",
                    borderStyle: "solid",
                    borderColor: "rgba(255,255,255,0.28)",
                    color: "#FFFFFF",
                  }}
                >
                  <span className="btn-label" style={{ color: "#FFFFFF" }}>{secondaryButton.text}</span>
                </a>
              )}
              {primaryButton && (
                <StarButton text={primaryButton.text} href={primaryButton.href} onClick={handlePrimaryClick} className="w-full sm:w-auto" />
              )}
            </BlurReveal>
          </div>

          <BlurReveal delay={introDelay + 0.4} className="mt-8 flex items-center justify-between border-t border-border pt-6 font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">
            <div className="flex items-center gap-3">
              <div className="size-7 rounded-none border border-border bg-background flex items-center justify-center font-bold text-foreground">
                JF
              </div>
              <p>Direct Founder Engineering · <span className="text-foreground">Jakai Flagg</span></p>
            </div>
            {scrollLabel && (
              <div className="hidden lg:flex items-center gap-2 text-muted-foreground">
                <svg aria-hidden="true" viewBox="0 0 12 12" fill="none" className="size-3">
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
