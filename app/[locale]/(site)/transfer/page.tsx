import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { TransferPage } from "@/src/features/transfer/components/transfer-page";
import { createPageMetadata } from "@/src/shared/seo/metadata";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({
    locale,
    namespace: "TransferPage.metadata",
  });

  return createPageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/transfer",
    locale,
    image: "/Transfer/hero.png",
  });
}

export default function Page() {
  return <TransferPage />;
}
