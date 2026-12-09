import { cache } from "react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { TripDetailsPage } from "@/src/features/tours/components/single/trip-details-page";
import type { Trip } from "@/src/features/tours/types/trip";
import { normalizeTrip } from "@/src/features/tours/utils/normalize-trip";
import { extractIdFromSlug } from "@/src/features/tours/utils/slugify";
import { getApiUrl, getLanguageHeaders } from "@/src/shared/config/api";
import { TouristTripJsonLd } from "@/src/components/json-ld";
import { SITE } from "@/src/shared/config/site-config";
import { createPageMetadata } from "@/src/shared/seo/metadata";

const getServerTrip = cache(async (id: number, locale: string): Promise<Trip | null> => {
  try {
    const response = await fetch(getApiUrl(`/api/Trips/${id}`), {
      headers: getLanguageHeaders(locale),
      next: { revalidate: 3600 },
    });

    if (!response.ok) return null;

    const json = await response.json();
    if (!json?.data) return null;

    return normalizeTrip(json.data as Trip);
  } catch {
    return null;
  }
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}): Promise<Metadata> {
  const { slug, locale } = await params;
  const t = await getTranslations({ locale, namespace: "TripsPage.single.metadata" });
  const id = extractIdFromSlug(slug);

  if (!id) {
    return createPageMetadata({
      title: t("notFoundTitle"),
      description: t("notFoundDescription"),
      path: `/trips/${slug}`,
      noIndex: true,
    });
  }

  const trip = await getServerTrip(id, locale);
  if (!trip) {
    return createPageMetadata({
      title: t("fallbackTitle"),
      description: t("fallbackDescription"),
      path: `/trips/${slug}`,
      noIndex: true,
    });
  }

  const plainDescription = (trip.description || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const description =
    plainDescription.length > 160
      ? `${plainDescription.slice(0, 157).trimEnd()}...`
      : plainDescription;

  return createPageMetadata({
    title: trip.name,
    description:
      description || t("fallbackDescription"),
    path: `/trips/${slug}`,
    image: trip.images?.[0]?.imageUrl || undefined,
  });
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}) {
  const { slug, locale } = await params;
  const id = extractIdFromSlug(slug);

  const tripData = id ? await getServerTrip(id, locale) : null;

  return (
    <>
      {tripData ? (
        <TouristTripJsonLd
          name={tripData.name}
          description={tripData.description || ""}
          price={tripData.adultPrice}
          currency={tripData.currencyName || "EUR"}
          imageUrl={tripData.images?.[0]?.imageUrl}
          url={new URL(`/trips/${slug}`, SITE.url).toString()}
        />
      ) : null}
      <TripDetailsPage slug={slug} initialTrip={tripData} />
    </>
  );
}
