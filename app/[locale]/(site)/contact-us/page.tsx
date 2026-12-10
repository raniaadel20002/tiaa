import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ContactSection } from "@/src/features/contact/components/contact-section";
import { createPageMetadata } from "@/src/shared/seo/metadata";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "ContactPage.metadata" });

  return createPageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/contact-us",
    locale,
  });
}

export default function ContactUsPage() {
  return <ContactSection />;
}
