import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { CartPage } from "@/src/features/cart/components/cart-page";
import { createPageMetadata } from "@/src/shared/seo/metadata";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "CartPage.metadata" });

  return createPageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/cart",
    locale,
    noIndex: true,
  });
}

export default function Page() {
  return <CartPage />;
}
