"use client";

import { useTranslations } from "next-intl";

import { Link } from "@/src/i18n/navigation";
import { useGetBlogsQuery } from "@/src/features/blogs/api/get-blogs";
import { HomeBlogCard } from "./home-blog-card";

function BlogsSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
      {Array.from({ length: 3 }).map((_, i) => (
        <div
          key={i}
          className="h-[370px] sm:h-[395px] lg:h-[410px] animate-pulse rounded-[22px] bg-white/15"
        />
      ))}
    </div>
  );
}

export function BlogsSection() {
  const { data: blogs, isLoading, error } = useGetBlogsQuery({
    pageSize: 3,
    pageNumber: 1,
  });
  const t = useTranslations("Blogs");

  const displayedBlogs = blogs?.slice(0, 3) || [];

  return (
    <section
      id="blog"
      className="bg-[#075664] py-[56px] sm:py-[72px] lg:py-[96px]"
    >
      <div className="mx-auto w-full max-w-[1392px] px-5 sm:px-8 lg:px-12">
        {/* Centered Header */}
        <div className="mx-auto max-w-[600px] text-center">
          <h2 className="font-heading text-[34px] sm:text-[42px] lg:text-[48px] font-bold leading-[1.15] tracking-[-0.02em] text-white">
            {t("title")}
          </h2>

          <p className="mx-auto mt-3 text-[15px] sm:text-[17px] leading-[1.5] text-white/90">
            {t("subtitle")}
          </p>
        </div>

        {/* Content */}
        <div className="mt-10 sm:mt-12">
          {isLoading && <BlogsSkeleton />}

          {!isLoading && error && (
            <div
              className="rounded-[22px] border border-white/20 bg-white/10 py-14 text-center"
              role="alert"
            >
              <p className="text-base text-white/90">{t("error")}</p>
            </div>
          )}

          {!isLoading && !error && displayedBlogs.length === 0 && (
            <div className="rounded-[22px] border border-white/20 bg-white/10 py-14 text-center">
              <p className="text-base text-white/90">{t("empty")}</p>
            </div>
          )}

          {!isLoading && displayedBlogs.length > 0 && (
            <div
              className={
                displayedBlogs.length === 1
                  ? "mx-auto grid max-w-[420px] grid-cols-1 gap-6"
                  : displayedBlogs.length === 2
                    ? "mx-auto grid max-w-[860px] grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-7"
                    : "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7"
              }
            >
              {displayedBlogs.map((blog) => (
                <HomeBlogCard key={blog.id} blog={blog} />
              ))}
            </div>
          )}
        </div>

        {/* View More Outline Pill CTA */}
        <div className="mt-10 sm:mt-12 flex justify-center">
          <Link
            href="/blogs"
            className="inline-flex items-center justify-center rounded-full border border-white/80 bg-[#063E42]/40 px-12 sm:px-14 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-white hover:text-[#075664]"
          >
            {t("viewMore")}
          </Link>
        </div>
      </div>
    </section>
  );
}
