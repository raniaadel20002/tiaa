"use client";

import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/src/i18n/navigation";
import { useSiteSettings } from "@/src/shared/components/site-settings-provider";
import {
  getSiteSetting,
  getSiteSocialLinks,
} from "@/src/shared/config/site-settings";

const footerLinkClass =
  "inline-flex w-fit items-center gap-1.5 py-1.5 text-[14px] text-[#075664] transition-colors hover:text-[#087D89]";

export function Footer() {
  const t = useTranslations("Footer");
  const settings = useSiteSettings();
  const brandName = getSiteSetting(settings, "site.brand.name") || "Tiaa Egypt";
  const socialLinks = getSiteSocialLinks(settings);

  const quickLinks = [
    { label: t("home"), href: "/" },
    { label: t("tours"), href: "/trips" },
    { label: t("destinations"), href: "/experiences" },
    { label: t("blog"), href: "/blogs" },
    { label: t("faqShort"), href: "/faq" },
  ];

  const supportLinks = [
    { label: t("contactUs"), href: "/contact-us" },
    { label: t("helpCenter"), href: "/faq" },
    { label: t("aboutUs"), href: "/about" },
  ];

  const legalLinks = [
    { label: t("privacyPolicy"), href: "/about" },
    { label: t("termsConditions"), href: "/about" },
  ];

  return (
    <footer className="w-full bg-[#F6F7F3] pb-8 text-[#075664]">
      {/* Top Sweeping Double-Wave Ribbon */}
      <div className="w-full overflow-hidden">
        <svg
          viewBox="0 0 1440 110"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="block h-[48px] sm:h-[76px] lg:h-[100px] w-full"
        >
          <path
            d="M0 78C210 22 430 34 720 62C1010 90 1230 32 1440 10V42C1220 64 1000 104 710 74C420 44 210 52 0 108V78Z"
            fill="#8ED5D6"
          />
          <path
            d="M0 32C220 -8 450 26 730 68C1010 110 1240 62 1440 44V82C1230 102 1000 112 720 72C440 32 220 28 0 92V32Z"
            fill="#075664"
          />
        </svg>
      </div>

      <div className="mx-auto w-full max-w-[1392px] px-5 pt-8 sm:px-8 sm:pt-10 lg:px-12 lg:pt-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-0">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-1 lg:pr-10">
            <Link
              href="/"
              className="inline-flex items-center transition-transform hover:scale-[1.01]"
              aria-label={brandName}
            >
              <Image
                src="/Home/hero/logo.png"
                alt={brandName}
                width={160}
                height={64}
                unoptimized
                className="h-[75px] sm:h-[92px] w-auto object-contain"
              />
            </Link>

            <p className="mt-4 text-[14px] leading-relaxed text-[#075664]">
              {t("tagline")}
            </p>

            {socialLinks.length > 0 && (
              <div
                className="mt-5 flex items-center gap-3"
                role="group"
                aria-label={t("socialMedia")}
              >
                {socialLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t("socialAria", {
                        name: item.name.toLowerCase(),
                      })}
                      className="flex size-10 items-center justify-center rounded-full bg-[#8ED5D6] text-[#075664] transition-colors hover:bg-[#075664] hover:text-white"
                    >
                      <Icon className="size-[18px]" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Quick Links Column */}
          <div className="lg:border-l lg:border-[#8ED5D6] lg:px-10">
            <h3 className="font-heading mb-4 text-[18px] font-bold text-[#075664]">
              {t("quickLinks")}
            </h3>
            <nav className="flex flex-col gap-1" aria-label={t("quickLinks")}>
              {quickLinks.map((item) => (
                <Link
                  key={`${item.href}-${item.label}`}
                  href={item.href}
                  className={footerLinkClass}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Support Column */}
          <div className="lg:border-l lg:border-[#8ED5D6] lg:px-10">
            <h3 className="font-heading mb-4 text-[18px] font-bold text-[#075664]">
              {t("support")}
            </h3>
            <nav className="flex flex-col gap-1" aria-label={t("support")}>
              {supportLinks.map((item) => (
                <Link
                  key={`${item.href}-${item.label}`}
                  href={item.href}
                  className={footerLinkClass}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Legal Column */}
          <div className="col-span-2 lg:col-span-1 lg:border-l lg:border-[#8ED5D6] lg:pl-10">
            <h3 className="font-heading mb-4 text-[18px] font-bold text-[#075664]">
              {t("legal")}
            </h3>
            <nav className="flex flex-col gap-1" aria-label={t("legal")}>
              {legalLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={footerLinkClass}
                >
                  <span>{item.label}</span>
                  <ChevronRight size={14} strokeWidth={2} aria-hidden="true" />
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom Divider & Copyright */}
        <div className="mt-10 border-t border-[#8ED5D6] pt-5 text-[13px] text-[#075664] sm:mt-12">
          <span>
            © {new Date().getFullYear()} {brandName}. {t("allRightsReserved")}
          </span>
        </div>
      </div>
    </footer>
  );
}
