"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Decorative landscape: Brandenburg Gate (left) ↔ Mt. Fuji + torii (right).
 * Used in the hero (variant "hero": sun rises on load, clouds drift, warm sky)
 * and in the footer (variant "footer").
 * Parallax in two ways:
 *  - scroll (footer only): layers settle into place (CSS, see .px in globals.css)
 *  - mouse: layers drift sideways at different speeds under the cursor (see .mouse)
 * Purely decorative → aria-hidden.
 */
const common = {
  viewBox: "0 0 1440 300",
  preserveAspectRatio: "xMidYMax slice",
  xmlns: "http://www.w3.org/2000/svg",
  className: "absolute inset-0 h-full w-full",
} as const;

const HH = "#8D9AAA"; // stone silhouette (opaque tint of navy on paper)
const DEEP = "#B9C2CD"; // shaded interior
const LIGHT = "#DDE1E6"; // light seen through the passages
const PAPER = "#FAF7F2";

type LayerProps = {
  n: number;
  fx: number;
  fy: number;
  scroll: boolean;
  children: ReactNode;
};

function Layer({ n, fx, fy, scroll, children }: LayerProps) {
  return (
    <div className={`${scroll ? `px px-${n} ` : ""}absolute inset-0`}>
      {/* wider than the scene so sideways drift never exposes an edge */}
      <div
        className="mouse absolute -inset-x-16 inset-y-0"
        style={{ "--fx": fx, "--fy": fy } as CSSProperties}
      >
        <svg {...common}>{children}</svg>
      </div>
    </div>
  );
}

function Pavilion({ x }: { x: number }) {
  return (
    <g>
      <rect x={x - 6} y="285" width="96" height="6" fill={HH} />
      <rect x={x} y="206" width="84" height="88" fill={DEEP} />
      <g fill={HH}>
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x={x + 6 + i * 22} y="214" width="10" height="78" />
            <rect x={x + 4 + i * 22} y="210" width="14" height="5" />
          </g>
        ))}
        <rect x={x - 4} y="196" width="92" height="14" />
        <polygon points={`${x - 8},197 ${x + 42},166 ${x + 92},197`} />
      </g>
      <polygon
        points={`${x + 6},194 ${x + 42},172 ${x + 78},194`}
        fill={PAPER}
        fillOpacity="0.28"
      />
    </g>
  );
}

export function LandscapeScene({
  variant = "footer",
}: {
  variant?: "hero" | "footer";
}) {
  const hero = variant === "hero";
  const ground = hero ? "#FAF7F2" : "#F1ECE2";
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = el.getBoundingClientRect();
      const mx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const my = ((e.clientY - r.top) / r.height) * 2 - 1;
      el.style.setProperty("--mx", String(Math.max(-1, Math.min(1, mx))));
      el.style.setProperty("--my", String(Math.max(-1, Math.min(1, my))));
    };
    const leave = () => {
      el.style.setProperty("--mx", "0");
      el.style.setProperty("--my", "0");
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`relative w-full overflow-hidden ${
        hero
          ? "h-[230px] md:h-[240px] lg:h-[300px]"
          : "h-[190px] sm:h-[250px] lg:h-[300px]"
      }`}
      style={
        hero
          ? { background: "linear-gradient(to top, #F5DFCF 0%, #FAF7F2 62%)" }
          : undefined
      }
    >
      {/* 1 — sun + hairline rings (slowest), clouds in the hero */}
      <Layer n={1} fx={8} fy={3} scroll={!hero}>
        <g className={hero ? "sunrise" : undefined}>
          <g className={hero ? "rings" : undefined}>
            {[120, 160, 200].map((r) => (
              <circle key={r} cx="1130" cy="140" r={r} fill="none" stroke="#D9C7A3" strokeWidth="1.2" />
            ))}
          </g>
          <circle cx="1130" cy="140" r="82" fill="#A53A33" />
        </g>
        {hero && (
          <g fill="#FFFFFF" fillOpacity="0.8">
            <g className="cloud" transform="translate(360 96)">
              <ellipse cx="0" cy="0" rx="74" ry="11" />
              <ellipse cx="-38" cy="-9" rx="34" ry="11" />
              <ellipse cx="22" cy="-12" rx="42" ry="13" />
            </g>
            <g className="cloud cloud-b" transform="translate(760 60)">
              <ellipse cx="0" cy="0" rx="90" ry="12" />
              <ellipse cx="-30" cy="-10" rx="40" ry="12" />
              <ellipse cx="34" cy="-8" rx="36" ry="11" />
            </g>
            <g className="cloud cloud-c" transform="translate(1010 128)">
              <ellipse cx="0" cy="0" rx="60" ry="9" />
              <ellipse cx="-20" cy="-8" rx="28" ry="9" />
              <ellipse cx="24" cy="-6" rx="26" ry="8" />
            </g>
          </g>
        )}
      </Layer>

      {/* 2 — Mt. Fuji */}
      <Layer n={2} fx={16} fy={5} scroll={!hero}>
        <path
          d="M690 300 C800 292 890 215 975 148 L1006 134 L1054 134 L1085 148 C1170 215 1260 292 1390 300 Z"
          fill="#D3D8DD"
        />
        <path
          d="M957 164 L975 148 L1006 134 L1054 134 L1085 148 L1103 164 L1082 160 L1066 172 L1046 158 L1030 174 L1012 158 L995 170 L978 160 Z"
          fill="#F4F2EE"
        />
      </Layer>

      {/* 3 — Berlin: Brandenburg Gate, pavilions, distant TV tower */}
      <Layer n={3} fx={28} fy={8} scroll={!hero}>
        {/* Fernsehturm, further away → lighter */}
        <g fill="#B4BDC8" transform="translate(40 0)">
          <polygon points="86,300 89,170 93,170 96,300" />
          <circle cx="91" cy="162" r="13" />
          <rect x="89.8" y="110" width="2.4" height="50" />
        </g>

        <g transform="translate(30 0)">
          <Pavilion x={104} />
          <Pavilion x={532} />

          {/* steps + platform */}
          <g fill={HH}>
            <rect x="192" y="283" width="336" height="7" />
            <rect x="200" y="277" width="320" height="7" />
          </g>

          {/* shaded passages with light at the far end */}
          <rect x="222" y="186" width="276" height="100" fill={DEEP} />
          {[
            [246, 18],
            [290, 18],
            [334, 52],
            [414, 18],
            [458, 18],
          ].map(([x, w]) => (
            <rect key={x} x={x} y="190" width={w} height="96" fill={LIGHT} />
          ))}

          {/* six Doric columns (centre passage wider) */}
          {[222, 266, 310, 390, 434, 478].map((x) => (
            <g key={x}>
              <rect x={x - 2} y="281" width="24" height="5" fill={HH} />
              <rect x={x} y="190" width="20" height="92" fill={HH} />
              {[5, 10, 15].map((d) => (
                <rect key={d} x={x + d - 0.5} y="192" width="1" height="88" fill={PAPER} fillOpacity="0.3" />
              ))}
              <rect x={x - 3} y="186" width="26" height="5" fill={HH} />
              <rect x={x - 5} y="182" width="30" height="4" fill={HH} />
            </g>
          ))}

          {/* architrave + triglyph frieze + cornices */}
          <g fill={HH}>
            <rect x="214" y="166" width="292" height="16" />
            <rect x="214" y="150" width="292" height="16" />
            <rect x="208" y="144" width="304" height="7" />
            <rect x="204" y="139" width="312" height="6" />
          </g>
          {Array.from({ length: 27 }, (_, i) => (
            <g key={i}>
              <rect x={220 + i * 10.6} y="152" width="3" height="12" fill={PAPER} fillOpacity="0.35" />
              <rect x={224.2 + i * 10.6} y="152" width="3" height="12" fill={PAPER} fillOpacity="0.35" />
            </g>
          ))}

          {/* attic with relief panels */}
          <g fill={HH}>
            <rect x="224" y="108" width="272" height="31" />
            <rect x="220" y="103" width="280" height="6" />
          </g>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={i}
              x={232 + i * 54}
              y="113"
              width="42"
              height="21"
              fill="none"
              stroke={PAPER}
              strokeOpacity="0.4"
              strokeWidth="1.5"
            />
          ))}
        </g>
      </Layer>

      {/* 4 — water lines */}
      <Layer n={4} fx={38} fy={10} scroll={!hero}>
        <g stroke="#16283E" strokeOpacity="0.16" strokeWidth="1.5" fill="none">
          <path d="M660 262 Q750 256 840 262 T1020 262 T1200 262 T1380 262 T1560 262" />
          <path d="M700 274 Q820 268 940 274 T1180 274 T1420 274 T1660 274" />
        </g>
      </Layer>

      {/* 5 — foreground ground (same colour as footer) + torii */}
      <Layer n={5} fx={52} fy={0} scroll={!hero}>
        <g fill="#A53A33">
          <rect x="1196" y="226" width="7" height="64" />
          <rect x="1236" y="226" width="7" height="64" />
          <rect x="1190" y="240" width="58" height="6" />
          <path d="M1176 224 Q1219.5 214 1263 224 L1265 234 Q1219.5 226 1174 234 Z" />
        </g>
        <path
          d="M0 300 L0 284 Q120 270 240 284 T480 284 T720 284 T960 284 T1200 284 T1440 284 L1440 300 Z"
          fill={ground}
        />
      </Layer>
    </div>
  );
}
