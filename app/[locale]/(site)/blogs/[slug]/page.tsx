import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BlogDetailPage } from "@/src/features/blogs/components/blog-detail-page";
import { fetchBlog } from "@/src/features/blogs/api/get-blog";
import { fetchBlogs } from "@/src/features/blogs/api/get-blogs";
import { extractIdFromSlug } from "@/src/features/tours/utils/slugify";
import type { AppLocale } from "@/src/i18n/locales";
import type { Blog } from "@/src/features/admin/blogs/types";
import { createPageMetadata } from "@/src/shared/seo/metadata";

interface PageProps {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  try {
    const { locale, slug } = await params;
    const id = extractIdFromSlug(slug);
    if (!id) throw new Error("Invalid Blog ID");

    const blog = await fetchBlog(Number(id), locale as AppLocale);
    const content = blog.content
      .replace(/<[^>]*>/g, " ")
      .replace(/[#*`~]/g, "")
      .replace(/\s+/g, " ")
      .trim();
    const description =
      content.length > 160 ? `${content.slice(0, 157).trimEnd()}...` : content;

    return createPageMetadata({
      title: blog.title,
      description: description || "Travel guides and stories from Hurghada and Egypt.",
      path: `/blogs/${slug}`,
      image: blog.imageUrl || undefined,
    });
  } catch {
    return createPageMetadata({
      title: "Egypt Travel Blog",
      description: "Travel guides and stories from Hurghada and Egypt.",
      path: `/blogs/${(await params).slug}`,
      noIndex: true,
    });
  }
}

export default async function Page({ params }: PageProps) {
  const { locale, slug } = await params;
  const id = extractIdFromSlug(slug);

  if (!id) {
    notFound();
  }

  let blog: Blog | null = null;
  try {
    blog = await fetchBlog(Number(id), locale as AppLocale);
  } catch {
    notFound();
  }

  if (!blog) {
    notFound();
  }

  let recentBlogs: Blog[] = [];
  try {
    const recents = await fetchBlogs({ pageSize: 4, pageNumber: 1 }, locale as AppLocale);
    recentBlogs = recents.filter((b) => b.id !== blog.id).slice(0, 3);
  } catch {
    recentBlogs = [];
  }

  return (
    <BlogDetailPage
      slug={slug}
      initialBlog={blog}
      initialRecentBlogs={recentBlogs}
    />
  );
}
