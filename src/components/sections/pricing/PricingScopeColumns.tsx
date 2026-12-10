import BlurReveal from "@/components/kit/BlurReveal";

type Spec = { label: string; value: string };

type Plan = {
  title: string;
  badge?: string;
  description?: string;
  price: string;
  period?: string;
  specs?: Spec[];
  button?: { text: string; href: string };
  highlighted?: boolean;
};

type CarePlan = {
  title: string;
  price: string;
  period?: string;
  description: string;
  features?: string[];
};

type PricingScopeColumnsProps = {
  tag?: string;
  title?: string;
  description?: string;
  items?: Plan[];
  paymentTerms?: string;
  carePlansTag?: string;
  carePlansTitle?: string;
  carePlans?: CarePlan[];
  careNotes?: string;
  hostingTerms?: string;
  ariaLabel?: string;
  className?: string;
};

const pad = (n: number) => String(n).padStart(2, "0");

const DEFAULT_PLANS: Plan[] = [
  {
    title: "Starter Site",
    price: "$695",
    period: "USD / Single page build",
    description: "One page, mobile-friendly layout, basic contact or quote form, basic SEO setup, and one round of revisions. Client supplies copy and photos.",
    specs: [
      { label: "Scope", value: "One page build" },
      { label: "Layout", value: "Mobile-friendly responsive layout" },
      { label: "Form", value: "Basic contact or quote form" },
      { label: "SEO", value: "Basic SEO setup" },
      { label: "Revisions", value: "One round of revisions" },
      { label: "Content", value: "Client supplies copy and photos" },
    ],
    button: { text: "Select Starter", href: "#contact" },
  },
  {
    title: "Growth Site",
    badge: "RECOMMENDED",
    price: "$1,095",
    period: "USD / Most Popular",
    highlighted: true,
    description: "Up to three pages, light copy editing, two rounds of revisions, and a tested inquiry form. Lead with this for most local service businesses.",
    specs: [
      { label: "Scope", value: "Up to three pages" },
      { label: "Copywriting", value: "Light copy editing" },
      { label: "Revisions", value: "Two rounds of revisions" },
      { label: "Inquiry System", value: "Tested inquiry form" },
      { label: "Best For", value: "Lead with this for most local service businesses" },
    ],
    button: { text: "Select Growth", href: "#contact" },
  },
  {
    title: "Premium Custom Build",
    price: "Starts at $1,495",
    period: "USD / Tailored Scope",
    description: "Up to five pages, dedicated service pages, and inquiry tracking. Quote custom booking, e-commerce, CRM integrations, and full copywriting separately.",
    specs: [
      { label: "Scope", value: "Up to five pages" },
      { label: "Architecture", value: "Dedicated service pages" },
      { label: "Analytics", value: "Inquiry tracking" },
      { label: "Custom Add-Ons", value: "Quote booking, e-commerce, CRM & full copywriting separately" },
    ],
    button: { text: "Select Premium", href: "#contact" },
  },
];

const DEFAULT_CARE_PLANS: CarePlan[] = [
  {
    title: "Care",
    price: "$59",
    period: "/month",
    description: "Managed hosting, HTTPS, uptime monitoring, and up to 15 minutes of small edits per month.",
    features: [
      "Managed hosting & HTTPS",
      "Uptime monitoring",
      "Up to 15 minutes small edits/mo",
    ],
  },
  {
    title: "Care Plus",
    price: "$99",
    period: "/month",
    description: "Everything in Care, with 30 minutes total for small edits each month and a monthly test to make sure quote requests reach your inbox.",
    features: [
      "Everything in Care",
      "30 minutes total small edits/mo",
      "Monthly quote request inbox test",
    ],
  },
];

const DEFAULT_CARE_NOTES = "Both plans are month-to-month. You own your domain. Unused edit time doesn’t roll over. New pages, redesigns, and domain renewals are separate.";

export default function PricingScopeColumns({
  tag = "04B / TIERED INVESTMENT SCOPE",
  title = "Transparent scope. Direct investment.",
  description = "No bloated agency retainers. Every build includes direct founder engineering, responsive optimization, and clean code delivery.",
  items = DEFAULT_PLANS,
  paymentTerms = "50% to book the project and 50% after final approval, before launch.",
  carePlansTag = "04C / HOSTING & CARE PLANS",
  carePlansTitle = "Optional Hosting & Care",
  carePlans = DEFAULT_CARE_PLANS,
  careNotes = DEFAULT_CARE_NOTES,
  hostingTerms,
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
              className={`flex h-full flex-col gap-6 border bg-black p-[1.375rem] lg:p-8 text-white ${item.highlighted ? "border-white" : "border-zinc-800"}`}
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="min-w-0 text-[length:var(--text-h3)] font-light text-white [overflow-wrap:anywhere]">{item.title}</h3>
                  <p className="shrink-0 whitespace-nowrap font-mono text-[length:var(--text-label)] text-zinc-400">{`[ ${pad(index + 1)} ]`}</p>
                </div>
                {item.badge && (
                  <span className="self-start rounded-full border border-white/30 bg-white/10 px-2.5 py-0.5 font-mono text-[length:var(--text-label)] tracking-wider text-white">
                    {item.badge}
                  </span>
                )}
              </div>

              {item.price && (
                <div className="flex flex-col gap-1.5 border-l border-zinc-700 pl-3.5">
                  <p className="whitespace-nowrap text-[length:var(--text-h2)] font-light leading-[1] tracking-[-0.035em] tabular-nums text-white">{item.price}</p>
                  {item.period && <p className="whitespace-nowrap text-[length:var(--text-small)] font-mono text-zinc-400">{item.period}</p>}
                </div>
              )}

              {item.description && <p className="text-balance text-[length:var(--text-body)] leading-[1.45] text-zinc-300">{item.description}</p>}

              {item.specs && item.specs.length > 0 && (
                <ul className="flex flex-col border-t border-zinc-800 mt-auto pt-4">
                  {item.specs.map((spec, s) => (
                    <li key={s} className="flex flex-col gap-1 border-b border-zinc-800 py-2.5 text-[length:var(--text-small)]">
                      <p className="font-mono text-[length:var(--text-label)] uppercase text-zinc-400">{spec.label}</p>
                      <p className="text-white">{spec.value}</p>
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

        {carePlans && carePlans.length > 0 && (
          <div className="flex flex-col gap-5 border-t border-border pt-8">
            <div className="flex flex-col gap-1.5">
              {carePlansTag && (
                <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  {carePlansTag}
                </BlurReveal>
              )}
              {carePlansTitle && (
                <BlurReveal as="h3" words={carePlansTitle} delay={0.05} className="text-[length:var(--text-h2)] font-light text-foreground" />
              )}
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {carePlans.map((plan, index) => (
                <BlurReveal
                  key={index}
                  as="article"
                  delay={0.1 + index * 0.1}
                  className="flex h-full flex-col justify-between gap-5 border border-zinc-800 bg-black p-[1.375rem] lg:p-6 text-white"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-baseline justify-between gap-4 border-b border-zinc-800 pb-3">
                      <h4 className="text-[length:var(--text-h3)] font-light text-white">{plan.title}</h4>
                      <div className="flex items-baseline gap-1">
                        <span className="text-[length:var(--text-h2)] font-light tracking-[-0.035em] text-white">{plan.price}</span>
                        {plan.period && <span className="font-mono text-[length:var(--text-small)] text-zinc-400">{plan.period}</span>}
                      </div>
                    </div>
                    <p className="text-balance text-[length:var(--text-body)] leading-[1.45] text-zinc-300">{plan.description}</p>
                  </div>

                  {plan.features && plan.features.length > 0 && (
                    <ul className="flex flex-col border-t border-zinc-800/80 pt-3 gap-2">
                      {plan.features.map((feat, f) => (
                        <li key={f} className="flex items-center gap-2 text-[length:var(--text-small)] text-zinc-300">
                          <span className="text-zinc-500 font-mono text-[length:var(--text-label)]">✦</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </BlurReveal>
              ))}
            </div>
          </div>
        )}

        {(paymentTerms || careNotes || hostingTerms) && (
          <BlurReveal delay={0.3} className="grid grid-cols-1 gap-3 border-t border-border pt-6 md:grid-cols-2">
            {paymentTerms && (
              <div className="flex flex-col gap-1.5 border border-zinc-800 bg-black/60 p-4.5 lg:p-5">
                <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-zinc-400">
                  Payment Structure
                </p>
                <p className="text-[length:var(--text-body)] leading-[1.45] font-light text-zinc-200">
                  {paymentTerms}
                </p>
              </div>
            )}
            {(careNotes || hostingTerms) && (
              <div className="flex flex-col gap-1.5 border border-zinc-800 bg-black/60 p-4.5 lg:p-5">
                <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-zinc-400">
                  Plan Terms & Details
                </p>
                <p className="text-[length:var(--text-body)] leading-[1.45] font-light text-zinc-200">
                  {careNotes || hostingTerms}
                </p>
              </div>
            )}
          </BlurReveal>
        )}
      </div>
    </section>
  );
}

