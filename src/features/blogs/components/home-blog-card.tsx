"use client";

import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";

import { AppImage } from "@/src/shared/components/app-image";
import { generateSlug } from "@/src/features/tours/utils/slugify";
import type { Blog } from "@/src/features/admin/blogs/types";
import { Link } from "@/src/i18n/navigation";

interface HomeBlogCardProps {
  blog: Blog;
}

export function HomeBlogCard({ blog }: HomeBlogCardProps) {
  const t = useTranslations("Blogs");
  const blogUrl = `/blogs/${generateSlug(blog.id, blog.title)}`;

  return (
    <Link href={blogUrl} className="group block h-full">
      <article className="relative h-[370px] sm:h-[395px] lg:h-[410px] w-full overflow-hidden rounded-[24px] bg-[#087D89] select-none">
        {/* Background Blog Image */}
        <AppImage
          src={blog.imageUrl}
          alt={blog.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Bottom Dark Gradient Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
        />

        {/* Bottom-Left Blog Title */}
        <h3 className="font-heading absolute bottom-5 left-5 right-[155px] sm:right-[165px] z-10 text-[20px] sm:text-[22px] font-bold leading-[1.25] text-white line-clamp-2">
          {blog.title}
        </h3>

        {/* Bottom-Right Cutout Notch + White Read More Pill */}
        <div className="absolute bottom-0 right-0 z-10 rounded-tl-[24px] bg-[#087D89] pl-3 pt-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-[13px] sm:text-[14px] font-semibold text-[#075664] transition-colors group-hover:bg-[#F2B632]">
            <span>{t("readMore")}</span>
            <ArrowRight
              size={14}
              strokeWidth={2}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </span>
        </div>
      </article>
    </Link>
  );
}
