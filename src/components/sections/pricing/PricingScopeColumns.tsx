import BlurReveal from "@/components/kit/BlurReveal";

type Spec = { label: string; value: string };

type Plan = {
  title: string;
  description?: string;
  price: string;
  period?: string;
  specs?: Spec[];
  button?: { text: string; href: string };
  highlighted?: boolean;
};

type PricingScopeColumnsProps = {
  tag?: string;
  title?: string;
  description?: string;
  items?: Plan[];
  ariaLabel?: string;
  className?: string;
};

const pad = (n: number) => String(n).padStart(2, "0");

const DEFAULT_PLANS: Plan[] = [
  {
    title: "Starter Site",
    description: "Essential high-trust digital presence for ambitious local businesses.",
    price: "$3,500",
    period: "USD / Starting investment",
    specs: [
      { label: "Scope", value: "Up to 5 bespoke pages" },
      { label: "Timeline", value: "2 to 3 weeks turn-around" },
      { label: "Interaction", value: "Fluid editorial motion" },
      { label: "Engineering", value: "TypeScript & Vite core" },
    ],
    button: { text: "Select Starter", href: "#contact" },
  },
  {
    title: "Growth Site",
    description: "Full brand platform with custom interaction systems and automated booking funnels.",
    price: "$7,500",
    period: "USD / Starting investment",
    highlighted: true,
    specs: [
      { label: "Scope", value: "Up to 10 custom pages" },
      { label: "Timeline", value: "3 to 4 weeks turn-around" },
      { label: "Integration", value: "CRM & booking engine" },
      { label: "Motion", value: "Interactive 3D & canvas" },
    ],
    button: { text: "Select Growth", href: "#contact" },
  },
  {
    title: "Premium Custom Build",
    description: "Uncompromising flagship architecture engineered for market leadership.",
    price: "$14,000",
    period: "USD / Starting investment",
    specs: [
      { label: "Scope", value: "Full custom architecture" },
      { label: "Timeline", value: "5 to 7 weeks build" },
      { label: "Art Direction", value: "Bespoke WebGL & 3D stage" },
      { label: "Deliverables", value: "Complete design system" },
    ],
    button: { text: "Select Flagship", href: "#contact" },
  },
];

export default function PricingScopeColumns({
  tag = "04B / TIERED INVESTMENT SCOPE",
  title = "Transparent scope. Direct investment.",
  description = "No bloated agency retainers. Every build includes direct founder engineering, responsive optimization, and clean code delivery.",
  items = DEFAULT_PLANS,
  ariaLabel,
  className,
}: PricingScopeColumnsProps) {
  return (
    <section data-drift="galaxy" aria-label={ariaLabel ?? title} className={`relative py-[var(--section-space)] text-foreground ${className ?? ""}`}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)] border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
        <div className="flex flex-col gap-4 border-b border-border pb-6">
          {tag && (
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {tag}
            </BlurReveal>
          )}
          <BlurReveal as="h2" words={title} delay={0.05} className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-light" />
          {description && (
            <BlurReveal as="p" delay={0.15} className="max-w-[28rem] text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
              {description}
            </BlurReveal>
          )}
        </div>

        <div className="grid grid-cols-1 gap-1.5 md:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(15rem,1fr))]">
          {items.map((item, index) => (
            <BlurReveal
              key={index}
              as="article"
              delay={(index % 3) * 0.1}
              className={`flex h-full flex-col gap-6 border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] p-[1.375rem] lg:p-8 ${item.highlighted ? "border-foreground" : "border-border"}`}
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="min-w-0 text-[length:var(--text-h3)] font-light [overflow-wrap:anywhere]">{item.title}</h3>
                <p className="shrink-0 whitespace-nowrap font-mono text-[length:var(--text-label)] text-muted-foreground">{`[ ${pad(index + 1)} ]`}</p>
              </div>

              {item.price && (
                <div className="flex flex-col gap-1.5 border-l border-muted-foreground pl-3.5">
                  <p className="whitespace-nowrap text-[length:var(--text-h2)] font-light leading-[1] tracking-[-0.035em] tabular-nums">{item.price}</p>
                  {item.period && <p className="whitespace-nowrap text-[length:var(--text-small)] font-mono text-muted-foreground">{item.period}</p>}
                </div>
              )}

              {item.description && <p className="text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">{item.description}</p>}

              {item.specs && item.specs.length > 0 && (
                <ul className="flex flex-col border-t border-border mt-auto pt-4">
                  {item.specs.map((spec, s) => (
                    <li key={s} className="flex flex-col gap-1 border-b border-border py-2.5 text-[length:var(--text-small)]">
                      <p className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">{spec.label}</p>
                      <p className="text-foreground">{spec.value}</p>
                    </li>
                  ))}
                </ul>
              )}

              {item.button && (
                <a href={item.button.href} className={item.highlighted ? "btn-primary mt-auto w-full justify-center" : "btn-secondary mt-auto w-full justify-center"}>
                  <span className="btn-label">{item.button.text}</span>
                </a>
              )}
            </BlurReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
