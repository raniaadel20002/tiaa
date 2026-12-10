import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { SavedTripsPage } from "@/src/features/saved-trips/components/saved-trips-page";
import { createPageMetadata } from "@/src/shared/seo/metadata";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "SavedTripsPage.hero" });

  return createPageMetadata({
    title: t("title"),
    description: t("subtitle"),
    path: "/saved-trips",
    locale,
    noIndex: true,
  });
}

export default function Page() {
  return <SavedTripsPage />;
}

