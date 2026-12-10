import { useState } from "react";
import BlurReveal from "@/components/kit/BlurReveal";
import { useSiteForm } from "@/components/kit/submitForm";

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

export default function ContactUnderlineForm({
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
}: ContactUnderlineFormProps) {
  const [activeService, setActiveService] = useState(0);
  const [activeBudget, setActiveBudget] = useState(1);
  const form = useSiteForm();

  return (
    <section id="contact" data-drift="hero" aria-label={ariaLabel ?? title} className={`relative py-[var(--section-space)] text-foreground ${className ?? ""}`}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)] border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-6 lg:p-8 backdrop-blur-[14px]">
        <div className="flex flex-col gap-3 border-b border-border pb-6">
          <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
            06 / INITIATE PROJECT
          </BlurReveal>
          <BlurReveal as="h2" words={title} delay={0.05} className="max-w-3xl text-balance text-[length:var(--text-h2)] font-light" />
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Form Side */}
          <form onSubmit={form.onSubmit} className="flex flex-col gap-6 lg:col-span-8">
            {form.honeypot}

            {fields.map((field) => (
              <BlurReveal key={field.name} className="flex flex-col gap-2">
                <label htmlFor={field.name} className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">
                  {field.required ? `${field.label} *` : field.label}
                </label>
                {field.type === "textarea" ? (
                  <textarea
                    id={field.name}
                    name={field.name}
                    placeholder={field.placeholder}
                    required={field.required}
                    rows={3}
                    className="w-full border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-foreground outline-none transition-colors focus:border-foreground focus-visible:ring-1 focus-visible:ring-foreground placeholder:text-muted-foreground/40"
                  />
                ) : (
                  <input
                    id={field.name}
                    name={field.name}
                    type={field.type ?? "text"}
                    placeholder={field.placeholder}
                    required={field.required}
                    className="w-full border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-foreground outline-none transition-colors focus:border-foreground focus-visible:ring-1 focus-visible:ring-foreground placeholder:text-muted-foreground/40"
                  />
                )}
              </BlurReveal>
            ))}

            {/* Service Package Selection */}
            {services.length > 0 && (
              <BlurReveal className="flex flex-col gap-2 pt-2">
                <p className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">{servicesLabel} *</p>
                <div className="flex flex-wrap gap-2">
                  {services.map((service, i) => (
                    <button
                      key={`${service}-${i}`}
                      type="button"
                      aria-pressed={activeService === i}
                      onClick={() => setActiveService(i)}
                      className={`min-h-[2.5rem] border px-3.5 font-mono text-[length:var(--text-label)] uppercase transition-colors cursor-pointer ${
                        activeService === i ? "border-foreground text-foreground bg-foreground/10" : "border-border text-muted-foreground hover:border-foreground"
                      }`}
                    >
                      {service}
                    </button>
                  ))}
                </div>
                <input type="hidden" name="service" value={services[activeService] ?? ""} />
              </BlurReveal>
            )}

            {/* Budget Range Selection */}
            {budgets.length > 0 && (
              <BlurReveal className="flex flex-col gap-2 pt-2">
                <p className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">{budgetsLabel} *</p>
                <div className="flex flex-wrap gap-2">
                  {budgets.map((b, i) => (
                    <button
                      key={`${b}-${i}`}
                      type="button"
                      aria-pressed={activeBudget === i}
                      onClick={() => setActiveBudget(i)}
                      className={`min-h-[2.5rem] border px-3.5 font-mono text-[length:var(--text-label)] uppercase transition-colors cursor-pointer ${
                        activeBudget === i ? "border-foreground text-foreground bg-foreground/10" : "border-border text-muted-foreground hover:border-foreground"
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
                <input type="hidden" name="budget" value={budgets[activeBudget] ?? ""} />
              </BlurReveal>
            )}

            {button && (
              <BlurReveal className="pt-4">
                <button type="submit" disabled={form.sent || form.sending} className="btn-primary w-full sm:w-auto">
                  <span className="btn-label">{form.sent ? successText : form.sending ? sendingText : form.failed ? errorText : button.text}</span>
                </button>
              </BlurReveal>
            )}
          </form>

          {/* Sidebar Contact Info */}
          <div className="lg:col-span-4 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-border pt-8 lg:pt-0 lg:pl-8 font-mono text-[length:var(--text-label)]">
            <div className="flex flex-col gap-6">
              <div>
                <h4 className="uppercase text-muted-foreground">Founder Contact</h4>
                <p className="mt-1 font-heading text-[length:var(--text-h3)] text-foreground font-light">Jakai Flagg</p>
                <p className="text-muted-foreground">Lead Design Engineer</p>
              </div>

              <div>
                <h4 className="uppercase text-muted-foreground">Studio Email</h4>
                <a href="mailto:Kyzyne.studio@gmail.com" className="mt-1 block text-foreground hover:underline">
                  Kyzyne.studio@gmail.com
                </a>
              </div>

              <div>
                <h4 className="uppercase text-muted-foreground">Direct Phone</h4>
                <a href="tel:2408020625" className="mt-1 block text-foreground hover:underline">
                  240-802-0625
                </a>
              </div>

              <div>
                <h4 className="uppercase text-muted-foreground">Studio HQ</h4>
                <p className="mt-1 text-muted-foreground">South Florida · Partnering with ambitious local businesses nationwide</p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-border text-muted-foreground">
              <p>Direct responses within 24 hours.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
