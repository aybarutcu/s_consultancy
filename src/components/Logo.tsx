/** BSHM symbol only (viewBox 128×175). */
export function LogoMark({
  className = "h-9 w-auto",
  tone = "dark",
}: {
  className?: string;
  tone?: "dark" | "light";
}) {
  const navy = tone === "light" ? "#FFFFFF" : "#071D4E";
  return (
    <svg
      viewBox="0 0 128 175"
      className={className}
      role="img"
      aria-label="BSHM"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path fill={navy} fillRule="evenodd" d="M0 92V58Q0 49 9 45L128 0V37L36 73Q34 74 34 77V109L4 97Q0 96 0 92Z"/><path fill="#E6321C" fillRule="evenodd" d="M0 138L84 105V65L122 80Q128 82 128 89V113Q128 120 121 123L0 175Z"/>
    </svg>
  );
}

/** Full BSHM logo: symbol + wordmark. Source of truth: brand/logo/bshm-logo.svg */
/** `tone="light"` turns the navy parts white, for dark backgrounds. */
export function Logo({
  className = "h-9 w-auto",
  tone = "dark",
}: {
  className?: string;
  tone?: "dark" | "light";
}) {
  const navy = tone === "light" ? "#FFFFFF" : "#071D4E";
  return (
    <svg
      viewBox="-12 -10 552 195"
      className={className}
      role="img"
      aria-label="BSHM"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g><path fill={navy} fillRule="evenodd" d="M0 92V58Q0 49 9 45L128 0V37L36 73Q34 74 34 77V109L4 97Q0 96 0 92Z"/><path fill="#E6321C" fillRule="evenodd" d="M0 138L84 105V65L122 80Q128 82 128 89V113Q128 120 121 123L0 175Z"/></g>
      <g transform="translate(163 41)"><path fill={navy} fillRule="evenodd" d="M0 0H43C85 0 89 32 67 44C96 54 88 92 48 92H0Z M25 19V35H42C57 35 57 19 42 19Z M25 54V73H45C62 73 62 54 45 54Z"/><path fill={navy} fillRule="evenodd" d="M165 11L152 28C140 18 119 16 119 24C119 35 169 29 169 62C169 98 118 104 89 77L103 60C117 73 142 78 142 68C142 57 93 62 93 30C93 -2 137 -12 165 11Z"/><path fill={navy} fillRule="evenodd" d="M178 0H203V92H178Z M231 0H256V92H231Z"/><path fill={navy} fillRule="evenodd" d="M202 35H232V57H202Z"/><path fill={navy} fillRule="evenodd" d="M265 92V0H290L315 40L340 0H365V92H339V41L315 78L291 41V92Z"/></g>
    </svg>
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
