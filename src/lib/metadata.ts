import type { Metadata } from "next";
import { site } from "@/content/site";
import { LOCALES, type Locale } from "@/content/types";
import { DEFAULT_LOCALE, getDictionary, localePath } from "./i18n";

const OG_LOCALE: Record<Locale, string> = { fr: "fr_FR", en: "en_US", mg: "mg_MG" };

export function buildMetadata(locale: Locale): Metadata {
  const { meta } = getDictionary(locale);
  return {
    metadataBase: new URL(site.url),
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: localePath(locale),
      languages: { ...Object.fromEntries(LOCALES.map((l) => [l, localePath(l)])), "x-default": localePath(DEFAULT_LOCALE) },
    },
    openGraph: {
      type: "website",
      url: localePath(locale),
      title: meta.title,
      description: meta.description,
      locale: OG_LOCALE[locale],
      images: [{ url: "/images/og.png", width: 1200, height: 630, alt: meta.title }],
    },
    twitter: { card: "summary_large_image" },
  };
}
