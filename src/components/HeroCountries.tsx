import { countries } from "./country-data";

type Props = { from: string; to: string };

const ARC = "M178 150 Q320 -30 452 208";

const label = {
  fontSize: 16,
  fontWeight: 700,
  letterSpacing: 1,
  fill: "#16283E",
} as const;

/** Mobile hero art: only Germany and Japan, joined by an animated route. */
export function HeroCountries({ from, to }: Props) {
  return (
    <svg
      viewBox="0 -20 560 440"
      className="h-auto w-full"
      role="img"
      aria-label={`${from} – ${to}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <g transform="translate(30 70)">
        <path d={countries.de.d} fill="#16283E" />
      </g>
      <g transform="translate(290 50)">
        <path d={countries.jp.d} fill="#A53A33" />
      </g>

      {/* route */}
      <path
        d={ARC}
        fill="none"
        stroke="#16283E"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="6 7"
      />
      <circle r="6" fill="#A53A33" stroke="#FAF7F2" strokeWidth="2">
        <animateMotion dur="5s" repeatCount="indefinite" path={ARC} keyPoints="0;1;1" keyTimes="0;0.9;1" calcMode="linear" />
      </circle>

      {/* markers: contrasting centre + paper ring so they read on the filled countries */}
      {[
        [178, 150, "#A53A33"],
        [452, 208, "#16283E"],
      ].map(([x, y, c]) => (
        <g key={String(x)}>
          <circle cx={x as number} cy={y as number} r="7" fill="none" stroke={c as string} strokeWidth="1.5">
            <animate attributeName="r" values="7;22" dur="2.6s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.7;0" dur="2.6s" repeatCount="indefinite" />
          </circle>
          <circle cx={x as number} cy={y as number} r="6" fill={c as string} stroke="#FAF7F2" strokeWidth="2.5" />
        </g>
      ))}

      <text x="130" y="372" textAnchor="middle" {...label}>
        {from}
      </text>
      <text x="430" y="372" textAnchor="middle" {...label}>
        {to}
      </text>
    </svg>
  );
}
