"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { Check } from "lucide-react";

import { useApplyPromoMutation } from "../api/apply-promo";
import {
  useCreateBookingMutation,
  type TripBookingInput,
} from "../api/create-booking";
import { formatPrice } from "@/src/features/tours/utils/format-price";
import { useCartStore } from "@/src/store/use-cart-store";

interface CheckoutFormProps {
  onDiscountChange: (amount: number) => void;
}

export function CheckoutForm({ onDiscountChange }: CheckoutFormProps) {
  const router = useRouter();
  const { items, clearCart, setLastBooking } = useCartStore();
  const t = useTranslations("CheckoutPage.form");

  // Billing Details State
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [nationality, setNationality] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [hotelName, setHotelName] = useState("");
  const [roomNo, setRoomNo] = useState("");

  // Coupon State
  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState("");
  const [couponSuccess, setCouponSuccess] = useState("");
  const [bookingError, setBookingError] = useState("");

  const applyPromoMutation = useApplyPromoMutation();
  const createBookingMutation = useCreateBookingMutation();
  const currencyName = items[0]?.trip.currencyName || "EUR";

  const handleApplyCoupon = (e: React.MouseEvent) => {
    e.preventDefault();
    setCouponError("");
    setCouponSuccess("");
    if (!coupon.trim()) return;

    applyPromoMutation.mutate(coupon, {
      onSuccess: (data) => {
        setAppliedCoupon(coupon);
        setCouponSuccess(
          t("coupon.success", {
            amount: formatPrice(data.discountEuro, currencyName),
          }),
        );
        onDiscountChange(data.discountEuro);
      },
      onError: () => {
        setCouponError(t("coupon.invalid"));
        setAppliedCoupon(null);
        onDiscountChange(0);
      },
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingError("");

    const cartItems = useCartStore.getState().items;
    if (cartItems.length === 0) return;

    const tripsBookings: TripBookingInput[] = cartItems.map((item) => ({
      tripId: item.trip.id,
      noAdult: item.adultCount,
      noChild: item.childCount,
      leaveDate: item.date,
    }));

    createBookingMutation.mutate(
      {
        firstName,
        lastName,
        email,
        phone,
        nationality: nationality || t("nationalityFallback"),
        code: appliedCoupon,
        hotelName,
        roomNo,
        tripsBookings,
      },
      {
        onSuccess: (data) => {
          setLastBooking(data);
          clearCart();
          router.push("/checkout/success");
        },
        onError: (error) => {
          const message =
            error instanceof Error ? error.message : t("submit.error");
          setBookingError(message);
          toast.error(message);
        },
      },
    );
  };

  const inputClass =
    "h-[44px] w-full rounded-[12px] border border-[#dfe9e6] bg-[#F6F7F3] px-4 text-[14px] text-[#075664] outline-none transition-colors placeholder:text-[#888888] focus:border-[#087D89] focus:bg-white";

  return (
    <div className="rounded-[24px] bg-white p-6 shadow-[0_8px_28px_rgba(7,86,100,0.06)] sm:p-8">
      <form onSubmit={handleSubmit} className="flex flex-col gap-8">
        {/* Billing Details */}
        <div>
          <h2 className="font-heading mb-5 text-[22px] sm:text-[24px] font-bold text-[#075664]">
            {t("billing.title")}
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* First Name */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[13px] font-medium text-[#075664]">
                {t("billing.fields.firstName.label")} *
              </label>
              <input
                type="text"
                required
                placeholder={t("billing.fields.firstName.placeholder")}
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className={inputClass}
              />
            </div>

            {/* Last Name */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[13px] font-medium text-[#075664]">
                {t("billing.fields.lastName.label")} *
              </label>
              <input
                type="text"
                required
                placeholder={t("billing.fields.lastName.placeholder")}
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className={inputClass}
              />
            </div>

            {/* Nationality */}
            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <label className="text-[13px] font-medium text-[#075664]">
                {t("billing.fields.nationality.label")} *
              </label>
              <input
                type="text"
                required
                placeholder={t("billing.fields.nationality.placeholder")}
                value={nationality}
                onChange={(e) => setNationality(e.target.value)}
                className={inputClass}
              />
            </div>

            {/* Email Address */}
            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <label className="text-[13px] font-medium text-[#075664]">
                {t("billing.fields.email.label")} *
              </label>
              <input
                type="email"
                required
                placeholder={t("billing.fields.email.placeholder")}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
              />
            </div>

            {/* Phone Number */}
            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <label className="text-[13px] font-medium text-[#075664]">
                {t("billing.fields.phone.label")} *
              </label>
              <input
                type="tel"
                required
                placeholder={t("billing.fields.phone.placeholder")}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={inputClass}
              />
            </div>

            {/* Hotel Name */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[13px] font-medium text-[#075664]">
                {t("billing.fields.hotelName.label")}
              </label>
              <input
                type="text"
                placeholder={t("billing.fields.hotelName.placeholder")}
                value={hotelName}
                onChange={(e) => setHotelName(e.target.value)}
                className={inputClass}
              />
            </div>

            {/* Room Number */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[13px] font-medium text-[#075664]">
                {t("billing.fields.roomNo.label")}
              </label>
              <input
                type="text"
                placeholder={t("billing.fields.roomNo.placeholder")}
                value={roomNo}
                onChange={(e) => setRoomNo(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>
        </div>

        {/* Coupon */}
        <div>
          <h2 className="font-heading mb-3 text-[20px] sm:text-[22px] font-bold text-[#075664]">
            {t("coupon.title")}
          </h2>

          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              placeholder={t("coupon.placeholder")}
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
              className="h-[44px] w-full flex-1 rounded-full border border-[#dfe9e6] bg-[#F6F7F3] px-5 text-[14px] text-[#075664] outline-none transition-colors placeholder:text-[#888888] focus:border-[#087D89] focus:bg-white"
            />
            <button
              type="button"
              onClick={handleApplyCoupon}
              disabled={applyPromoMutation.isPending || !coupon.trim()}
              className="h-[44px] w-full shrink-0 cursor-pointer rounded-full bg-[#075664] px-7 text-[14px] font-bold text-white transition-colors hover:bg-[#087D89] disabled:opacity-45 sm:w-auto"
            >
              {applyPromoMutation.isPending ? t("coupon.applying") : t("coupon.apply")}
            </button>
          </div>

          {couponError && (
            <p className="mt-2 text-xs font-semibold text-rose-500">
              {couponError}
            </p>
          )}
          {couponSuccess && (
            <div className="mt-2 flex items-center gap-1.5 text-xs font-bold text-emerald-600">
              <Check size={14} />
              <span>{couponSuccess}</span>
            </div>
          )}
        </div>

        {/* Payment Method */}
        <div>
          <h2 className="font-heading mb-4 text-[20px] sm:text-[22px] font-bold text-[#075664]">
            {t("payment.title")}
          </h2>

          <div className="flex flex-col gap-3">
            <label className="flex cursor-pointer items-center gap-3 rounded-[14px] border border-[#075664] bg-white px-4 py-3.5">
              <span className="flex size-5 items-center justify-center rounded-full border-2 border-[#075664]">
                <span className="size-2.5 rounded-full bg-[#075664]" />
              </span>
              <span className="text-[14px] font-semibold text-[#075664]">
                {t("payment.bookNowPayLater")}
              </span>
            </label>

            <label className="flex cursor-not-allowed items-center justify-between gap-3 rounded-[14px] border border-[#dfe9e6] bg-[#F6F7F3]/70 px-4 py-3.5 opacity-55">
              <div className="flex items-center gap-3">
                <span className="size-5 rounded-full border-2 border-[#888888]/60" />
                <span className="text-[14px] font-medium text-[#075664]">
                  PayPal
                </span>
              </div>
              <span className="text-[11px] font-semibold uppercase text-[#888888]">
                Coming Soon
              </span>
            </label>

            <label className="flex cursor-not-allowed items-center justify-between gap-3 rounded-[14px] border border-[#dfe9e6] bg-[#F6F7F3]/70 px-4 py-3.5 opacity-55">
              <div className="flex items-center gap-3">
                <span className="size-5 rounded-full border-2 border-[#888888]/60" />
                <span className="text-[14px] font-medium text-[#075664]">
                  Visa
                </span>
              </div>
              <span className="text-[11px] font-semibold uppercase text-[#888888]">
                Coming Soon
              </span>
            </label>
          </div>
        </div>

        {/* Submit Booking Button */}
        <div>
          {bookingError && (
            <div className="mb-4 rounded-[12px] border border-rose-200 bg-rose-50 p-3 text-xs font-semibold text-rose-600">
              {bookingError}
            </div>
          )}

          <button
            type="submit"
            disabled={createBookingMutation.isPending}
            className="flex w-full cursor-pointer items-center justify-center rounded-full bg-[#F2B632] py-3.5 text-[15px] font-bold text-[#075664] transition-colors hover:bg-[#e5a825] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {createBookingMutation.isPending
              ? t("submit.confirming")
              : t("submit.confirm")}
          </button>

          <p className="mt-3 text-center text-[12px] text-[#888888]">
            By confirming, you agree to our Terms &amp; Conditions and Privacy Policy.
          </p>
        </div>
      </form>
    </div>
  );
}
