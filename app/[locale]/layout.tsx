import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";

import { routing } from "@/src/i18n/routing";
import { LocalBusinessJsonLd } from "@/src/components/json-ld";
import { SiteSettingsProvider } from "@/src/shared/components/site-settings-provider";
import { loadPublicSiteSettings } from "@/src/shared/api/get-public-site-settings";
import { getSiteSetting } from "@/src/shared/config/site-settings";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const result = await loadPublicSiteSettings();
  const brandName =
    result.status === "available"
      ? getSiteSetting(result.settings, "site.brand.name")
      : null;

  return {
    title: {
      default: brandName ?? "Hurghada Tours & Red Sea Excursions",
      template: brandName ? `%s | ${brandName}` : "%s",
    },
    ...(brandName
      ? {
          authors: [{ name: brandName }],
          creator: brandName,
          publisher: brandName,
          openGraph: { siteName: brandName },
        }
      : {}),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const settingsResult = await loadPublicSiteSettings();
  const settings =
    settingsResult.status === "available" ? settingsResult.settings : null;

  return (
    <NextIntlClientProvider>
      <SiteSettingsProvider settings={settings}>
        <LocalBusinessJsonLd settings={settings} />
        {children}
      </SiteSettingsProvider>
    </NextIntlClientProvider>
  );
}
