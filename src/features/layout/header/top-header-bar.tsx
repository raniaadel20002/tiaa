"use client";

import { useTranslations } from "next-intl";
import { LanguageSwitcher } from "./language-switcher";
import { useSiteSettings } from "@/src/shared/components/site-settings-provider";
import {
  getHttpUrl,
  getSiteSetting,
} from "@/src/shared/config/site-settings";

export function TopHeaderBar() {
  const t = useTranslations("Header");
  const settings = useSiteSettings();
  const address = getSiteSetting(settings, "site.contact.address.full");
  const mapsUrl = getHttpUrl(
    getSiteSetting(settings, "site.contact.mapsUrl"),
  );

  return (
    <div className="bg-[#063e42] text-[#e2eeeb] text-[11px] sm:text-xs">
      <div className="mx-auto flex h-[32px] sm:h-[37px] w-full max-w-[1392px] items-center justify-between gap-4 px-[18px] sm:px-[30px] lg:px-12">
        <div className="min-w-0">
          {mapsUrl && address ? (
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block truncate transition-colors hover:text-white"
            >
              {address}
            </a>
          ) : null}
          <span className="hidden sm:inline ml-[23px] text-[#c9e3df]">
            · {t("topTagline")}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <LanguageSwitcher />
          <span className="hidden sm:inline">EUR €</span>
        </div>
      </div>
    </div>
  );
}
