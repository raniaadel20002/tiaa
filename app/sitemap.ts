import type { MetadataRoute } from "next";
import { getApiUrl } from "@/src/shared/config/api";
import { generateTripSlug, generateSlug } from "@/src/features/tours/utils/slugify";
import { SITE } from "@/src/shared/config/site-config";
import { getLanguageAlternates } from "@/src/shared/seo/metadata";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE.url;

  const staticPaths: {
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }[] = [
    { path: "/", changeFrequency: "daily", priority: 1.0 },
    { path: "/trips", changeFrequency: "daily", priority: 0.9 },
    { path: "/blogs", changeFrequency: "daily", priority: 0.8 },
    { path: "/gallery", changeFrequency: "weekly", priority: 0.7 },
    { path: "/about", changeFrequency: "monthly", priority: 0.7 },
    { path: "/contact-us", changeFrequency: "monthly", priority: 0.7 },
    { path: "/faq", changeFrequency: "monthly", priority: 0.6 },
  ];

  const staticRoutes: MetadataRoute.Sitemap = staticPaths.map(
    ({ path, changeFrequency, priority }) => ({
      url: path === "/" ? baseUrl : `${baseUrl}${path}`,
      lastModified: new Date(),
      changeFrequency,
      priority,
      alternates: {
        languages: getLanguageAlternates(path),
      },
    }),
  );

  let tripRoutes: MetadataRoute.Sitemap = [];
  try {
    const res = await fetch(getApiUrl("/api/Trips?PageNumber=1&PageSize=100"), {
      next: { revalidate: 3600 },
    });
    if (res.ok) {
      const data = await res.json();
      const items = data?.data || [];
      if (Array.isArray(items)) {
        tripRoutes = items.map((trip: { id: number; name: string }) => {
          const path = `/trips/${generateTripSlug(trip.id, trip.name)}`;
          return {
            url: `${baseUrl}${path}`,
            lastModified: new Date(),
            changeFrequency: "weekly" as const,
            priority: 0.9,
            alternates: {
              languages: getLanguageAlternates(path),
            },
          };
        });
      }
    }
  } catch {
    // Fallback if API offline during build
  }

  let blogRoutes: MetadataRoute.Sitemap = [];
  try {
    const res = await fetch(getApiUrl("/api/Blogs?PageNumber=1&PageSize=100"), {
      next: { revalidate: 3600 },
    });
    if (res.ok) {
      const data = await res.json();
      const items = data?.data || [];
      if (Array.isArray(items)) {
        blogRoutes = items.map((blog: { id: number; title: string }) => {
          const path = `/blogs/${generateSlug(blog.id, blog.title)}`;
          return {
            url: `${baseUrl}${path}`,
            lastModified: new Date(),
            changeFrequency: "weekly" as const,
            priority: 0.8,
            alternates: {
              languages: getLanguageAlternates(path),
            },
          };
        });
      }
    }
  } catch {
    // Fallback if API offline during build
  }

  return [...staticRoutes, ...tripRoutes, ...blogRoutes];
}
