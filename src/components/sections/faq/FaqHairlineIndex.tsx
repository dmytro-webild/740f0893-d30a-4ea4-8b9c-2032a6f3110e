import { useId, useState } from "react";
import BlurReveal from "@/components/kit/BlurReveal";
import WeightShiftHeading from "@/components/showcase/WeightShiftHeading";

type Question = { title: string; description: string };

type FaqHairlineIndexProps = {
  tag?: string;
  title?: string;
  items?: Question[];
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_QUESTIONS: Question[] = [
  {
    title: "Where is Kyzyne Studio based, and do you take non-Florida clients?",
    description: "Kyzyne is based in South Florida. We partner with local service businesses throughout South Florida as well as businesses nationwide.",
  },
  {
    title: "Who will we work with directly during our build?",
    description: "You work directly with founder Jakai Flagg from kickoff to launch. No account managers, middle layers, or handoffs to junior developers.",
  },
  {
    title: "Are SEO, CRM follow-up, and marketing included in website packages?",
    description: "Core website packages include basic SEO setup and mobile-first inquiry capture. Ongoing SEO campaigns, CRM integrations and customer follow-up, marketing campaigns, custom booking tools, e-commerce, and full copywriting are optional and quoted separately based on your goals.",
  },
  {
    title: "What is the typical timeline for a studio build?",
    description: "Starter Sites typically take 5–7 calendar days, Growth Sites 7–14 calendar days, and Premium Custom Builds 3–4 weeks. Timelines start once we have your deposit and all required content. Custom features and delays in feedback can extend the schedule.",
  },
  {
    title: "What is included in project handoff and hosting?",
    description: "You own your domain. Your proposal lists the files and accounts included in your handoff and any hosting requirements.",
  },
  {
    title: "How do we request a quote or consultation?",
    description: "Use the inquiry form below, email founder Jakai Flagg directly at Kyzyne.studio@gmail.com, or call 240-802-0625.",
  },
];

const STAR = "M11 2v18M2 11h18M4.6 4.6l12.8 12.8M17.4 4.6 4.6 17.4";

export default function FaqHairlineIndex({
  tag = "FREQUENTLY ASKED QUESTIONS",
  title = "Clear answers before kickoff.",
  items = DEFAULT_QUESTIONS,
  ariaLabel,
  className,
}: FaqHairlineIndexProps) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();

  return (
    <section data-drift="stars" aria-label={ariaLabel ?? title} className={`relative py-[var(--section-space)] text-foreground ${className ?? ""}`}>
      <div className="mx-auto flex w-[var(--container)] flex-col items-center border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-6 lg:p-8 backdrop-blur-[14px]">
        <svg viewBox="0 0 22 22" aria-hidden="true" className="mb-[1.125rem] size-[1.125rem] text-foreground">
          <path d={STAR} stroke="currentColor" strokeWidth="1.4" fill="none" />
        </svg>
        {tag && (
          <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-3">
            {tag}
          </BlurReveal>
        )}
        <WeightShiftHeading
          lines={[title ?? "Clear answers before kickoff."]}
          as="h2"
          min={300}
          max={600}
          reach={2.6}
          className="max-w-3xl text-center font-heading text-[length:var(--text-h2)] font-light text-foreground whitespace-normal sm:whitespace-nowrap"
        />
        <ul className="mt-[clamp(1.5rem,3vw,3rem)] w-full max-w-[42rem]">
          {items.map((item, i) => {
            const expanded = open === i;
            return (
              <li key={i} className="border-b border-border">
                <button
                  type="button"
                  id={`${id}-q${i}`}
                  aria-expanded={expanded}
                  aria-controls={`${id}-a${i}`}
                  onClick={() => setOpen(expanded ? null : i)}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 sm:gap-5 py-4 sm:py-5 text-left text-[length:var(--text-label)] uppercase tracking-[0.03em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
                >
                  <p className="text-balance font-mono text-[length:var(--text-small)] font-normal text-foreground">{item.title}</p>
                  <div aria-hidden="true" className="relative size-3 flex-none">
                    <div className="absolute inset-x-0 top-1/2 h-px bg-current" />
                    <div className={`absolute inset-x-0 top-1/2 h-px bg-current transition-transform duration-[400ms] ease-[var(--ease-out)] ${expanded ? "rotate-0" : "rotate-90"}`} />
                  </div>
                </button>
                <div
                  id={`${id}-a${i}`}
                  role="region"
                  aria-labelledby={`${id}-q${i}`}
                  className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out)] ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <p className={`max-w-[65ch] overflow-hidden text-[length:var(--text-small)] leading-[1.6] text-muted-foreground ${expanded ? "pb-5" : ""}`}>
                    {item.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
