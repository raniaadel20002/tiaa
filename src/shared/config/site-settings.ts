import {
  FacebookIcon,
  InstagramIcon,
  TripAdvisorIcon,
  WhatsAppIcon,
} from "@/src/shared/components/icons";
import type { ComponentType, SVGProps } from "react";
import type { SiteSetting } from "@/src/shared/config/site-settings-types";

export type SiteSettings = Readonly<Record<string, string>>;

export type SiteSocialLink = {
  name: "Facebook" | "Instagram" | "TripAdvisor" | "WhatsApp";
  href: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  hoverBg: string;
};

export function getSiteSetting(
  settings: SiteSettings | null,
  key: string,
): string | null {
  const value = settings?.[key]?.trim();

  return value && value !== "#" ? value : null;
}

export function getHttpUrl(value: string | null): string | null {
  if (!value) {
    return null;
  }

  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:"
      ? url.toString()
      : null;
  } catch {
    return null;
  }
}

export function getWhatsAppUrl(
  phoneNumber: string | null,
  message?: string,
): string | null {
  const digits = phoneNumber?.replace(/\D/g, "") ?? "";

  if (!/^\d{7,15}$/.test(digits)) {
    return null;
  }

  const url = new URL(`https://wa.me/${digits}`);

  if (message) {
    url.searchParams.set("text", message);
  }

  return url.toString();
}

export function getTelHref(phoneNumber: string | null): string | null {
  if (!phoneNumber) {
    return null;
  }

  const normalizedNumber = phoneNumber.replace(/[^\d+]/g, "");
  const digits = normalizedNumber.replace(/\D/g, "");

  return /^\+?\d+$/.test(normalizedNumber) && digits.length >= 7
    ? `tel:${normalizedNumber}`
    : null;
}

export function getMailtoHref(email: string | null): string | null {
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return null;
  }

  return `mailto:${email}`;
}

export function getSiteSocialLinks(
  settings: SiteSettings | null,
): SiteSocialLink[] {
  const links: SiteSocialLink[] = [
    {
      name: "Facebook",
      href: getHttpUrl(getSiteSetting(settings, "site.social.facebookUrl")) ?? "",
      icon: FacebookIcon,
      hoverBg: "hover:bg-[#1877F2]",
    },
    {
      name: "Instagram",
      href: getHttpUrl(getSiteSetting(settings, "site.social.instagramUrl")) ?? "",
      icon: InstagramIcon,
      hoverBg: "hover:bg-[#E4405F]",
    },
    {
      name: "TripAdvisor",
      href:
        getHttpUrl(getSiteSetting(settings, "site.social.tripAdvisorUrl")) ?? "",
      icon: TripAdvisorIcon,
      hoverBg: "hover:bg-[#00AA6C]",
    },
    {
      name: "WhatsApp",
      href:
        getWhatsAppUrl(
          getSiteSetting(settings, "site.contact.whatsappNumber"),
        ) ?? "",
      icon: WhatsAppIcon,
      hoverBg: "hover:bg-[#25D366]",
    },
  ];

  return links.filter((link) => Boolean(link.href));
}

export type { SiteSetting };
