import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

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
    description: "Kyzyne is headquartered in South Florida. We partner with ambitious local businesses throughout South Florida as well as high-growth brands nationwide.",
  },
  {
    title: "Who will we collaborate with directly during our build?",
    description: "You work directly with founder & principal design engineer Jakai Flagg on every milestone. No middle managers, junior developers, or bloated account agency tiers.",
  },
  {
    title: "What is the typical timeline for a studio build?",
    description: "Starter Site builds deploy in 2-3 weeks. Growth Site platforms take 3-4 weeks. Premium custom builds with bespoke WebGL/3D take 5-7 weeks.",
  },
  {
    title: "Do we own the full source code and design assets after launch?",
    description: "Yes, 100%. You receive complete ownership of all repository code, design tokens, asset packages, and production build files with zero ongoing platform lock-in.",
  },
  {
    title: "How do we schedule a free project discovery call?",
    description: "Fill out our project inquiry form above, email founder Jakai Flagg directly at Kyzyne.studio@gmail.com, or reach us at 240-802-0625.",
  },
];

const FaqHairlineIndex = ({
  tag = "07 / FREQUENTLY ASKED QUESTIONS",
  title = "Clear answers before kickoff.",
  items = DEFAULT_QUESTIONS,
  ariaLabel,
  className,
}: FaqHairlineIndexProps) => {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();
  const { ease, base, slow } = useKitMotion();
  const id = useId();
  const typing = (tag?.length ?? 0) * 0.02;
  const words = title.split(" ");

  return (
    <section
      aria-label={ariaLabel ?? title}
      className={cn("relative py-[var(--section-space)] text-[#0A1020]", className)}
    >
      <div className="bg-[#F7F5EF] border-y-4 border-[#D8C7A3] shadow-2xl mx-auto grid w-[var(--container)] gap-[clamp(1.5rem,3vw,3rem)] p-[1.5rem] lg:grid-cols-12 lg:gap-[var(--gap)] lg:p-[clamp(2.5rem,4vw,4rem)]">
        <div className="flex flex-col lg:col-span-5">
          {tag && (
            <div className="flex flex-wrap items-center gap-x-[14px] gap-y-1 font-mono text-[length:var(--text-label)] uppercase leading-[1.5] tracking-[var(--label-tracking)]">
              <motion.p
                initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
                whileInView={{ clipPath: "inset(0 0% 0 0)" }}
                viewport={{ once: true }}
                transition={{ duration: typing, ease: "linear" }}
                className="whitespace-nowrap text-[#D8C7A3] font-bold tracking-widest"
              >
                {tag}
              </motion.p>
            </div>
          )}
          <motion.h2
            aria-label={title}
            initial={reduce ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.04, delayChildren: 0.15 }}
            className="mt-6 max-w-[10em] font-heading text-[length:var(--text-h2)] leading-[1.02] text-[#0A1020] lg:mt-9"
          >
            {words.map((word, index) => (
              <div key={index} aria-hidden="true" className={cn("-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-top", index < words.length - 1 && "mr-[0.25em]")}>
                <motion.div variants={{ hidden: { y: "110%" }, show: { y: "0%" } }} transition={{ duration: slow, ease }} className="inline-block">
                  {word}
                </motion.div>
              </div>
            ))}
          </motion.h2>

          <div className="mt-8 p-4 bg-[#0A1020]/5 border border-[#0A1020]/10 rounded font-mono text-xs uppercase text-[#0A1020]/80 leading-relaxed">
            Have a custom requirement or specific system integration? Email <a href="mailto:Kyzyne.studio@gmail.com" className="text-[#D8C7A3] font-bold underline">Kyzyne.studio@gmail.com</a>
          </div>
        </div>
        <ul className="self-start border-t border-[#0A1020]/20 lg:col-span-7">
          {items.map((item, index) => {
            const isOpen = open === index;
            return (
              <li key={index} className="border-b border-[#0A1020]/20">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${id}-${index}`}
                  onClick={() => setOpen(isOpen ? null : index)}
                  className="grid w-full grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-[clamp(0.5rem,1.4vw,1.25rem)] py-[clamp(1.1rem,1.8vw,1.6rem)] text-left outline-none focus-visible:ring-2 focus-visible:ring-[#D8C7A3] lg:grid-cols-[4rem_1fr_auto] group"
                >
                  <p className="font-mono text-[length:var(--text-label)] leading-[1.5] text-[#D8C7A3] font-bold">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="min-w-0 font-heading text-balance text-[length:var(--text-h3)] leading-[1.1] tracking-[-0.03em] text-[#0A1020] group-hover:text-[#D8C7A3] transition-colors">{item.title}</h3>
                  <svg aria-hidden="true" viewBox="0 0 16 16" className="size-[clamp(0.875rem,1.2vw,1.125rem)] shrink-0 self-center text-[#D8C7A3]" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M1 8h14" />
                    <path d="M8 1v14" className={cn("origin-center transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]", isOpen && "scale-y-0")} />
                  </svg>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`${id}-${index}`}
                      initial={reduce ? false : { height: 0 }}
                      animate={{ height: "auto" }}
                      exit={reduce ? undefined : { height: 0 }}
                      transition={{ duration: base, ease }}
                      className="overflow-hidden"
                    >
                      <motion.div
                        initial={reduce ? false : { clipPath: "inset(0 0 100% 0)" }}
                        animate={{ clipPath: "inset(0 0 0% 0)" }}
                        transition={{ duration: base, ease }}
                        className="pb-[clamp(1.1rem,1.8vw,1.6rem)] pl-[calc(2.5rem+clamp(0.5rem,1.4vw,1.25rem))] pr-[clamp(2rem,4vw,3rem)] lg:pl-[calc(4rem+clamp(0.5rem,1.4vw,1.25rem))]"
                      >
                        <motion.p
                          initial={reduce ? false : { y: 16, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ duration: base, ease, delay: 0.1 }}
                          className="max-w-[34em] text-[length:var(--text-body)] leading-[1.55] text-[#0A1020]/80 font-sans"
                        >
                          {item.description}
                        </motion.p>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default FaqHairlineIndex;
