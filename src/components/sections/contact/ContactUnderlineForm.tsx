import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Field = { name: string; label: string; type?: "text" | "email" | "tel" | "textarea"; placeholder?: string; required?: boolean };

type ContactUnderlineFormProps = {
  title?: string;
  fields?: Field[];
  servicesLabel?: string;
  services?: string[];
  budgetsLabel?: string;
  budgets?: string[];
  button?: { text: string };
  successText?: string;
  sendingText?: string;
  errorText?: string;
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_FIELDS: Field[] = [
  { name: "name", label: "Full Name", placeholder: "Jakai Flagg", required: true },
  { name: "email", label: "Email Address", type: "email", placeholder: "", required: true },
  { name: "business", label: "Business / Brand Name", placeholder: "Your company or local business", required: true },
  { name: "goals", label: "Project Goals & Scope", type: "textarea", placeholder: "Tell us about your target audience, timeline, and what success looks like.", required: true },
];

const DEFAULT_SERVICES = ["Starter Site", "Growth Site", "Premium Custom Build", "Brand Strategy"];
const DEFAULT_BUDGETS = ["$3,000 – $5,000", "$5,000 – $10,000", "$10,000 – $20,000", "$20,000+"];

const ContactUnderlineForm = ({
  title = "Start your Kyzyne project.",
  fields = DEFAULT_FIELDS,
  servicesLabel = "Service Tier",
  services = DEFAULT_SERVICES,
  budgetsLabel = "Investment Budget",
  budgets = DEFAULT_BUDGETS,
  button = { text: "Submit Project Inquiry" },
  successText = "Inquiry Sent to Founder",
  sendingText = "Transmitting Inquiry...",
  errorText = "Submission Failed — Please Retry",
  ariaLabel,
  className,
}: ContactUnderlineFormProps) => {
  const reduce = !!useReducedMotion();
  const live = !reduce;
  const { ease, base, slow } = useKitMotion();
  const [activeService, setActiveService] = useState(0);
  const [activeBudget, setActiveBudget] = useState(1);
  const form = useSiteForm();
  const words = title.trim().split(/\s+/);
  const rise = (i: number) => ({ hidden: { opacity: 0, y: 24 }, shown: { opacity: 1, y: 0, transition: { duration: slow * 0.7, ease, delay: 0.1 + i * 0.06 } } });
  const wipe = (i: number) => ({ hidden: { clipPath: "inset(0 100% 0 0)" }, shown: { clipPath: "inset(0 0% 0 0)", transition: { duration: slow, ease, delay: 0.15 + i * 0.06 } } });

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="kit-glass mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)] p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)]">
        <div className="flex flex-col gap-3">
          <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent">06 / INITIATE PROJECT</p>
          <motion.h2
            aria-label={title}
            initial={live ? "hidden" : false}
            whileInView="shown"
            viewport={{ once: true, amount: 0.5 }}
            className="flex max-w-[14em] flex-wrap gap-x-[0.25em] font-heading text-[length:var(--text-h1)] leading-tight"
          >
            {words.map((word, i) => (
              <div key={`${word}-${i}`} aria-hidden="true" className="overflow-hidden pb-[0.15em] -mb-[0.15em]">
                <motion.div variants={{ hidden: { y: "110%" }, shown: { y: "0%", transition: { duration: slow, ease, delay: i * 0.04 } } }} className="whitespace-nowrap">
                  {word}
                </motion.div>
              </div>
            ))}
          </motion.h2>
        </div>

        <div className="grid gap-[clamp(1.5rem,3vw,3rem)] lg:grid-cols-12 lg:gap-[var(--gap)]">
          {/* Form Side */}
          <motion.form
            onSubmit={form.onSubmit}
            initial={live ? "hidden" : false}
            whileInView="shown"
            viewport={{ once: true }}
            className="flex flex-col gap-[clamp(1.5rem,2.4vw,2rem)] lg:col-span-8"
          >
            {form.honeypot}

            {fields.map((field, i) => (
              <motion.label key={field.name} variants={rise(i)} className="group flex flex-col gap-[0.75rem]">
                <p className="font-mono text-[length:var(--text-label)] uppercase leading-[1.2] tracking-[var(--label-tracking)] text-muted-foreground group-focus-within:text-accent transition-colors">
                  {field.required ? `${field.label} *` : field.label}
                </p>
                {field.type === "textarea" ? (
                  <textarea
                    name={field.name}
                    placeholder={field.placeholder}
                    required={field.required}
                    rows={3}
                    className="w-full resize-none bg-transparent pb-[0.75rem] text-[length:var(--text-body-lg)] leading-[1.3] tracking-[-0.03em] text-foreground outline-none placeholder:text-muted-foreground/50"
                  />
                ) : (
                  <input
                    name={field.name}
                    type={field.type ?? "text"}
                    placeholder={field.placeholder}
                    required={field.required}
                    className="w-full bg-transparent pb-[0.75rem] text-[length:var(--text-body-lg)] leading-[1.3] tracking-[-0.03em] text-foreground outline-none placeholder:text-muted-foreground/50"
                  />
                )}
                <motion.div variants={wipe(i)} aria-hidden="true" className="-mt-[0.75rem] h-px w-full bg-border transition-colors duration-300 group-focus-within:bg-accent" />
              </motion.label>
            ))}

            {/* Service Package Selection */}
            {services.length > 0 && (
              <motion.fieldset
                initial={live ? { opacity: 0, y: 24 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: slow * 0.5, ease }}
                className="flex flex-col gap-[0.75rem]"
              >
                <legend className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-1">{servicesLabel} *</legend>
                <div className="flex flex-wrap gap-[0.5rem]">
                  {services.map((service, i) => (
                    <button
                      key={`${service}-${i}`}
                      type="button"
                      aria-pressed={activeService === i}
                      onClick={() => setActiveService(i)}
                      className={cn(
                        "min-h-[2.75rem] whitespace-nowrap border px-[0.875rem] font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] transition-colors cursor-pointer",
                        activeService === i ? "border-accent text-accent font-bold bg-accent/10" : "border-border text-muted-foreground hover:border-foreground hover:text-foreground",
                      )}
                      style={{ transitionDuration: `${base * 0.5}s` }}
                    >
                      {service}
                    </button>
                  ))}
                </div>
                <input type="hidden" name="service" value={services[activeService] ?? ""} />
              </motion.fieldset>
            )}

            {/* Budget Range Selection */}
            {budgets.length > 0 && (
              <motion.fieldset
                initial={live ? { opacity: 0, y: 24 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: slow * 0.5, ease }}
                className="flex flex-col gap-[0.75rem]"
              >
                <legend className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-1">{budgetsLabel} *</legend>
                <div className="flex flex-wrap gap-[0.5rem]">
                  {budgets.map((b, i) => (
                    <button
                      key={`${b}-${i}`}
                      type="button"
                      aria-pressed={activeBudget === i}
                      onClick={() => setActiveBudget(i)}
                      className={cn(
                        "min-h-[2.75rem] whitespace-nowrap border px-[0.875rem] font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] transition-colors cursor-pointer",
                        activeBudget === i ? "border-accent text-accent font-bold bg-accent/10" : "border-border text-muted-foreground hover:border-foreground hover:text-foreground",
                      )}
                      style={{ transitionDuration: `${base * 0.5}s` }}
                    >
                      {b}
                    </button>
                  ))}
                </div>
                <input type="hidden" name="budget" value={budgets[activeBudget] ?? ""} />
              </motion.fieldset>
            )}

            {button && (
              <motion.div
                initial={live ? { opacity: 0, y: 24 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: slow * 0.5, ease }}
                className="pt-[0.5rem]"
              >
                <button type="submit" disabled={form.sent || form.sending} aria-live="polite" className="btn-primary w-full lg:w-auto lg:min-w-[15rem]">
                  <span className="btn-label">{form.sent ? successText : form.sending ? sendingText : form.failed ? errorText : button.text}</span>
                </button>
              </motion.div>
            )}
          </motion.form>

          {/* Sidebar Contact Info */}
          <div className="lg:col-span-4 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-border pt-8 lg:pt-0 lg:pl-10">
            <div className="flex flex-col gap-6">
              <div>
                <h4 className="font-mono text-[length:var(--text-label)] uppercase text-accent tracking-widest">Founder Contact</h4>
                <p className="mt-2 font-heading text-[length:var(--text-body-lg)] text-foreground font-bold">Jakai Flagg</p>
                <p className="text-[length:var(--text-small)] text-muted-foreground">Lead Design Engineer</p>
              </div>

              <div>
                <h4 className="font-mono text-[length:var(--text-label)] uppercase text-accent tracking-widest">Studio Email</h4>
                <a href="mailto:Kyzyne.studio@gmail.com" className="mt-1 block font-mono text-[length:var(--text-body)] text-foreground hover:text-accent transition-colors">
                  Kyzyne.studio@gmail.com
                </a>
              </div>

              <div>
                <h4 className="font-mono text-[length:var(--text-label)] uppercase text-accent tracking-widest">Direct Line</h4>
                <a href="tel:2408020625" className="mt-1 block font-mono text-[length:var(--text-body)] text-foreground hover:text-accent transition-colors">
                  240-802-0625
                </a>
              </div>

              <div>
                <h4 className="font-mono text-[length:var(--text-label)] uppercase text-accent tracking-widest">Studio HQ</h4>
                <p className="mt-1 text-[length:var(--text-small)] text-muted-foreground">South Florida • Partnering with ambitious local businesses nationwide</p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-border font-mono text-[length:var(--text-label)] text-muted-foreground">
              <p>Responses guaranteed within 24 hours.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUnderlineForm;
