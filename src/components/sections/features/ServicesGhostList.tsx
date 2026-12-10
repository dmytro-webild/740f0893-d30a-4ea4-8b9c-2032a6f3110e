import BlurReveal from "@/components/kit/BlurReveal";
import DepthTiltCard from "@/components/library/effects/DepthTiltCard";

export type Service = {
  title: string;
  description?: string;
  price?: string;
  button?: { text: string; href: string };
};

type ServicesGhostListProps = {
  tag?: string;
  items?: Service[];
  description?: string;
  ariaLabel?: string;
  className?: string;
};

const pad = (n: number) => String(n).padStart(2, "0");

const DEFAULT_SERVICES: Service[] = [
  {
    title: "Starter Site",
    description: "Essential high-trust digital presence for ambitious local businesses. Includes up to 5 bespoke pages, responsive architecture, and rapid 2 to 3 week turn-around.",
    price: "From $3,500 USD",
    button: { text: "Select Starter", href: "#contact" },
  },
  {
    title: "Growth Site",
    description: "Full brand platform with custom interaction systems, CRM integrations, and automated booking funnels. Up to 10 custom pages with 3 to 4 week turn-around.",
    price: "From $7,500 USD",
    button: { text: "Select Growth", href: "#contact" },
  },
  {
    title: "Premium Custom Build",
    description: "Uncompromising digital flagship architecture engineered for market leadership. Includes custom 3D / WebGL elements, bespoke motion physics, and full design system handover.",
    price: "From $14,000 USD",
    button: { text: "Select Flagship", href: "#contact" },
  },
];

export default function ServicesGhostList({
  tag = "04 / STUDIO SERVICES & SCOPE",
  items = DEFAULT_SERVICES,
  description = "Every build is directly engineered by founder Jakai Flagg with responsive optimization and clean code delivery.",
  ariaLabel,
  className,
}: ServicesGhostListProps) {
  return (
    <section data-drift="galaxy" aria-label={ariaLabel ?? tag ?? "Services"} className={`relative py-[var(--section-space)] text-foreground ${className ?? ""}`}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)] border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
        <div className="flex flex-col gap-4 border-b border-border pb-6">
          {tag && (
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {tag}
            </BlurReveal>
          )}
          <BlurReveal as="h2" words="Studio Services & Execution Scope" delay={0.05} className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-light" />
          {description && (
            <BlurReveal as="p" delay={0.15} className="max-w-[28rem] text-balance font-mono text-[length:var(--text-small)] uppercase text-muted-foreground">
              {description}
            </BlurReveal>
          )}
        </div>

        <div className="grid grid-cols-1 gap-1.5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <DepthTiltCard key={index} maxTilt={6} className="h-full">
              <BlurReveal as="article" delay={(index % 3) * 0.1} className="kit-card flex h-full flex-col gap-6 p-[1.375rem] lg:p-8">
                <div className="flex items-baseline justify-between gap-4">
                  <p aria-hidden="true" className="whitespace-nowrap font-mono text-[length:var(--text-label)] text-muted-foreground">{`[ ${pad(index + 1)} ]`}</p>
                  {item.price && (
                    <span className="font-mono text-[length:var(--text-label)] uppercase text-foreground">
                      {item.price}
                    </span>
                  )}
                </div>

                <div className="mt-auto flex flex-col gap-3">
                  <h3 className="text-balance text-[length:var(--text-h3)] font-light [overflow-wrap:anywhere]">{item.title}</h3>
                  {item.description && (
                    <p className="text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">{item.description}</p>
                  )}
                </div>

                {item.button && (
                  <a href={item.button.href} className="btn-link self-start border-t border-border pt-4 text-[length:var(--text-small)]">
                    {item.button.text} →
                  </a>
                )}
              </BlurReveal>
            </DepthTiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
