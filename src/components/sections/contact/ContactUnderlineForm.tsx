import { useState, useEffect, useRef } from "react";
import BlurReveal from "@/components/kit/BlurReveal";
import DotArrowFillButton from "@/components/showcase/DotArrowFillButton";
import { useSiteForm } from "@/components/kit/submitForm";
import {
  trackInquirySubmitted,
  trackPackageSelected,
  type ConsultationPreference,
} from "@/utils/analytics";

type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea";
  placeholder?: string;
  required?: boolean;
  autoComplete?: string;
  maxLength?: number;
};

export type PackageOption = {
  name: string;
  price: string;
  recommended?: boolean;
  value?: string;
};

type ConsultationOption = {
  label: string;
  detail: string;
  value: string;
};

const CONSULTATION_OPTIONS: ConsultationOption[] = [
  { label: "Virtual", detail: "Nationwide video or phone", value: "Virtual" },
  { label: "In-person South Florida", detail: "By request · Agreed location", value: "In-person South Florida" },
  { label: "Not sure", detail: "Decide when we connect", value: "Not sure" },
];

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
  { name: "name", label: "Full Name", placeholder: "Enter your name here", required: true, autoComplete: "name", maxLength: 120 },
  { name: "email", label: "Email Address", type: "email", placeholder: "you@example.com", required: true, autoComplete: "email", maxLength: 254 },
  { name: "phone", label: "Phone number (optional, for a callback)", type: "tel", placeholder: "(555) 123-4567", required: false, autoComplete: "tel", maxLength: 32 },
  { name: "business", label: "Business / Brand Name", placeholder: "Your company or local business", required: false, autoComplete: "organization", maxLength: 140 },
  {
    name: "project",
    label: "Tell me a little about your project.",
    type: "textarea",
    placeholder: "What does your business do, and what do you want your website to help you accomplish? If you have a site already, feel free to include the link.",
    required: true,
    autoComplete: "off",
    maxLength: 2000,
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
  const [consultationPref, setConsultationPref] = useState<string>("Not sure");
  const leadTrackedRef = useRef(false);
  const form = useSiteForm<Record<string, string>>((submittedFields) => {
    if (leadTrackedRef.current) return;
    leadTrackedRef.current = true;
    const matchedPref = CONSULTATION_OPTIONS.find(
      (opt) => opt.value === submittedFields.consultation_preference
    )?.value;
    const consultationPreference: ConsultationPreference =
      matchedPref === "Virtual" || matchedPref === "In-person South Florida"
        ? matchedPref
        : "Not sure";
    const packageName =
      packages.find(
        (pkg) =>
          (pkg.value ?? pkg.name) === submittedFields.package ||
          pkg.name === submittedFields.package
      )?.name ?? "Unknown";

    trackInquirySubmitted({ packageName, consultationPreference });
  });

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
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)] border border-border bg-[color-mix(in_srgb,var(--background)_92%,transparent)] p-5 sm:p-6 lg:p-8">
        <div className="flex flex-col gap-3 border-b border-border pb-6">
          {tag && (
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {tag}
            </BlurReveal>
          )}
          <BlurReveal as="h2" words={title} delay={0.05} className="max-w-3xl text-balance text-[length:var(--text-h2)] font-light" />
          <BlurReveal as="p" delay={0.1} className="max-w-[65ch] text-balance text-[length:var(--text-body)] text-muted-foreground font-sans">
            Work directly with Jakai to request a quote or consultation. Submitting sends a request—not a confirmed booking. You’ll receive direct follow-up plus the scope and price in writing before paying a deposit.
          </BlurReveal>
        </div>

        {/* Meet your designer, your way */}
        <BlurReveal delay={0.1} className="flex flex-col gap-4 border border-border bg-card/70 p-5 lg:p-6">
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-heading text-[length:var(--text-h3)] font-light text-foreground">
              Meet your designer, your way
            </h3>
            <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent">
              Discovery Consultations
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="border border-border bg-background/60 p-4 space-y-1.5">
              <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.04em] text-foreground">
                Virtual · Nationwide
              </p>
              <p className="font-sans text-[length:var(--text-small)] leading-[1.6] text-muted-foreground">
                Video or phone discovery consultations available to service businesses anywhere in the United States.
              </p>
            </div>
            <div className="border border-border bg-background/60 p-4 space-y-1.5">
              <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[0.04em] text-foreground">
                In-Person · South Florida (By Request)
              </p>
              <p className="font-sans text-[length:var(--text-small)] leading-[1.6] text-muted-foreground">
                Available by request for serious South Florida prospects, subject to availability and an agreed location (your business or a meeting place). No walk-in office.
              </p>
            </div>
          </div>

          <p className="font-sans text-[length:var(--text-small)] leading-[1.6] text-muted-foreground">
            We’ll discuss your goals, design direction, functionality, live demo walkthrough, project requirements, and written scope before any commitment. Consultations are requested through this form and are not confirmed until personally arranged.
          </p>
        </BlurReveal>

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Form Side */}
          <form onSubmit={form.onSubmit} className="flex flex-col gap-6 lg:col-span-8">
            {form.honeypot}

            {/* Consultation Preference */}
            <BlurReveal>
              <fieldset className="m-0 min-w-0 border-0 p-0">
                <legend className="sr-only">Consultation Preference</legend>
                <div className="mb-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <p aria-hidden="true" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                    Consultation Preference
                  </p>
                  <span className="font-mono text-xs text-muted-foreground">
                    Selected: <span className="text-foreground">{consultationPref}</span>
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {CONSULTATION_OPTIONS.map((option) => {
                    const isSelected = consultationPref === option.value;
                    return (
                      <label
                        key={option.value}
                        className={`group flex flex-col justify-between gap-2 border p-3.5 text-left transition-all duration-150 cursor-pointer active:scale-[0.99] has-[:focus-visible]:outline-none has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-foreground has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-background ${
                          isSelected
                            ? "border-foreground bg-[color-mix(in_srgb,var(--foreground)_22%,var(--background))] text-foreground shadow-sm"
                            : "border-border bg-transparent text-muted-foreground hover:border-foreground/50 hover:bg-foreground/[0.02]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="consultation_preference"
                          value={option.value}
                          checked={isSelected}
                          onChange={() => setConsultationPref(option.value)}
                          className="sr-only"
                        />
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-heading text-[length:var(--text-small)] font-medium text-foreground">
                            {option.label}
                          </span>
                          <span
                            aria-hidden="true"
                            className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors ${
                              isSelected
                                ? "border-foreground bg-foreground text-background"
                                : "border-border text-transparent group-hover:border-foreground/40"
                            }`}
                          >
                            <svg className="h-2.5 w-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          </span>
                        </div>
                        <span className={`font-mono text-[11px] ${isSelected ? "text-foreground/90" : "text-muted-foreground"}`}>
                          {option.detail}
                        </span>
                      </label>
                    );
                  })}
                </div>

                {consultationPref === "In-person South Florida" && (
                  <div className="mt-4 flex flex-col gap-2 border-l border-accent/60 pl-4 pt-1">
                    <label htmlFor="local_area" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                      Preferred South Florida area (optional)
                    </label>
                    <input
                      id="local_area"
                      name="local_area"
                      type="text"
                      maxLength={100}
                      placeholder="e.g., Fort Lauderdale, Miami, West Palm Beach"
                      autoComplete="address-level2"
                      className="w-full border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-foreground outline-none transition-colors focus:border-foreground focus-visible:ring-1 focus-visible:ring-foreground placeholder:text-muted-foreground/70"
                    />
                    <p className="font-sans text-xs text-muted-foreground">
                      General city or neighborhood only. Subject to availability and an agreed meeting location.
                    </p>
                  </div>
                )}
              </fieldset>
            </BlurReveal>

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
                        onClick={() => {
                          if (i !== activePackage) {
                            setActivePackage(i);
                            trackPackageSelected(pkg.name, "contact_form");
                          }
                        }}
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
                    maxLength={field.maxLength ?? 2000}
                    autoComplete={field.autoComplete ?? "off"}
                    rows={4}
                    className="w-full border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-foreground outline-none transition-colors focus:border-foreground focus-visible:ring-1 focus-visible:ring-foreground placeholder:text-muted-foreground/55 placeholder:opacity-[0.55]"
                  />
                ) : (
                  <input
                    id={field.name}
                    name={field.name}
                    type={field.type ?? "text"}
                    inputMode={field.type === "tel" ? "tel" : field.type === "email" ? "email" : undefined}
                    spellCheck={field.type === "email" ? false : undefined}
                    autoCapitalize={field.type === "email" ? "none" : undefined}
                    maxLength={field.maxLength ?? 200}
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
                      Request received — Jakai will follow up directly.
                    </p>
                    <p className="text-muted-foreground text-xs">
                      Your consultation or quote is requested, not confirmed yet. No meeting, booking, or start date is confirmed until personally arranged, and you will receive scope and pricing in writing before paying any deposit.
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
                  No payment is required to send an inquiry. Please do not share passwords, payment details, or sensitive personal data.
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
                <h3 className="font-mono text-[length:var(--text-label)] font-normal uppercase text-muted-foreground">Service Area</h3>
                <p className="mt-1 text-muted-foreground">South Florida · Serving businesses nationwide</p>
                <p className="mt-1 font-sans text-xs text-muted-foreground">Virtual nationwide · In-person in South Florida by request at an agreed location (no walk-in office).</p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-border text-muted-foreground space-y-1">
              <p>Direct responses within 24 hours.</p>
              <p className="font-sans text-xs">Consultations are requested, not confirmed here—every inquiry is followed up personally by email or phone.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
