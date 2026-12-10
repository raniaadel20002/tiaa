import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";

import { routing } from "@/src/i18n/routing";
import { LocalBusinessJsonLd } from "@/src/components/json-ld";
import { SiteSettingsProvider } from "@/src/shared/components/site-settings-provider";
import { loadPublicSiteSettings } from "@/src/shared/api/get-public-site-settings";
import { SITE } from "@/src/shared/config/site-config";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: {
      default: `${SITE.name} | Hurghada Tours & Red Sea Excursions`,
      template: `%s | ${SITE.name}`,
    },
    authors: [{ name: SITE.name }],
    creator: SITE.name,
    publisher: SITE.name,
    openGraph: { siteName: SITE.name },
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
