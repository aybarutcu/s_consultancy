import type { Dict } from "@/dictionaries/en";

export const locales = ["ja", "en", "de", "tr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  ja: "日本語",
  en: "English",
  de: "Deutsch",
  tr: "Türkçe",
};

export const htmlLang: Record<Locale, string> = {
  ja: "ja",
  en: "en",
  de: "de",
  tr: "tr",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export async function getDictionary(lang: Locale): Promise<Dict> {
  switch (lang) {
    case "ja":
      return (await import("@/dictionaries/ja")).ja;
    case "de":
      return (await import("@/dictionaries/de")).de;
    case "tr":
      return (await import("@/dictionaries/tr")).tr;
    default:
      return (await import("@/dictionaries/en")).en;
  }
}

/** Pick the best supported locale from an Accept-Language header. */
export function negotiateLocale(header: string | null): Locale {
  if (!header) return defaultLocale;
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      return {
        base: tag.trim().toLowerCase().split("-")[0],
        q: q ? parseFloat(q.split("=")[1]) || 0 : 1,
      };
    })
    .filter((x) => x.base && x.q > 0)
    .sort((a, b) => b.q - a.q);
  for (const { base } of ranked) {
    if (isLocale(base)) return base;
  }
  return defaultLocale;
}
