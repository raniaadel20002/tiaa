import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { CategoriesSection } from "@/src/features/categories/components/categories-section";
import { FaqSection } from "@/src/features/faq/components/faq-section";
import { HeroSection } from "@/src/features/hero/components/hero-section";
import { ToursSection } from "@/src/features/tours/components/tours-section";
import { PopularDestinationsSection } from "@/src/features/destinations/components/popular-destinations-section";
import { HowItWorksSection } from "@/src/features/how-it-works/components/how-it-works-section";
import { BlogsSection } from "@/src/features/blogs/components/blogs-section";
import { HomeGallerySection } from "@/src/features/gallery/components/home-gallery-section";
import { HomeReviewsSection } from "@/src/features/tours/components/home-reviews-section";
import { createPageMetadata } from "@/src/shared/seo/metadata";
import { RevealOnView } from "@/src/components/reveal-on-view";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Hero" });

  return createPageMetadata({
    title: `${t("titlePart1")} ${t("titlePart2")}`,
    description: t("description"),
    path: "/",
    locale,
    keywords: [
      "Tiaa Egypt",
      "Hurghada tours",
      "Red Sea trips",
      "desert safari Hurghada",
      "snorkeling Hurghada",
      "Egypt excursions",
    ],
  });
}

export default function Home() {
  return (
    <>
      <HeroSection />
      <RevealOnView>
        <CategoriesSection />
      </RevealOnView>
      <RevealOnView>
        <ToursSection />
      </RevealOnView>
      <RevealOnView>
        <PopularDestinationsSection />
      </RevealOnView>
      <RevealOnView>
        <HowItWorksSection />
      </RevealOnView>
      <RevealOnView>
        <HomeGallerySection />
      </RevealOnView>
      <RevealOnView>
        <BlogsSection />
      </RevealOnView>
      <RevealOnView>
        <FaqSection />
      </RevealOnView>
      {/* <RevealOnView>
        <HomeReviewsSection />
      </RevealOnView> */}
    </>
  );
}
