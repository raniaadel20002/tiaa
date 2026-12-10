import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { BlogsPage } from "@/src/features/blogs/components/blogs-page";
import { createPageMetadata } from "@/src/shared/seo/metadata";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "BlogsPage.metadata" });

  return createPageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/blogs",
    locale,
  });
}

export default function Page() {
  return <BlogsPage />;
}
