import Link from "next/link";
import { Logo } from "./Logo";
import { PixelFooter } from "./PixelFooter";
import type { Locale } from "@/lib/i18n";
import type { Dict } from "@/dictionaries/en";

export function Footer({ lang, t }: { lang: Locale; t: Dict }) {
  return (
    <footer className="relative isolate overflow-hidden bg-[#040C24] text-white">
      <div className="mx-auto max-w-page px-6 pb-10 pt-16">
        <div className="flex flex-col justify-between gap-8 md:flex-row">
          <div className="max-w-md space-y-4">
            <Logo tone="light" />
            <p className="text-sm leading-relaxed text-white/70">
              {t.footer.disclaimer}
            </p>
          </div>
          <nav className="flex flex-col gap-2 text-sm md:items-end">
            <Link href={`/${lang}/impressum`} className="hover:text-white/70">
              {t.footer.impressum}
            </Link>
            <Link href={`/${lang}/privacy`} className="hover:text-white/70">
              {t.footer.privacy}
            </Link>
            <a href={`/${lang}`} className="text-white/70 hover:text-white">
              ↑ {t.footer.back}
            </a>
          </nav>
        </div>
        <p className="mt-10 border-t border-white/15 pt-6 text-xs text-white/60">
          © 2026 BSHM. {t.footer.rights}
        </p>
      </div>
      <PixelFooter className="h-60 md:h-80" />
    </footer>
  );
}
