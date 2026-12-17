"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, localeNames, type Locale } from "@/lib/i18n";

export function LangSwitch({ lang, label }: { lang: Locale; label: string }) {
  const pathname = usePathname() ?? `/${lang}`;
  const rest = pathname.split("/").slice(2).join("/");
  const suffix = rest ? `/${rest}` : "";

  return (
    <nav aria-label={label} className="flex items-center gap-1 text-sm">
      {locales.map((l) => (
        <Link
          key={l}
          href={`/${l}${suffix}`}
          hrefLang={l}
          lang={l}
          aria-current={l === lang ? "true" : undefined}
          className={
            l === lang
              ? "rounded-full bg-navy px-3 py-1 font-semibold text-paper"
              : "rounded-full px-3 py-1 text-mute transition hover:text-shu"
          }
        >
          {localeNames[l]}
        </Link>
      ))}
    </nav>
  );
}
