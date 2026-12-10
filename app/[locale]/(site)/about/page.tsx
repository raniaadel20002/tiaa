import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { AboutPage } from "@/src/features/about/components/about-page";
import { createPageMetadata } from "@/src/shared/seo/metadata";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "AboutPage.metadata" });

  return createPageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/about",
    locale,
  });
}

export default function Page() {
  return <AboutPage />;
}
