"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { motion, type Variants, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";

import { useGetBlogsQuery } from "@/src/features/blogs/api/get-blogs";
import { BlogCard } from "./blog-card";

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: (column: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      delay: column * 0.05,
      ease: "easeOut",
    },
  }),
};

function BlogCardSkeleton() {
  return (
    <div className="h-[360px] sm:h-[385px] lg:h-[400px] animate-pulse rounded-[22px] bg-[#dfe9e6]" />
  );
}

const INITIAL_PAGE_SIZE = 9;

export function BlogsGrid() {
  const [visibleCount, setVisibleCount] = useState(INITIAL_PAGE_SIZE);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string>("all");
  const shouldReduceMotion = useReducedMotion();
  const { data: blogs, isLoading, error } = useGetBlogsQuery({ pageSize: 50 });
  const t = useTranslations("BlogsPage");

  const tagOptions = useMemo(
    () => [
      { key: "all", label: t("tags.all"), terms: [] },
      {
        key: "sea",
        label: t("tags.sea"),
        terms: ["diving", "snorkel", "sea", "reef", "red sea", "island", "plongée", "tauchen", "nurkowanie"],
      },
      {
        key: "history",
        label: t("tags.history"),
        terms: ["history", "pyramid", "giza", "luxor", "temple", "karnak", "cairo", "histoire", "geschichte", "historia"],
      },
      {
        key: "safari",
        label: t("tags.safari"),
        terms: ["safari", "desert", "quad", "bedouin", "désert", "wüste", "pustyni"],
      },
      {
        key: "tips",
        label: t("tags.tips"),
        terms: ["guide", "tips", "first-timer", "plan", "conseils", "tipps", "porady"],
      },
    ],
    [t],
  );

  const filteredBlogs = useMemo(() => {
    const list = blogs ?? [];
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const activeTag = tagOptions.find((tag) => tag.key === selectedTag);

    return list.filter((blog) => {
      const searchableText = [
        blog.title,
        blog.content,
        ...(blog.blogSections?.map((s) => `${s.title} ${s.content}`) ?? []),
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !normalizedQuery || searchableText.includes(normalizedQuery);
      const matchesTag =
        !activeTag ||
        activeTag.key === "all" ||
        activeTag.terms.some((term) => searchableText.includes(term));

      return matchesSearch && matchesTag;
    });
  }, [blogs, searchQuery, selectedTag, tagOptions]);

  const displayedBlogs = filteredBlogs.slice(0, visibleCount);
  const hasMore = visibleCount < filteredBlogs.length;

  function handleLoadMore() {
    setVisibleCount((prev) => prev + 9);
  }

  return (
    <div className="mb-12">
      {/* Search Bar */}
      <div className="relative">
        <Search
          size={17}
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#087D89]"
        />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setVisibleCount(INITIAL_PAGE_SIZE);
          }}
          placeholder={t("search.placeholder")}
          aria-label={t("search.placeholder")}
          className="h-[46px] w-full rounded-full border border-[#888888]/50 bg-white pl-11 pr-10 text-[14px] text-[#075664] outline-none transition-colors placeholder:text-[#888888] focus:border-[#075664]"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            aria-label="Clear search"
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-[#888888] hover:text-[#075664] cursor-pointer"
          >
            <X size={15} />
          </button>
        )}
      </div>

      {/* Popular Tags */}
      <div className="mt-4 mb-8 flex flex-wrap items-center gap-2.5">
        <span className="mr-1 text-[13px] font-semibold text-[#075664]">
          {t("tags.label")}
        </span>
        {tagOptions.map((tag) => {
          const isActive = selectedTag === tag.key;
          return (
            <button
              key={tag.key}
              type="button"
              onClick={() => {
                setSelectedTag(tag.key);
                setVisibleCount(INITIAL_PAGE_SIZE);
              }}
              className={`rounded-full border px-4 py-1.5 text-[13px] font-medium transition-colors cursor-pointer ${
                isActive
                  ? "border-[#075664] bg-[#075664] text-white"
                  : "border-[#075664]/40 bg-white text-[#075664] hover:border-[#075664]"
              }`}
            >
              {tag.label}
            </button>
          );
        })}
      </div>

      {/* Blog Cards Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
        {isLoading
          ? Array.from({ length: 6 }).map((_, i) => <BlogCardSkeleton key={i} />)
          : displayedBlogs.map((blog, idx) => (
              <motion.div
                key={blog.id}
                custom={idx % 3}
                variants={cardVariants}
                initial={shouldReduceMotion ? false : "hidden"}
                whileInView={shouldReduceMotion ? undefined : "show"}
                viewport={{ once: true, margin: "-40px" }}
              >
                <BlogCard blog={blog} />
              </motion.div>
            ))}
      </div>

      {/* Error / Empty State */}
      {!isLoading && error && (
        <div
          role="alert"
          className="py-16 text-center text-base text-[#888888]"
        >
          {t("grid.error")}
        </div>
      )}

      {!isLoading && !error && filteredBlogs.length === 0 && (
        <div className="py-16 text-center text-base text-[#888888]">
          {t("grid.empty")}
        </div>
      )}

      {/* View More Button */}
      {!isLoading && hasMore && (
        <div className="mt-10 sm:mt-12 flex justify-center">
          <button
            type="button"
            onClick={handleLoadMore}
            className="inline-flex items-center justify-center rounded-full border border-[#075664] bg-transparent px-12 py-3 text-[15px] font-semibold text-[#075664] transition-colors hover:bg-[#075664] hover:text-white cursor-pointer"
          >
            {t("grid.viewMore")}
          </button>
        </div>
      )}
    </div>
  );
}
