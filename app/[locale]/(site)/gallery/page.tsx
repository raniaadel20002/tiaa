import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { GallerySection } from "@/src/features/gallery/components/gallery-section";
import { createPageMetadata } from "@/src/shared/seo/metadata";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "GalleryPage.metadata" });

  return createPageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/gallery",
    locale,
  });
}

export default function GalleryPage() {
  return <GallerySection />;
}
