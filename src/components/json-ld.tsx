import { SITE } from "@/src/shared/config/site-config";
import {
  getSiteSetting,
  getSiteSocialLinks,
  type SiteSettings,
} from "@/src/shared/config/site-settings";
import { loadPublicSiteSettings } from "@/src/shared/api/get-public-site-settings";

export function LocalBusinessJsonLd({
  settings,
}: {
  settings: SiteSettings | null;
}) {
  const name = getSiteSetting(settings, "site.brand.name");

  if (!name) {
    return null;
  }

  const tagline = getSiteSetting(settings, "site.brand.tagline");
  const streetAddress = getSiteSetting(
    settings,
    "site.contact.address.street",
  );
  const city = getSiteSetting(settings, "site.contact.address.city");
  const region = getSiteSetting(settings, "site.contact.address.region");
  const country = getSiteSetting(settings, "site.contact.address.country");
  const countryCode = getSiteSetting(
    settings,
    "site.contact.address.countryCode",
  );
  const latitudeValue = getSiteSetting(
    settings,
    "site.contact.geo.latitude",
  );
  const longitudeValue = getSiteSetting(
    settings,
    "site.contact.geo.longitude",
  );
  const latitude = latitudeValue ? Number(latitudeValue) : Number.NaN;
  const longitude = longitudeValue ? Number(longitudeValue) : Number.NaN;
  const hasCoordinates =
    Number.isFinite(latitude) && Number.isFinite(longitude);
  const telephone = getSiteSetting(
    settings,
    "site.contact.phones.primary",
  );
  const email = getSiteSetting(settings, "site.contact.emails.primary");
  const socialLinks = getSiteSocialLinks(settings)
    .filter((link) => link.name !== "WhatsApp")
    .map((link) => link.href);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": `${SITE.url}/#travelagency`,
    name,
    ...(tagline ? { alternateName: `${name} - ${tagline}` } : {}),
    description:
      "Tours and excursions from Hurghada, including desert safaris, Red Sea island trips, diving, and cultural tours.",
    url: SITE.url,
    image: new URL("/Hero/orangebay.webp", SITE.url).toString(),
    ...(socialLinks.length > 0 ? { sameAs: socialLinks } : {}),
    ...(telephone ? { telephone } : {}),
    ...(email ? { email } : {}),
    ...(streetAddress || city || region || country
      ? {
          address: {
            "@type": "PostalAddress",
            ...(streetAddress ? { streetAddress } : {}),
            ...(city ? { addressLocality: city } : {}),
            ...(region ? { addressRegion: region } : {}),
            ...(country ? { addressCountry: countryCode ?? country } : {}),
          },
        }
      : {}),
    ...(hasCoordinates
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude,
            longitude,
          },
        }
      : {}),
    areaServed: [
      { "@type": "City", name: "Hurghada" },
      { "@type": "City", name: "El Gouna" },
      { "@type": "City", name: "Makadi Bay" },
      { "@type": "City", name: "Sahl Hasheesh" },
      { "@type": "City", name: "Soma Bay" },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export async function TouristTripJsonLd({
  name,
  description,
  price,
  currency = "EUR",
  imageUrl,
  url,
}: {
  name: string;
  description: string;
  price?: number;
  currency?: string;
  imageUrl?: string;
  url: string;
}) {
  const result = await loadPublicSiteSettings();
  const providerName =
    result.status === "available"
      ? getSiteSetting(result.settings, "site.brand.name")
      : null;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name,
    description: description.replace(/<[^>]+>/g, "").slice(0, 250),
    url,
    image: imageUrl,
    provider: {
      "@type": "TravelAgency",
      ...(providerName ? { name: providerName } : {}),
      url: SITE.url,
    },
    offers: price
      ? {
          "@type": "Offer",
          price: price.toString(),
          priceCurrency: currency,
          availability: "https://schema.org/InStock",
          url,
        }
      : undefined,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
