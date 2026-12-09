import type { Metadata } from "next";

import { SITE } from "@/src/shared/config/site-config";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  noIndex?: boolean;
}

export function createPageMetadata({
  title,
  description,
  path,
  image = "/Hero/orangebay.webp",
  imageAlt = title,
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const canonicalUrl = new URL(path, SITE.url).toString();

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonicalUrl,
      title,
      description,
      images: [{ url: image, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}
