"use client";

import { useState, useEffect } from "react";
import type { Blog } from "@/src/features/admin/blogs/types";
import { TableOfContents } from "./table-of-contents";

interface BlogDetailSidebarProps {
  blog: Blog;
}

export function BlogDetailSidebar({ blog }: BlogDetailSidebarProps) {
  const [activeSection, setActiveSection] = useState<number | null>(null);

  useEffect(() => {
    function handleScroll() {
      const sections =
        document.querySelectorAll<HTMLElement>("[id^='section-']");
      const scrollPos = window.scrollY + 140;

      let current: number | null = null;
      sections.forEach((section) => {
        if (section.offsetTop <= scrollPos) {
          const id = section.id.replace("section-", "");
          current = Number(id);
        }
      });

      setActiveSection(current);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [blog.blogSections]);

  return (
    <aside className="hidden lg:block">
      <div className="sticky top-28">
        <TableOfContents
          sections={blog.blogSections}
          activeSection={activeSection}
        />
      </div>
    </aside>
  );
}
