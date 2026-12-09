"use client";

import { useState } from "react";
import { Check, ChevronRight, Link2 } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/src/i18n/navigation";
import { AppImage } from "@/src/shared/components/app-image";
import { WhatsAppIcon } from "@/src/shared/components/icons";

interface BlogDetailHeroProps {
  title: string;
  imageUrl?: string | null;
}

export function BlogDetailHero({ title, imageUrl }: BlogDetailHeroProps) {
  const t = useTranslations("BlogDetail");
  const [copied, setCopied] = useState(false);

  const heroImageSrc = imageUrl || "/Blogs/hero.png";

  function handleCopy() {
    if (typeof window !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  function handleWhatsAppShare() {
    if (typeof window !== "undefined") {
      const shareUrl = `https://wa.me/?text=${encodeURIComponent(
        `${title} - ${window.location.href}`,
      )}`;
      window.open(shareUrl, "_blank", "noopener,noreferrer");
    }
  }

  return (
    <header className="w-full pt-6 sm:pt-8">
      <div className="mx-auto w-full max-w-[1392px] px-5 sm:px-8 lg:px-12">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex flex-wrap items-center gap-1.5 text-[13px] sm:text-[14px]"
        >
          <Link
            href="/"
            className="text-[#888888] transition-colors hover:text-[#075664]"
          >
            {t("breadcrumb.home")}
          </Link>
          <ChevronRight size={14} className="text-[#888888]" />
          <Link
            href="/blogs"
            className="text-[#888888] transition-colors hover:text-[#075664]"
          >
            {t("breadcrumb.blogs")}
          </Link>
          <ChevronRight size={14} className="text-[#888888]" />
          <span className="line-clamp-1 max-w-[260px] sm:max-w-[460px] font-semibold text-[#075664]">
            {title}
          </span>
        </nav>

        {/* Headline + Share Pill Row */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <h1 className="font-heading max-w-[780px] text-[28px] sm:text-[36px] lg:text-[42px] font-bold leading-[1.15] tracking-[-0.02em] text-[#075664]">
            {title}
          </h1>

          {/* Share Pill */}
          <div className="inline-flex w-fit shrink-0 items-center gap-3 rounded-full border border-[#888888]/45 bg-white px-4 py-2 text-[13px] text-[#075664]">
            <span className="text-[#888888]">{t("share.title")}:</span>

            <button
              type="button"
              onClick={handleWhatsAppShare}
              aria-label="Share on WhatsApp"
              className="flex items-center justify-center text-[#075664] transition-colors hover:text-[#25D366] cursor-pointer"
            >
              <WhatsAppIcon className="size-4" />
            </button>

            <button
              type="button"
              onClick={handleCopy}
              aria-label={t("share.copyLink")}
              className="flex items-center gap-1 text-[#075664] transition-colors hover:text-[#087D89] cursor-pointer"
            >
              {copied ? (
                <Check size={15} className="text-emerald-600" />
              ) : (
                <Link2 size={15} />
              )}
            </button>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative mt-6 aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden rounded-[24px] bg-[#dfe9e6]">
          <AppImage
            src={heroImageSrc}
            alt={title}
            fill
            priority
            sizes="(min-width: 1392px) 1392px, 100vw"
            className="object-cover object-center"
          />
        </div>
      </div>
    </header>
  );
}
