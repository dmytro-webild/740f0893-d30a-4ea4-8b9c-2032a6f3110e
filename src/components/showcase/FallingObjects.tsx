"use client";

import { useState, type ReactNode } from "react";
import {
  CalendarCheck,
  FileText,
  Gauge,
  Globe,
  Megaphone,
  Search,
  Smartphone,
  Users,
} from "lucide-react";

export type FallingObjectItem = {
  label?: string;
  description?: string;
  icon?: ReactNode;
  imageSrc?: string;
  href?: string;
};

type FallingObjectsProps = {
  lines: string[];
  items: FallingObjectItem[];
  size?: "md" | "lg";
  ariaLabel?: string;
  className?: string;
};

const ICON_MAP: Record<string, ReactNode> = {
  websites: <Globe className="size-4 shrink-0" strokeWidth={1.65} aria-hidden="true" />,
  marketing: <Megaphone className="size-4 shrink-0" strokeWidth={1.65} aria-hidden="true" />,
  seo: <Search className="size-4 shrink-0" strokeWidth={1.65} aria-hidden="true" />,
  crm: <Users className="size-4 shrink-0" strokeWidth={1.65} aria-hidden="true" />,
  booking: <CalendarCheck className="size-4 shrink-0" strokeWidth={1.65} aria-hidden="true" />,
  quotes: <FileText className="size-4 shrink-0" strokeWidth={1.65} aria-hidden="true" />,
  mobile: <Smartphone className="size-4 shrink-0" strokeWidth={1.65} aria-hidden="true" />,
  speed: <Gauge className="size-4 shrink-0" strokeWidth={1.65} aria-hidden="true" />,
};

const DEFAULT_NOTES: Record<string, string> = {
  websites: "Custom, conversion-focused service websites structured to earn trust quickly.",
  marketing: "Campaign landing pages and inquiry tracking built to measure outreach.",
  seo: "Clean heading hierarchy, metadata, and crawlable copy for local discoverability.",
  crm: "Form routing and follow-up workflows so inquiries stay organized.",
  booking: "Straightforward booking paths and consultation scheduling options.",
  quotes: "Structured quote capture that gathers project scope before kickoff.",
  mobile: "Mobile-first layouts tested for fast reading and thumb-friendly tapping.",
  speed: "Lean assets, crisp typography, and responsive interactions without bloat.",
};

export default function FallingObjects({
  lines,
  items,
  ariaLabel = "Connected capabilities stack",
  className = "",
}: FallingObjectsProps) {
  const [selected, setSelected] = useState<number>(0);
  const titleText = lines.join(" ").trim();
  const activeItem = items[selected] ?? items[0];
  const activeKey = activeItem?.label?.toLowerCase() ?? "";
  const activeNote = activeItem?.description ?? DEFAULT_NOTES[activeKey] ?? "";

  return (
    <div
      aria-label={ariaLabel}
      role="region"
      className={`relative w-full border border-border bg-[color-mix(in_srgb,var(--background)_94%,transparent)] p-4 sm:p-5 lg:p-6 text-foreground ${className}`}
    >
      {/* Subtle Header Bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
          {titleText || "KYZYNE STACK"}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
          {items.length} Connected Pillars
        </span>
      </div>

      {/* Balanced Responsive Grid: 4×2 desktop, 2×4 tablet/phone, 1 col ultra-narrow */}
      <ul className="grid grid-cols-1 gap-2 min-[370px]:grid-cols-2 sm:gap-3 lg:grid-cols-4">
        {items.map((item, i) => {
          const label = item.label ?? `Item ${i + 1}`;
          const key = label.toLowerCase();
          const isSelected = selected === i;
          const iconNode = item.icon ?? ICON_MAP[key];

          return (
            <li key={`${label}-${i}`} className="min-w-0">
              <button
                type="button"
                aria-pressed={isSelected}
                onMouseEnter={() => setSelected(i)}
                onFocus={() => setSelected(i)}
                onClick={() => setSelected(i)}
                className={`group flex h-full min-h-[3.5rem] w-full cursor-pointer items-center gap-2 border px-2.5 py-2.5 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1 focus-visible:ring-offset-background sm:min-h-[4.25rem] sm:gap-3 sm:px-4 sm:py-3 ${
                  isSelected
                    ? "border-accent/65 bg-accent/10 text-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                }`}
              >
                <span
                  className={`grid size-7 shrink-0 place-items-center border transition-colors duration-200 sm:size-8 ${
                    isSelected
                      ? "border-accent/50 bg-accent/15 text-accent"
                      : "border-border bg-background/80 text-foreground/75 group-hover:border-foreground/30 group-hover:text-accent"
                  }`}
                >
                  {item.imageSrc ? (
                    <img
                      src={item.imageSrc}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover"
                    />
                  ) : (
                    iconNode
                  )}
                </span>

                <span className="min-w-0 flex-1 whitespace-nowrap font-mono text-[10px] font-medium uppercase leading-[1.25] tracking-[0.04em] sm:text-xs sm:tracking-[0.06em]">
                  {label}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {/* Fixed-Height Accessible Detail Strip (zero layout shift) */}
      {activeItem && activeNote && (
        <div
          aria-live="polite"
          className="mt-4 flex min-h-[5.25rem] items-start justify-between gap-2 border-t border-border/70 pt-3.5 sm:min-h-[4rem] lg:min-h-[2.75rem]"
        >
          <p className="min-w-0 font-sans text-[length:var(--text-small)] leading-[1.5] text-muted-foreground">
            <span className="mr-2 font-mono text-[11px] uppercase tracking-[0.06em] text-accent">
              {activeItem.label}
            </span>
            {activeNote}
          </p>
        </div>
      )}
    </div>
  );
}
