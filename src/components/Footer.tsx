import Link from "next/link";
import { Logo } from "./Logo";
import { LandscapeScene } from "./LandscapeScene";
import type { Locale } from "@/lib/i18n";
import type { Dict } from "@/dictionaries/en";

export function Footer({ lang, t }: { lang: Locale; t: Dict }) {
  return (
    <footer>
      <LandscapeScene variant="footer" />
      <div className="bg-paper-deep">
        <div className="mx-auto max-w-page px-6 pb-12 pt-4">
          <div className="flex flex-col justify-between gap-8 md:flex-row">
            <div className="max-w-md space-y-4">
              <Logo />
              <p className="text-sm leading-relaxed text-mute">
                {t.footer.disclaimer}
              </p>
            </div>
            <nav className="flex flex-col gap-2 text-sm md:items-end">
              <Link href={`/${lang}/impressum`} className="hover:text-shu">
                {t.footer.impressum}
              </Link>
              <Link href={`/${lang}/privacy`} className="hover:text-shu">
                {t.footer.privacy}
              </Link>
              <a href={`/${lang}`} className="text-mute hover:text-shu">
                ↑ {t.footer.back}
              </a>
            </nav>
          </div>
          <p className="mt-10 border-t border-gold/70 pt-6 text-xs text-mute">
            © 2026 SEFIK. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
