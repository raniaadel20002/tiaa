"use client";

import Image from "next/image";
import type { Blog } from "@/src/features/admin/blogs/types";
import { MobileTableOfContents } from "./mobile-table-of-contents";

interface BlogDetailContentProps {
  blog: Blog;
}

/** Parses **text** markdown and returns React nodes with bold text */
function renderContent(text: string) {
  const parts = text.split(/\*\*(.*?)\*\*/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-bold text-[#075664]">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

export function BlogDetailContent({ blog }: BlogDetailContentProps) {
  const paragraphs = blog.content.split("\n\n").filter(Boolean);

  return (
    <article className="w-full">
      {/* Mobile Table of Contents */}
      <div className="mb-8 lg:hidden">
        <MobileTableOfContents sections={blog.blogSections} />
      </div>

      {/* Intro Lead Paragraphs */}
      <div className="mb-8 space-y-4 text-[15px] sm:text-[16px] leading-[1.7] text-[#000000]">
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{renderContent(paragraph)}</p>
        ))}
      </div>

      {/* Sections */}
      <div className="space-y-9">
        {blog.blogSections?.map((section) => (
          <section
            key={section.id}
            id={`section-${section.id}`}
            className="scroll-mt-28"
          >
            <h2 className="font-heading mb-3.5 text-[22px] sm:text-[26px] font-bold leading-[1.25] text-[#075664]">
              {section.title}
            </h2>

            {section.imageUrl && (
              <div className="relative mb-5 aspect-[16/9] w-full overflow-hidden rounded-[20px] bg-[#dfe9e6]">
                <Image
                  src={section.imageUrl}
                  alt={section.title}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 860px, 100vw"
                />
              </div>
            )}

            <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.7] text-[#000000]">
              {section.content
                .split("\n\n")
                .filter(Boolean)
                .map((p, pIdx) => (
                  <p key={pIdx}>{renderContent(p)}</p>
                ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
