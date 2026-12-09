"use client";

import { useEffect, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "framer-motion";

import { Link } from "@/src/i18n/navigation";
import { useGetBlogQuery } from "@/src/features/blogs/api/get-blog";
import { useGetBlogsQuery } from "@/src/features/blogs/api/get-blogs";
import { BlogDetailHero } from "./blog-detail/blog-detail-hero";
import { BlogDetailContent } from "./blog-detail/blog-detail-content";
import { BlogDetailSidebar } from "./blog-detail/blog-detail-sidebar";
import { ReadingProgressBar } from "./blog-detail/reading-progress-bar";
import { BlogCard } from "./blog-card";
import {
  extractIdFromSlug,
  generateSlug,
} from "@/src/features/tours/utils/slugify";
import type { Blog } from "@/src/features/admin/blogs/types";

interface BlogDetailPageProps {
  slug: string;
  initialBlog?: Blog | null;
  initialRecentBlogs?: Blog[];
}

function ScrollReveal({ children }: { children: ReactNode }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      viewport={{ once: true, margin: "-60px" }}
    >
      {children}
    </motion.div>
  );
}

export function BlogDetailPage({
  slug,
  initialBlog,
  initialRecentBlogs,
}: BlogDetailPageProps) {
  const id = extractIdFromSlug(slug) ?? 0;
  const t = useTranslations("BlogDetail");

  const { data: blog, isLoading, error } = useGetBlogQuery(id);
  const { data: recentBlogs } = useGetBlogsQuery({
    pageSize: 4,
    pageNumber: 1,
  });

  const currentBlog = blog || initialBlog;
  const currentRecent = (recentBlogs || initialRecentBlogs || []).filter(
    (b) => b.id !== currentBlog?.id,
  );

  useEffect(() => {
    if (currentBlog && currentBlog.title && id) {
      const expectedSlug = generateSlug(currentBlog.id, currentBlog.title);
      if (slug !== expectedSlug) {
        const newUrl =
          window.location.pathname.replace(slug, expectedSlug) +
          window.location.search;
        window.history.replaceState(null, "", newUrl);
      }
    }
  }, [currentBlog, slug, id]);

  if (isLoading && !currentBlog) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#F6F7F3]">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#075664] border-t-transparent" />
      </div>
    );
  }

  if ((error || !currentBlog) && !isLoading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center bg-[#F6F7F3] px-4 text-center">
        <p className="mb-4 text-lg font-bold text-[#075664]">
          {t("error.title")}
        </p>
        <Link
          href="/blogs"
          className="inline-flex items-center gap-2 rounded-full bg-[#075664] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#087D89]"
        >
          &larr; {t("error.back")}
        </Link>
      </div>
    );
  }

  if (!currentBlog) return null;

  return (
    <div className="min-h-screen bg-[#F6F7F3] text-[#075664] antialiased">
      {/* Scroll Reading Progress Bar */}
      <ReadingProgressBar />

      {/* Header & Hero Image */}
      <ScrollReveal>
        <BlogDetailHero
          title={currentBlog.title}
          imageUrl={currentBlog.imageUrl}
        />
      </ScrollReveal>

      {/* Main 2-Column Content Layout */}
      <main className="mx-auto w-full max-w-[1392px] px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_310px] lg:gap-12 xl:gap-16">
          <ScrollReveal>
            <BlogDetailContent blog={currentBlog} />
          </ScrollReveal>
          <BlogDetailSidebar blog={currentBlog} />
        </div>
      </main>

      {/* Bottom Recent Posts (Up to 3 cards) */}
      {currentRecent.length > 0 && (
        <ScrollReveal>
          <section className="py-10 sm:py-14">
            <div className="mx-auto w-full max-w-[1392px] px-5 sm:px-8 lg:px-12">
              <h2 className="font-heading mb-8 text-center text-[28px] sm:text-[32px] font-bold text-[#075664]">
                {t("related.title")}
              </h2>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
                {currentRecent.slice(0, 3).map((item) => (
                  <BlogCard key={item.id} blog={item} />
                ))}
              </div>
            </div>
          </section>
        </ScrollReveal>
      )}
    </div>
  );
}
