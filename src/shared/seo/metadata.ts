import type { Metadata } from "next";

import { defaultLocale, locales, type AppLocale } from "@/src/i18n/locales";
import { SITE } from "@/src/shared/config/site-config";

const OG_LOCALE_MAP: Record<AppLocale, string> = {
  en: "en_US",
  fr: "fr_FR",
  de: "de_DE",
};

export function getLocalizedPath(path: string, locale?: string): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  if (!locale || locale === defaultLocale) {
    return normalizedPath;
  }
  return normalizedPath === "/" ? `/${locale}` : `/${locale}${normalizedPath}`;
}

export function getLocalizedUrl(path: string, locale?: string): string {
  return new URL(getLocalizedPath(path, locale), SITE.url).toString();
}

export function getLanguageAlternates(path: string): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const loc of locales) {
    languages[loc] = getLocalizedUrl(path, loc);
  }
  languages["x-default"] = getLocalizedUrl(path, defaultLocale);
  return languages;
}

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  locale?: string;
  image?: string;
  imageAlt?: string;
  keywords?: string[];
  noIndex?: boolean;
  type?: "website" | "article";
}

export function createPageMetadata({
  title,
  description,
  path,
  locale = defaultLocale,
  image = "/Home/hero/Hero.png",
  imageAlt = title,
  keywords,
  noIndex = false,
  type = "website",
}: PageMetadataOptions): Metadata {
  const canonicalUrl = getLocalizedUrl(path, locale);
  const resolvedLocale = (
    locales.includes(locale as AppLocale) ? locale : defaultLocale
  ) as AppLocale;
  const ogLocale = OG_LOCALE_MAP[resolvedLocale];
  const alternateOgLocales = Object.entries(OG_LOCALE_MAP)
    .filter(([loc]) => loc !== resolvedLocale)
    .map(([, val]) => val);

  return {
    title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
      ...(noIndex ? {} : { languages: getLanguageAlternates(path) }),
    },
    openGraph: {
      type,
      siteName: SITE.name,
      locale: ogLocale,
      alternateLocale: alternateOgLocales,
      url: canonicalUrl,
      title,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}
