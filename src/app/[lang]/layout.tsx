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

export const viewport: Viewport = { themeColor: "#FFFFFF" };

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
    title: { default: t.meta.title, template: "%s | BSHM" },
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
      siteName: "BSHM",
      type: "website",
      locale: lang,
      images: [{ url: `/og/${lang}.png`, width: 1200, height: 630, alt: t.meta.title }],
    },
    twitter: { card: "summary_large_image" },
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

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "BSHM",
    legalName: "FeyaTech UG (haftungsbeschränkt)",
    url: `${siteUrl}/${lang}`,
    logo: `${siteUrl}/logo.png`,
    description: t.meta.description,
    email: "info@bshm.eu",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Pestalozzistraße 25",
      postalCode: "22305",
      addressLocality: "Hamburg",
      addressCountry: "DE",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: "info@bshm.eu",
      availableLanguage: [...locales],
    },
  };

  return (
    <html
      lang={htmlLang[lang]}
      className={`${lato.variable} ${notoJp.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organization).replace(/</g, "\\u003c"),
          }}
        />
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-navy px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:px-5 focus:py-3"
        >
          {t.nav.skip}
        </a>
        <Header lang={lang} t={t} />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">{children}</main>
        <Footer lang={lang} t={t} />
      </body>
    </html>
  );
}
