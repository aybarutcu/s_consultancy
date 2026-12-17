import Link from "next/link";
import { Logo } from "./Logo";
import { LangSwitch } from "./LangSwitch";
import type { Locale } from "@/lib/i18n";
import type { Dict } from "@/dictionaries/en";

export function Header({ lang, t }: { lang: Locale; t: Dict }) {
  const links = [
    { href: `/${lang}#services`, label: t.nav.services },
    { href: `/${lang}#process`, label: t.nav.process },
    { href: `/${lang}#team`, label: t.nav.team },
    { href: `/${lang}#contact`, label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-gold/70 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-page items-center justify-between gap-6 px-6 py-3">
        <Link href={`/${lang}`} aria-label="SEFIK">
          <Logo />
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 text-sm font-medium lg:flex"
        >
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition hover:text-shu">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <LangSwitch lang={lang} label={t.nav.language} />
          <a
            href={`/${lang}#contact`}
            className="rounded-full bg-shu px-5 py-2 text-sm font-semibold text-white transition hover:bg-shu-deep"
          >
            {t.nav.cta}
          </a>
        </div>

        {/* Mobile menu: no JS needed */}
        <details className="group relative lg:hidden">
          <summary className="flex h-10 cursor-pointer list-none items-center rounded-full border border-gold px-4 text-sm font-medium marker:hidden [&::-webkit-details-marker]:hidden">
            {t.nav.menu}
          </summary>
          <div className="absolute right-0 mt-3 w-72 space-y-4 rounded-2xl border border-gold bg-paper p-5 shadow-xl">
            <nav className="flex flex-col gap-3 text-base font-medium">
              {links.map((l) => (
                <a key={l.href} href={l.href}>
                  {l.label}
                </a>
              ))}
            </nav>
            <LangSwitch lang={lang} label={t.nav.language} />
          </div>
        </details>
      </div>
    </header>
  );
}
