import type { MetadataRoute } from "next";
import { SITE } from "@/src/shared/config/site-config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin",
          "/cart",
          "/checkout",
          "/saved-trips",
          "/fr/cart",
          "/fr/checkout",
          "/fr/saved-trips",
          "/de/cart",
          "/de/checkout",
          "/de/saved-trips",
        ],
      },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
