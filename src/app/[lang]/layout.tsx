import type { Metadata, Viewport } from "next";
import { Lato, Noto_Sans_JP } from "next/font/google";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  getDictionary,
  htmlLang,
  isLocale,
  locales,
} from "@/lib/i18n";
import { siteUrl } from "@/lib/site";

const lato = Lato({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "700", "900"],
  variable: "--font-lato",
  display: "swap",
});

const notoJp = Noto_Sans_JP({
  weight: ["400", "500", "700"],
  variable: "--font-noto-jp",
  display: "swap",
  preload: false,
});

export const viewport: Viewport = { themeColor: "#FAF7F2" };

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = await getDictionary(lang);
  return {
    metadataBase: new URL(siteUrl),
    title: { default: t.meta.title, template: "%s | SEFIK" },
    description: t.meta.description,
    alternates: {
      canonical: `/${lang}`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [htmlLang[l], `/${l}`])),
        "x-default": "/en",
      },
    },
    openGraph: {
      title: t.meta.title,
      description: t.meta.description,
      siteName: "SEFIK",
      type: "website",
      locale: lang,
    },
  };
}

export default async function LangLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = await getDictionary(lang);

  return (
    <html
      lang={htmlLang[lang]}
      className={`${lato.variable} ${notoJp.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <Header lang={lang} t={t} />
        <main className="flex-1">{children}</main>
        <Footer lang={lang} t={t} />
      </body>
    </html>
  );
}
