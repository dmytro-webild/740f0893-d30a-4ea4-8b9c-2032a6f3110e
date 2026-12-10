import { Fragment } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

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
      { label: "Art Direction", value: "Bespoke WebGL & 3D K stage" },
      { label: "Deliverables", value: "Complete design system" },
    ],
    button: { text: "Select Flagship", href: "#contact" },
  },
];

const PricingScopeColumns = ({
  tag = "04 / STUDIO SERVICES & SCOPE",
  title = "Transparent scope. Direct investment.",
  description = "No bloated agency retainers. Every build includes direct founder engineering, responsive optimization, and clean code delivery.",
  items = DEFAULT_PLANS,
  ariaLabel,
  className,
}: PricingScopeColumnsProps) => {
  const reduce = useReducedMotion() ?? false;
  const kit = useKitMotion();
  const words = title ? title.split(/\s+/) : [];
  const labelSteps = tag.length;

  return (
    <section
      aria-label={ariaLabel ?? title ?? "Pricing"}
      className={cn("relative py-[var(--section-space)] text-foreground", className)}
    >
      <div className="kit-glass mx-auto flex w-[var(--container)] flex-col p-[1.375rem] lg:p-[clamp(2rem,3vw,3rem)]">
        <div className="flex items-center gap-[0.875rem]">
          <motion.p
            initial={reduce ? false : { clipPath: "inset(0% 100% 0% 0%)" }}
            whileInView={{ clipPath: "" }}
            viewport={{ once: true }}
            transition={{ duration: labelSteps * 0.02, ease: (t: number) => Math.ceil(t * labelSteps) / labelSteps }}
            className="whitespace-nowrap font-mono text-[length:var(--text-label)] uppercase leading-[1.5] text-accent"
          >
            {tag}
          </motion.p>
        </div>

        <div className="mt-[1.75rem] lg:mt-[2.5rem]">
          <div className="flex min-w-0 flex-col gap-[1.5rem] lg:flex-row lg:items-end lg:justify-between lg:gap-[3rem]">
            <h2 className="max-w-[12em] text-balance font-heading text-[length:var(--text-h2)] [overflow-wrap:anywhere]">
              {words.map((word, i) => (
                <Fragment key={i}>
                  <div className="-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-bottom">
                    <motion.div
                      initial={reduce ? false : { y: "110%" }}
                      whileInView={{ y: "0%" }}
                      viewport={{ once: true }}
                      transition={{ duration: kit.base, ease: kit.ease, delay: labelSteps * 0.02 + i * 0.04 }}
                      className="inline-block"
                    >
                      {word}
                    </motion.div>
                  </div>
                  {i < words.length - 1 && " "}
                </Fragment>
              ))}
            </h2>
            {description && (
              <motion.p
                initial={reduce ? false : { opacity: 0, y: "1rem" }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: kit.base, ease: kit.ease, delay: 0.2 }}
                className="max-w-[40rem] text-balance text-[length:var(--text-body)] leading-[1.5] text-muted-foreground"
              >
                {description}
              </motion.p>
            )}
          </div>
        </div>

        <ul className="mt-[clamp(1.5rem,3vw,3rem)] grid grid-cols-1 gap-[0.75rem] lg:grid-cols-[repeat(auto-fit,minmax(16rem,1fr))] lg:gap-[1rem]">
          {items.map((item, index) => (
            <motion.li
              key={index}
              initial={reduce ? false : "hide"}
              whileInView="show"
              viewport={{ once: true, margin: "" }}
              className="h-full"
            >
              <motion.div
                variants={{
                  hide: { opacity: 0, y: 24 },
                  show: { opacity: 1, y: 0, transition: { duration: kit.slow, ease: kit.ease, delay: index * 0.08 } },
                }}
                className={cn(
                  "kit-card flex h-full flex-col p-[clamp(1.25rem,1.8vw,1.5rem)] [container-type:inline-size] relative",
                  item.highlighted && "border border-accent"
                )}
              >
                {item.highlighted && (
                  <span className="absolute -top-3 left-4 border border-accent bg-accent px-3 py-0.5 font-mono text-[0.65rem] font-bold uppercase tracking-widest text-accent-foreground">
                    Most Popular
                  </span>
                )}
                <h3 className="font-heading text-balance text-[length:var(--text-h3)] leading-[1.1] [overflow-wrap:anywhere]">{item.title}</h3>
                {item.description && <p className="mt-[1rem] text-[length:var(--text-body)] leading-[1.5] text-muted-foreground">{item.description}</p>}
                <p className="mt-[clamp(2rem,3vw,3rem)] whitespace-nowrap font-heading text-[length:min(var(--text-h2),17cqi)] leading-[1] tracking-[var(--heading-tracking)]">{item.price}</p>
                {item.period && <p className="mt-[0.75rem] whitespace-nowrap font-mono text-[length:var(--text-label)] uppercase leading-[1.5] text-accent">{item.period}</p>}
                {item.specs && item.specs.length > 0 && (
                  <ul className="mt-[clamp(1.75rem,2.5vw,2.5rem)] flex flex-col gap-[1.5rem] border-t border-border pt-[1.5rem]">
                    {item.specs.map((spec, s) => (
                      <li key={s} className="flex flex-col gap-[0.5rem]">
                        <p className="font-mono text-[length:var(--text-label)] uppercase leading-[1.5] text-accent">{spec.label}</p>
                        <p className="text-[length:var(--text-body)] leading-[1.4] [overflow-wrap:anywhere]">{spec.value}</p>
                      </li>
                    ))}
                  </ul>
                )}
                {item.button && (
                  <div className="mt-auto pt-[clamp(2rem,3vw,2.5rem)]">
                    <a href={item.button.href} className={item.highlighted ? "btn-primary w-full justify-between !px-[1.25rem] !py-[1rem]" : "btn-secondary w-full justify-between !px-[1.25rem] !py-[1rem]"}>
                      <span className="btn-label">{item.button.text}</span>
                      <svg aria-hidden="true" viewBox="0 0 12 12" className="size-[0.75rem]" fill="none" stroke="currentColor" strokeWidth="1.3">
                        <path d="M2.5 9.5l7-7M3.5 2.5h5.5V8" />
                      </svg>
                    </a>
                  </div>
                )}
              </motion.div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default PricingScopeColumns;
