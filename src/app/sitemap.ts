import type { MetadataRoute } from "next";
import { htmlLang, locales } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map((l) => ({
    url: `${siteUrl}/${l}`,
    changeFrequency: "monthly",
    priority: l === "ja" || l === "en" ? 1 : 0.8,
    alternates: {
      languages: Object.fromEntries(
        locales.map((x) => [htmlLang[x], `${siteUrl}/${x}`]),
      ),
    },
  }));
}
