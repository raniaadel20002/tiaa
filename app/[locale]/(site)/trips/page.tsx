import { Suspense } from "react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { TripsPage } from "@/src/features/tours/components/trips-page";
import { createPageMetadata } from "@/src/shared/seo/metadata";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "TripsPage.metadata" });

  return createPageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/trips",
    locale,
  });
}

export default function Page() {
  return (
    <Suspense fallback={<div className="flex min-h-[50vh] items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-[#F36F21] border-t-transparent" /></div>}>
      <TripsPage />
    </Suspense>
  );
}
