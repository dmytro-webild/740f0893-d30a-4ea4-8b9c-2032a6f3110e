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
    description: "One page, mobile-friendly layout, basic contact or quote form, basic SEO setup, and one round of revisions. Client supplies copy and photos.",
    price: "$695",
    button: { text: "Select Starter", href: "#contact" },
  },
  {
    title: "Growth Site",
    description: "Up to three pages, light copy editing, two rounds of revisions, and a tested inquiry form.",
    price: "$1,095 (recommended)",
    button: { text: "Select Growth", href: "#contact" },
  },
  {
    title: "Premium Custom Build",
    description: "Up to five pages, dedicated service pages, and inquiry tracking. Quote custom booking, e-commerce, CRM integrations, and full copywriting separately.",
    price: "Starts at $1,495",
    button: { text: "Select Premium", href: "#contact" },
  },
];

export default function ServicesGhostList({
  tag = "STUDIO SERVICES & SCOPE",
  items = DEFAULT_SERVICES,
  description = "Every build is directly engineered by founder Jakai Flagg with responsive optimization. You own your domain. Your proposal lists the files and accounts included in your handoff and any hosting requirements.",
  ariaLabel,
  className,
}: ServicesGhostListProps) {
  return (
    <section data-drift="galaxy" aria-label={ariaLabel ?? tag ?? "Services"} className={`relative py-[var(--section-space)] text-foreground ${className ?? ""}`}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)] border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-6 lg:p-8 backdrop-blur-[14px]">
        <div className="flex flex-col gap-4 border-b border-border pb-6">
          {tag && (
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {tag}
            </BlurReveal>
          )}
          <BlurReveal as="h2" words="Studio Services & Execution Scope" delay={0.05} className="max-w-3xl text-balance text-[length:var(--text-h2)] font-light" />
          {description && (
            <BlurReveal as="p" delay={0.15} className="max-w-[65ch] text-balance text-[length:var(--text-body)] leading-[1.6] text-muted-foreground">
              {description}
            </BlurReveal>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <DepthTiltCard key={index} maxTilt={6} className="h-full">
              <BlurReveal as="article" delay={(index % 3) * 0.1} className="kit-card flex h-full flex-col gap-6 p-6 lg:p-8">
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
                    <p className="text-balance text-[length:var(--text-body)] leading-[1.6] text-muted-foreground">{item.description}</p>
                  )}
                </div>

                {item.button && (
                  <a
                    href={item.button.href}
                    onClick={() => {
                      window.dispatchEvent(
                        new CustomEvent("kyzyne:select-package", {
                          detail: { packageIndex: index, packageName: item.title },
                        })
                      );
                    }}
                    className="btn-link self-start border-t border-border pt-4 text-[length:var(--text-small)]"
                  >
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
