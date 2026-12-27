import { useState, useEffect } from "react";
import BlurReveal from "@/components/kit/BlurReveal";
import DotArrowFillButton from "@/components/showcase/DotArrowFillButton";
import { useSiteForm } from "@/components/kit/submitForm";

type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea";
  placeholder?: string;
  required?: boolean;
  autoComplete?: string;
};

export type PackageOption = {
  name: string;
  price: string;
  recommended?: boolean;
  value?: string;
};

type ContactUnderlineFormProps = {
  tag?: string;
  title?: string;
  fields?: Field[];
  packagesLabel?: string;
  packages?: PackageOption[];
  button?: { text: string };
  successText?: string;
  sendingText?: string;
  errorText?: string;
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_FIELDS: Field[] = [
  { name: "name", label: "Full Name", placeholder: "Enter your name here", required: true, autoComplete: "name" },
  { name: "email", label: "Email Address", type: "email", placeholder: "you@example.com", required: true, autoComplete: "email" },
  { name: "phone", label: "Phone number (optional, for a callback)", type: "tel", placeholder: "(555) 123-4567", required: false, autoComplete: "tel" },
  { name: "business", label: "Business / Brand Name", placeholder: "Your company or local business", required: false, autoComplete: "organization" },
  {
    name: "project",
    label: "Tell me a little about your project.",
    type: "textarea",
    placeholder: "What does your business do, and what do you want your website to help you accomplish? If you have a site already, feel free to include the link.",
    required: true,
    autoComplete: "off",
  },
];

const DEFAULT_PACKAGES: PackageOption[] = [
  { name: "Starter Site", price: "$695", value: "Starter Site · $695" },
  { name: "Growth Site", price: "$1,095", recommended: true, value: "Growth Site · $1,095 · Recommended" },
  { name: "Premium Custom Build", price: "From $1,495", value: "Premium Custom Build · From $1,495" },
  { name: "Not sure yet", price: "Help me choose", value: "Not sure yet · Help me choose" },
];

export default function ContactUnderlineForm({
  tag = "DIRECT FOUNDER INQUIRY",
  title = "Request a quote for your project.",
  fields = DEFAULT_FIELDS,
  packagesLabel = "Package Choice",
  packages = DEFAULT_PACKAGES,
  button = { text: "Request a Quote" },
  successText = "Inquiry Sent to Founder",
  sendingText = "Transmitting Inquiry...",
  errorText = "Submission Failed — Please Retry",
  ariaLabel,
  className,
}: ContactUnderlineFormProps) {
  const defaultPackageIndex = packages.findIndex((p) =>
    p.name.toLowerCase().includes("not sure")
  );
  const initialIndex =
    defaultPackageIndex !== -1 ? defaultPackageIndex : packages.length > 3 ? 3 : 0;
  const [activePackage, setActivePackage] = useState(initialIndex);
  const form = useSiteForm();

  useEffect(() => {
    const handleSelectPackage = (e: Event) => {
      const customEvent = e as CustomEvent<{ packageIndex?: number; packageName?: string }>;
      if (
        typeof customEvent.detail?.packageIndex === "number" &&
        customEvent.detail.packageIndex >= 0 &&
        customEvent.detail.packageIndex < packages.length
      ) {
        setActivePackage(customEvent.detail.packageIndex);
      } else if (customEvent.detail?.packageName) {
        const idx = packages.findIndex((p) =>
          p.name.toLowerCase().includes(customEvent.detail.packageName!.toLowerCase())
        );
        if (idx !== -1) {
          setActivePackage(idx);
        }
      }
    };

    window.addEventListener("kyzyne:select-package", handleSelectPackage as EventListener);
    return () => {
      window.removeEventListener("kyzyne:select-package", handleSelectPackage as EventListener);
    };
  }, [packages]);

  return (
    <section id="contact" data-drift="hero" aria-label={ariaLabel ?? title} className={`relative py-[var(--section-space)] text-foreground ${className ?? ""}`}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)] border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-5 sm:p-6 lg:p-8 backdrop-blur-[14px]">
        <div className="flex flex-col gap-3 border-b border-border pb-6">
          {tag && (
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {tag}
            </BlurReveal>
          )}
          <BlurReveal as="h2" words={title} delay={0.05} className="max-w-3xl text-balance text-[length:var(--text-h2)] font-light" />
          <BlurReveal as="p" delay={0.1} className="max-w-[65ch] text-balance text-[length:var(--text-body)] text-muted-foreground font-sans">
            Work directly with Jakai to request a quote or consultation. Submitting sends an inquiry—you’ll receive follow-up directly plus the scope and price in writing before paying a deposit.
          </BlurReveal>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Form Side */}
          <form onSubmit={form.onSubmit} className="flex flex-col gap-6 lg:col-span-8">
            {form.honeypot}

            {/* Package Choice Selection */}
            {packages.length > 0 && (
              <BlurReveal className="flex flex-col gap-3">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                    {packagesLabel} *
                  </p>
                  {packages[activePackage] && (
                    <div className="flex flex-col gap-0.5 text-left sm:text-right">
                      <div className="font-mono text-[length:var(--text-label)] font-medium text-foreground">
                        Selected: {packages[activePackage].name}
                      </div>
                      <div className="font-mono text-xs text-muted-foreground">
                        Tap another package to change.
                      </div>
                    </div>
                  )}
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2" role="radiogroup" aria-label={packagesLabel}>
                  {packages.map((pkg, i) => {
                    const isSelected = activePackage === i;
                    return (
                      <button
                        key={`${pkg.name}-${i}`}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => setActivePackage(i)}
                        className={`group relative flex flex-col justify-between gap-3 border p-4 text-left transition-all duration-150 cursor-pointer active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                          isSelected
                            ? "border-foreground bg-[color-mix(in_srgb,var(--foreground)_25%,var(--background))] text-foreground shadow-sm"
                            : "border-border bg-transparent text-muted-foreground hover:border-foreground/50 hover:bg-foreground/[0.02]"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex flex-col gap-1">
                            <span className="font-heading text-[length:var(--text-body)] font-medium text-foreground">
                              {pkg.name}
                            </span>
                            <span className={`font-mono text-[length:var(--text-small)] ${isSelected ? "text-foreground font-medium" : "text-muted-foreground"}`}>
                              {pkg.price}
                            </span>
                          </div>
                          {pkg.recommended && (
                            <span className="shrink-0 bg-foreground px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-background">
                              Recommended
                            </span>
                          )}
                        </div>

                        <div className="flex items-center justify-between border-t border-border/50 pt-2.5">
                          <span className={`font-mono text-[11px] uppercase tracking-wider ${isSelected ? "text-foreground font-semibold" : "text-muted-foreground/70"}`}>
                            {isSelected ? "Selected" : "Select Package"}
                          </span>
                          <div
                            className={`flex h-4 w-4 items-center justify-center rounded-full border transition-colors ${
                              isSelected
                                ? "border-foreground bg-foreground text-background"
                                : "border-border text-transparent group-hover:border-foreground/40"
                            }`}
                          >
                            <svg className="h-2.5 w-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
                <input
                  type="hidden"
                  name="package"
                  value={packages[activePackage]?.value ?? packages[activePackage]?.name ?? ""}
                />
              </BlurReveal>
            )}

            {fields.map((field) => (
              <BlurReveal key={field.name} className="flex flex-col gap-2">
                <label htmlFor={field.name} className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  {field.required ? `${field.label} *` : field.label}
                </label>
                {field.type === "textarea" ? (
                  <textarea
                    id={field.name}
                    name={field.name}
                    placeholder={field.placeholder}
                    required={field.required}
                    autoComplete={field.autoComplete ?? "off"}
                    rows={4}
                    className="w-full border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-foreground outline-none transition-colors focus:border-foreground focus-visible:ring-1 focus-visible:ring-foreground placeholder:text-muted-foreground/55 placeholder:opacity-[0.55]"
                  />
                ) : (
                  <input
                    id={field.name}
                    name={field.name}
                    type={field.type ?? "text"}
                    placeholder={field.placeholder}
                    required={field.required}
                    autoComplete={field.autoComplete ?? (field.type === "email" ? "email" : field.name === "name" ? "name" : field.name === "phone" ? "tel" : "on")}
                    className="w-full border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-foreground outline-none transition-colors focus:border-foreground focus-visible:ring-1 focus-visible:ring-foreground placeholder:text-muted-foreground/55 placeholder:opacity-[0.55]"
                  />
                )}
              </BlurReveal>
            ))}

            {button && (
              <BlurReveal className="pt-4 flex flex-col gap-3">
                <DotArrowFillButton
                  type="submit"
                  disabled={form.sent || form.sending}
                  text={form.sent ? successText : form.sending ? sendingText : form.failed ? errorText : button.text}
                  className="w-full sm:w-auto sm:self-start"
                />

                {form.sent && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="border border-accent/40 bg-accent/10 p-4 text-sm text-foreground flex flex-col gap-1 font-mono"
                  >
                    <p className="font-medium text-accent">
                      Inquiry received — Jakai will follow up directly.
                    </p>
                    <p className="text-muted-foreground text-xs">
                      No booking or start date is confirmed yet. You will receive scope and pricing in writing before paying any deposit.
                    </p>
                  </div>
                )}

                {form.failed && (
                  <div className="border border-red-500/30 bg-red-500/10 p-4 rounded text-sm text-foreground flex flex-col gap-1.5 font-mono">
                    <p className="font-medium text-red-400">
                      {form.error || "Submission failed. Please try sending your inquiry again."}
                    </p>
                    <p className="text-muted-foreground text-xs font-mono">
                      Your entered form details have been retained above. If issues persist, please email us directly at{" "}
                      <a href="mailto:kyzyne.studio@gmail.com" className="text-foreground underline hover:text-accent font-medium">
                        kyzyne.studio@gmail.com
                      </a>
                      .
                    </p>
                  </div>
                )}

                <p className="font-mono text-[length:var(--text-small)] text-muted-foreground">
                  No payment is required to send an inquiry.
                </p>
              </BlurReveal>
            )}
          </form>

          {/* Sidebar Contact Info */}
          <div className="lg:col-span-4 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-border pt-8 lg:pt-0 lg:pl-8 font-mono text-[length:var(--text-label)]">
            <div className="flex flex-col gap-6">
              <div>
                <h3 className="font-mono text-[length:var(--text-label)] font-normal uppercase text-muted-foreground">Founder Contact</h3>
                <p className="mt-1 font-heading text-[length:var(--text-h3)] text-foreground font-light">Jakai Flagg</p>
                <p className="text-muted-foreground">Founder &amp; Lead Design Engineer</p>
              </div>

              <div>
                <h3 className="font-mono text-[length:var(--text-label)] font-normal uppercase text-muted-foreground">Studio Email</h3>
                <a href="mailto:Kyzyne.studio@gmail.com" className="mt-1 block text-foreground hover:underline break-all sm:break-normal">
                  Kyzyne.studio@gmail.com
                </a>
              </div>

              <div>
                <h3 className="font-mono text-[length:var(--text-label)] font-normal uppercase text-muted-foreground">Direct Phone</h3>
                <a href="tel:2408020625" className="mt-1 block text-foreground hover:underline">
                  240-802-0625
                </a>
              </div>

              <div>
                <h3 className="font-mono text-[length:var(--text-label)] font-normal uppercase text-muted-foreground">Studio HQ</h3>
                <p className="mt-1 text-muted-foreground">South Florida · Serving businesses nationwide</p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-border text-muted-foreground space-y-1">
              <p>Direct responses within 24 hours.</p>
              <p className="font-sans text-xs">No automated bookings are confirmed here—every consultation and quote is followed up directly by email or phone.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
