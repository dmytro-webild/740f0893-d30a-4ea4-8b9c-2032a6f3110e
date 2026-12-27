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
    description: "Kyzyne Studio is based in South Florida. We work with local service businesses across South Florida as well as service businesses nationwide.",
  },
  {
    title: "How do consultations work—virtual or in person?",
    description: "Virtual discovery consultations are available nationwide. In-person discovery is available by request for serious South Florida prospects, subject to availability and an agreed location (such as your business or a public meeting place). There is no walk-in office. Submitting the form requests a consultation—it is not confirmed until personally arranged by Jakai.",
  },
  {
    title: "Who will we work with directly during our build?",
    description: "You work directly with founder Jakai Flagg from discovery to launch. No account managers, middle layers, or handoffs to junior teams.",
  },
  {
    title: "Are SEO, CRM follow-up, and marketing included in website packages?",
    description: "Core website packages include custom responsive design, lead/quote capture, and basic on-page SEO setup. Ongoing SEO campaigns, CRM setup and customer follow-up, workflow integrations, marketing campaigns, landing pages, booking tools, e-commerce, and full copywriting are optional and quoted separately. We do not guarantee revenue, search rankings, or lead volume.",
  },
  {
    title: "What is the typical timeline for a studio build?",
    description: "Starter Sites typically take 5–7 calendar days, Growth Sites 7–14 calendar days, and Premium Custom Builds 3–4 weeks. Timelines start once we have your deposit and all required content. Custom features and delays in feedback can extend the schedule.",
  },
  {
    title: "How does payment work, and are Care plans required?",
    description: "Website builds are 50% to book the project and 50% after final approval, before launch. Care ($59/mo) and Care Plus ($99/mo) are optional and month-to-month—you never have to commit to a long-term retainer.",
  },
  {
    title: "What is included in project handoff and client ownership?",
    description: "You own your domain. Your written proposal lists the exact deliverables, approved scope, files, accounts included in your handoff, and any hosting requirements before any deposit is paid.",
  },
  {
    title: "How do we request a quote or consultation?",
    description: "Use the inquiry form below (you can choose virtual, in-person South Florida, or not sure), email founder Jakai Flagg directly at Kyzyne.studio@gmail.com, or call 240-802-0625.",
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
      <div className="mx-auto flex w-[var(--container)] flex-col items-center border border-border bg-[color-mix(in_srgb,var(--background)_92%,transparent)] p-6 lg:p-8">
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
              <li key={item.title} className="border-b border-border">
                <h3 className="m-0 font-normal">
                  <button
                    type="button"
                    id={`${id}-q${i}`}
                    aria-expanded={expanded}
                    aria-controls={`${id}-a${i}`}
                    onClick={() => setOpen(expanded ? null : i)}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 sm:gap-5 py-4 sm:py-5 text-left text-[length:var(--text-label)] uppercase tracking-[0.03em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
                  >
                    <span className="text-balance font-mono text-[length:var(--text-small)] font-normal text-foreground">{item.title}</span>
                    <span aria-hidden="true" className="relative size-3 flex-none block">
                      <span className="absolute inset-x-0 top-1/2 h-px bg-current block" />
                      <span className={`absolute inset-x-0 top-1/2 h-px bg-current transition-transform duration-[400ms] ease-[var(--ease-out)] block ${expanded ? "rotate-0" : "rotate-90"}`} />
                    </span>
                  </button>
                </h3>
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
