type StarButtonProps = { text: string; href: string; className?: string; onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void };

const STAR = "M11 2v18M2 11h18M4.6 4.6l12.8 12.8M17.4 4.6 4.6 17.4";

export default function StarButton({ text, href, className, onClick }: StarButtonProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`group flex gap-1.5 transition-transform duration-100 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground rounded ${className ?? ""}`}
    >
      <div className="btn-primary btn-accent-sweep flex-1 group-hover:bg-[#dcdcdc] group-focus-visible:bg-[#dcdcdc]">
        <p className="btn-label">{text}</p>
      </div>
      <div className="btn-primary btn-star btn-accent-sweep shrink-0 group-hover:bg-[#dcdcdc] group-focus-visible:bg-[#dcdcdc]" aria-hidden="true">
        <svg viewBox="0 0 22 22" className="transition-transform duration-[var(--dur-base)] ease-[var(--ease-out)] group-hover:rotate-90 group-focus-visible:rotate-90">
          <path d={STAR} stroke="currentColor" strokeWidth="1.4" fill="none" />
        </svg>
      </div>
    </a>
  );
}
