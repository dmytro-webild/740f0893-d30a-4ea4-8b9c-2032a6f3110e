import BlurReveal from "@/components/kit/BlurReveal";
import RollingNumber from "@/components/kit/RollingNumber";
import DotArrowFillButton from "@/components/showcase/DotArrowFillButton";
import { trackPackageSelected } from "@/utils/analytics";

const renderAnimatedPrice = (price: string) => {
  const match = price.match(/^(.*?)\$(\d[\d,]*(?:\.\d+)?)(.*)$/);
  if (!match) return price;
  const [, before, numStr, after] = match;
  const num = Number(numStr.replace(/,/g, ""));
  if (!Number.isFinite(num)) return price;
  const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
  return (
    <span className="inline-flex items-baseline flex-wrap gap-x-1">
      {before && <span>{before.trim()}</span>}
      <RollingNumber value={num} prefix="$" suffix={after} decimals={decimals} />
    </span>
  );
};

type Spec = { label: string; value: string };

type Plan = {
  title: string;
  badge?: string;
  description?: string;
  price: string;
  period?: string;
  timeline?: string;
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

const DEFAULT_PLANS: Plan[] = [
  {
    title: "Starter Site",
    price: "$695",
    period: "USD / Single page build",
    timeline: "Timeline: 5–7 days",
    description: "One page, mobile-friendly layout, basic contact or quote form, basic SEO setup, and one round of revisions. Client supplies copy and photos.",
    specs: [
      { label: "Scope", value: "One page build" },
      { label: "Layout", value: "Mobile-friendly responsive layout" },
      { label: "Form", value: "Basic contact or quote form" },
      { label: "SEO", value: "Basic SEO setup" },
      { label: "Revisions", value: "One round of revisions" },
      { label: "Content", value: "Client supplies copy and photos" },
    ],
    button: { text: "Request Starter Quote", href: "#contact" },
  },
  {
    title: "Growth Site",
    badge: "RECOMMENDED",
    price: "$1,095",
    period: "USD / Multi-page build",
    timeline: "Timeline: 7–14 days",
    highlighted: true,
    description: "Up to three pages and a tested inquiry form.",
    specs: [
      { label: "Scope", value: "Up to three pages" },
      { label: "Copywriting", value: "Light copy editing" },
      { label: "Revisions", value: "Two rounds of revisions" },
      { label: "Inquiry System", value: "Tested inquiry form" },
      { label: "Best For", value: "Growing local service businesses" },
    ],
    button: { text: "Request Growth Quote", href: "#contact" },
  },
  {
    title: "Premium Custom Build",
    price: "Starts at $1,495",
    period: "USD / Tailored Scope",
    timeline: "Timeline: 3–4 weeks",
    description: "Up to five pages, dedicated service pages, and inquiry tracking.",
    specs: [
      { label: "Scope", value: "Up to five pages" },
      { label: "Architecture", value: "Dedicated service pages" },
      { label: "Analytics", value: "Inquiry tracking" },
      { label: "Custom Add-Ons", value: "Quote booking, e-commerce, CRM & full copywriting separately" },
    ],
    button: { text: "Request Premium Quote", href: "#contact" },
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
  tag = "TIERED INVESTMENT SCOPE",
  title = "Transparent scope. Direct investment.",
  description = "No bloated agency retainers. Every build includes direct founder engineering and responsive optimization. You own your domain. Your proposal lists the files and accounts included in your handoff and any hosting requirements.",
  items = DEFAULT_PLANS,
  paymentTerms = "50% to book the project and 50% after final approval, before launch.",
  carePlansTag = "HOSTING & CARE PLANS",
  carePlansTitle = "Optional Hosting & Care",
  carePlans = DEFAULT_CARE_PLANS,
  careNotes = DEFAULT_CARE_NOTES,
  hostingTerms = "You own your domain. Your proposal lists the files and accounts included in your handoff and any hosting requirements.",
  ariaLabel,
  className,
}: PricingScopeColumnsProps) {
  return (
    <section data-drift="galaxy" aria-label={ariaLabel ?? title} className={`relative py-[var(--section-space)] text-foreground ${className ?? ""}`}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)] border border-border bg-[color-mix(in_srgb,var(--background)_92%,transparent)] p-6 lg:p-8">
        <div className="flex flex-col gap-4 border-b border-border pb-6">
          {tag && (
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {tag}
            </BlurReveal>
          )}
          <BlurReveal as="h2" words={title} delay={0.05} className="max-w-3xl text-balance text-[length:var(--text-h2)] font-light" />
          {description && (
            <BlurReveal as="p" delay={0.15} className="max-w-[65ch] text-balance text-[length:var(--text-body)] leading-[1.6] text-muted-foreground">
              {description}
            </BlurReveal>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <BlurReveal
              key={item.title}
              as="article"
              delay={(index % 3) * 0.1}
              className={`flex h-full flex-col gap-6 border bg-card p-6 lg:p-8 text-foreground ${item.highlighted ? "border-foreground shadow-lg" : "border-border"}`}
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="min-w-0 text-[length:var(--text-h3)] font-light text-foreground [overflow-wrap:anywhere]">{item.title}</h3>
                  {item.badge && (
                    <span className="shrink-0 rounded-full border border-white bg-white px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-wider text-black">
                      {item.badge}
                    </span>
                  )}
                </div>
              </div>

              {item.price && (
                <div className="flex flex-col gap-1.5 border-l border-border pl-3.5 min-w-0">
                  <p className="min-w-0 max-w-full text-[clamp(1.15rem,0.85rem+0.75vw,var(--text-h2))] font-light leading-[1.1] tracking-[-0.035em] tabular-nums text-foreground whitespace-nowrap [overflow-wrap:anywhere]">
                    {renderAnimatedPrice(item.price)}
                  </p>
                  {item.period && <p className="whitespace-nowrap text-[length:var(--text-small)] font-mono text-muted-foreground">{item.period}</p>}
                  {item.timeline && <p className="whitespace-nowrap text-[length:var(--text-small)] font-mono text-muted-foreground font-medium">{item.timeline}</p>}
                </div>
              )}

              {item.description && <p className="text-balance text-[length:var(--text-body)] leading-[1.6] text-muted-foreground">{item.description}</p>}

              {item.specs && item.specs.length > 0 && (
                <ul className="flex flex-col border-t border-border mt-auto pt-4">
                  {item.specs.map((spec) => (
                    <li key={spec.label} className="flex flex-col gap-1 border-b border-border/60 py-2.5 text-[length:var(--text-small)]">
                      <p className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">{spec.label}</p>
                      <p className="text-foreground">{spec.value}</p>
                    </li>
                  ))}
                </ul>
              )}

              {item.button &&
                (item.highlighted ? (
                  <DotArrowFillButton
                    text={item.button.text}
                    href={item.button.href}
                    onClick={() => {
                      trackPackageSelected(item.title, "pricing_section");
                      window.dispatchEvent(
                        new CustomEvent("kyzyne:select-package", {
                          detail: { packageIndex: index, packageName: item.title },
                        }),
                      );
                    }}
                    className="mt-auto w-full"
                  />
                ) : (
                  <a
                    href={item.button.href}
                    onClick={() => {
                      trackPackageSelected(item.title, "pricing_section");
                      window.dispatchEvent(
                        new CustomEvent("kyzyne:select-package", {
                          detail: { packageIndex: index, packageName: item.title },
                        }),
                      );
                    }}
                    className="btn-secondary btn-accent-sweep mt-auto w-full justify-center transition-transform duration-100 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                  >
                    <span className="btn-label">{item.button.text}</span>
                  </a>
                ))}
            </BlurReveal>
          ))}
        </div>

        <BlurReveal delay={0.15} className="border border-border bg-card/70 px-5 py-4 text-[length:var(--text-small)] leading-[1.6] text-muted-foreground space-y-1.5">
          <p>
            <span className="font-mono uppercase text-[length:var(--text-label)] text-foreground mr-2">Optional &amp; Quoted Separately:</span>
            Ongoing SEO campaigns, CRM setup and customer follow-up, workflow integrations, marketing campaigns and landing pages, booking tools, e-commerce, and full copywriting are scoped separately from core website packages based on your goals.
          </p>
          <p className="text-xs font-mono text-muted-foreground">
            Basic on-page SEO setup is included in core packages. No guarantees are made regarding revenue, search rankings, or lead volume.
          </p>
        </BlurReveal>

        {carePlans && carePlans.length > 0 && (
          <div className="flex flex-col gap-6 border-t border-border pt-8">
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

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {carePlans.map((plan, index) => (
                <BlurReveal
                  key={plan.title}
                  as="article"
                  delay={0.1 + index * 0.1}
                  className="flex h-full flex-col justify-between gap-5 border border-border bg-card p-6 lg:p-8 text-foreground"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-baseline justify-between gap-4 border-b border-border pb-3">
                      <h4 className="text-[length:var(--text-h3)] font-light text-foreground">{plan.title}</h4>
                      <div className="flex items-baseline gap-1">
                        <span className="text-[length:var(--text-h2)] font-light tracking-[-0.035em] text-foreground">
                          {renderAnimatedPrice(plan.price)}
                        </span>
                        {plan.period && <span className="font-mono text-[length:var(--text-small)] text-muted-foreground">{plan.period}</span>}
                      </div>
                    </div>
                    <p className="text-balance text-[length:var(--text-body)] leading-[1.6] text-muted-foreground">{plan.description}</p>
                  </div>

                  {plan.features && plan.features.length > 0 && (
                    <ul className="flex flex-col border-t border-border pt-3 gap-2">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2 text-[length:var(--text-small)] text-foreground">
                          <span className="text-accent font-mono text-[length:var(--text-label)]" aria-hidden="true">✦</span>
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
          <BlurReveal delay={0.3} className="grid grid-cols-1 gap-6 border-t border-border pt-6 md:grid-cols-2">
            {paymentTerms && (
              <div className="flex flex-col gap-1.5 border border-border bg-card p-5 lg:p-6">
                <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  Payment Structure
                </p>
                <p className="text-[length:var(--text-body)] leading-[1.6] font-light text-foreground">
                  {paymentTerms}
                </p>
              </div>
            )}
            {(careNotes || hostingTerms) && (
              <div className="flex flex-col gap-1.5 border border-border bg-card p-5 lg:p-6">
                <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  Plan Terms & Details
                </p>
                <p className="text-[length:var(--text-body)] leading-[1.6] font-light text-foreground">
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

