export function LogoMark({ className = "h-9 w-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 40"
      className={className}
      role="img"
      aria-label="SEFIK"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="32" cy="17" r="14" fill="#A53A33" />
      <path
        d="M3 37 Q32 12 61 37"
        fill="none"
        stroke="#16283E"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark />
      <span className="text-[1.35rem] font-bold tracking-[0.42em] text-navy">
        SEFIK
      </span>
    </span>
  );
}

export function Monogram({ initials }: { initials: string }) {
  return (
    <span className="relative inline-flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-navy text-xl font-bold tracking-wider text-paper">
      {initials}
      <span className="absolute right-1 top-1 h-3.5 w-3.5 rounded-full bg-shu ring-2 ring-paper" />
    </span>
  );
}
