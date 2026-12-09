"use client";

import Image from "next/image";
import { ArrowRight, CalendarDays, Compass, Users, X } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/src/i18n/navigation";
import { WhatsAppIcon } from "@/src/shared/components/icons";
import { useCartStore } from "@/src/store/use-cart-store";
import { useSiteSettings } from "@/src/shared/components/site-settings-provider";
import {
  getSiteSetting,
  getWhatsAppUrl,
} from "@/src/shared/config/site-settings";

export default function CheckoutSuccessPage() {
  const t = useTranslations("CheckoutSuccessPage");
  const { lastBooking } = useCartStore();
  const settings = useSiteSettings();
  const brandName = getSiteSetting(settings, "site.brand.name");
  const whatsappNumber = getSiteSetting(
    settings,
    "site.contact.whatsappNumber",
  );

  const handleWhatsAppClick = () => {
    if (!whatsappNumber) return;

    const nl = "\n";
    let message = `Hello${brandName ? ` ${brandName}` : ""}! I just made a reservation.${nl}${nl}`;
    if (lastBooking) {
      message += `*Lead Guest:* ${lastBooking.firstName} ${lastBooking.lastName}${nl}`;
      message += `*Email:* ${lastBooking.email}${nl}`;
      message += `*Phone:* ${lastBooking.phone}${nl}`;
      if (lastBooking.hotelName) {
        message += `*Hotel:* ${lastBooking.hotelName}${nl}`;
      }
      if (lastBooking.roomNo) {
        message += `*Room No:* ${lastBooking.roomNo}${nl}`;
      }
      message += `${nl}*Booked Tours:*${nl}`;
      lastBooking.tripsBookings.forEach((trip) => {
        message += `• *${trip.title}* on *${trip.leaveDate}* (${trip.noAdult} Adults${trip.noChild > 0 ? `, ${trip.noChild} Children` : ""})${nl}`;
      });
      message += `${nl}*Total Price:* €${lastBooking.totalPrice.toFixed(2)}${nl}${nl}`;
    }
    message +=
      "Could you please confirm the pickup time and details for my trip?";

    const href = getWhatsAppUrl(whatsappNumber, message);
    if (href) {
      window.open(href, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F7F3] px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-6">
        {/* Confirmation Card Matching Confirmation.png */}
        <div className="relative w-full rounded-[28px] bg-white p-8 text-center shadow-[0_14px_40px_rgba(7,86,100,0.08)] sm:p-10">
          <Link
            href="/"
            aria-label={t("backHome")}
            className="absolute right-5 top-5 grid size-9 place-items-center rounded-full text-[#075664] transition-colors hover:bg-[#F6F7F3]"
          >
            <X size={20} strokeWidth={2} />
          </Link>

          <div className="mx-auto flex flex-col items-center">
            <Image
              src="/check-icon-animated.gif"
              alt={t("title")}
              width={96}
              height={96}
              unoptimized
              className="size-20 sm:size-24 object-contain"
            />

            <h1 className="font-heading mt-3 text-[24px] sm:text-[28px] font-bold text-[#075664]">
              {t("title")}
            </h1>

            <p className="mt-2 max-w-md text-[14px] sm:text-[15px] leading-relaxed text-[#888888]">
              {t("description")}
            </p>
          </div>

          {/* Reserved Excursions Summary (when lastBooking is available) */}
          {lastBooking && (
            <div className="mt-8 border-t border-[#dfe9e6] pt-6 text-left">
              <div className="flex flex-col gap-3">
                {lastBooking.tripsBookings.map((trip) => (
                  <div
                    key={trip.id}
                    className="flex flex-col justify-between gap-2 rounded-[16px] bg-[#F6F7F3] p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <h2 className="font-heading text-[15px] font-bold text-[#075664]">
                        {trip.title}
                      </h2>
                      <div className="mt-1 flex flex-wrap items-center gap-3 text-[12px] text-[#888888]">
                        <span className="inline-flex items-center gap-1">
                          <CalendarDays size={13} className="text-[#087D89]" />
                          <span>{trip.leaveDate}</span>
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Users size={13} className="text-[#087D89]" />
                          <span>
                            {trip.noAdult} Adult{trip.noAdult !== 1 ? "s" : ""}
                            {trip.noChild > 0
                              ? `, ${trip.noChild} Child${trip.noChild !== 1 ? "ren" : ""}`
                              : ""}
                          </span>
                        </span>
                      </div>
                    </div>

                    <strong className="font-heading text-[18px] font-bold text-[#075664]">
                      €{trip.subTotal.toFixed(2)}
                    </strong>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between rounded-[14px] bg-[#8ED5D6]/35 px-4 py-3.5">
                <span className="text-[14px] font-semibold text-[#075664]">
                  Total Due on Pickup
                </span>
                <strong className="font-heading text-[22px] font-bold text-[#075664]">
                  €{lastBooking.totalPrice.toFixed(2)}
                </strong>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {whatsappNumber && (
              <button
                type="button"
                onClick={handleWhatsAppClick}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-[14px] font-bold text-white transition-colors hover:bg-[#20bd5a] sm:w-auto"
              >
                <WhatsAppIcon className="size-4 text-white" />
                <span>Connect on WhatsApp</span>
              </button>
            )}

            <Link
              href="/"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#F2B632] px-7 py-3.5 text-[14px] font-bold text-[#075664] transition-colors hover:bg-[#e5a825] sm:w-auto"
            >
              <Compass size={16} />
              <span>{t("backHome")}</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
