"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { useTranslations } from "next-intl";

import { useCreateReviewMutation } from "@/src/features/tours/api/create-review";

interface AddReviewFormProps {
  tripId: number;
}

export function AddReviewForm({ tripId }: AddReviewFormProps) {
  const t = useTranslations("TripsPage.single.reviewForm");
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    comment: "",
  });

  const mutation = useCreateReviewMutation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    if (rating === 0) {
      setMessage({ type: "error", text: t("selectRatingError") });
      return;
    }

    mutation.mutate(
      {
        ...formData,
        phone: "+201000000000",
        tripId,
        rate: rating,
      },
      {
        onSuccess: () => {
          setFormData({
            firstName: "",
            lastName: "",
            email: "",
            comment: "",
          });
          setRating(0);
          setMessage({ type: "success", text: t("success") });
        },
        onError: (error) => {
          setMessage({
            type: "error",
            text: error.message
              ? `${t("submitError")}: ${error.message}`
              : t("submitError"),
          });
        },
      },
    );
  };

  return (
    <div className="rounded-[24px] border border-[#087D89]/40 bg-white p-6 sm:p-8">
      <h3 className="font-heading text-[22px] sm:text-[24px] font-bold text-[#075664]">
        {t("title")}
      </h3>
      <p className="mb-6 mt-1 text-[13px] text-[#888888]">
        {t("description")} *
      </p>

      {message && (
        <div
          className={`mb-6 rounded-[14px] p-4 text-sm font-medium ${
            message.type === "error"
              ? "border border-rose-200 bg-rose-50 text-rose-600"
              : "border border-emerald-200 bg-emerald-50 text-emerald-700"
          }`}
        >
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        {/* Rating Select */}
        <div>
          <label className="mb-2 block text-[13px] font-medium text-[#075664]">
            {t("ratingLabel")} *
          </label>
          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                aria-label={t("ratingOption", { rating: star })}
                aria-pressed={rating === star}
                className="cursor-pointer transition-transform hover:scale-110 focus:outline-none"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
              >
                <Star
                  size={24}
                  className={`${
                    star <= (hoverRating || rating)
                      ? "fill-[#F2B632] text-[#F2B632]"
                      : "fill-transparent text-[#F2B632]"
                  } transition-colors`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label className="text-[13px] font-medium text-[#075664]">
              {t("firstName")} *
            </label>
            <input
              type="text"
              required
              value={formData.firstName}
              onChange={(e) =>
                setFormData({ ...formData, firstName: e.target.value })
              }
              className="h-[44px] w-full rounded-[12px] border border-[#dfe9e6] bg-[#F6F7F3] px-4 text-[14px] text-[#075664] outline-none transition-colors placeholder:text-[#888888] focus:border-[#087D89] focus:bg-white"
              placeholder={t("firstNamePlaceholder")}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[13px] font-medium text-[#075664]">
              {t("lastName")} *
            </label>
            <input
              type="text"
              required
              value={formData.lastName}
              onChange={(e) =>
                setFormData({ ...formData, lastName: e.target.value })
              }
              className="h-[44px] w-full rounded-[12px] border border-[#dfe9e6] bg-[#F6F7F3] px-4 text-[14px] text-[#075664] outline-none transition-colors placeholder:text-[#888888] focus:border-[#087D89] focus:bg-white"
              placeholder={t("lastNamePlaceholder")}
            />
          </div>

          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <label className="text-[13px] font-medium text-[#075664]">
              {t("email")}
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="h-[44px] w-full rounded-[12px] border border-[#dfe9e6] bg-[#F6F7F3] px-4 text-[14px] text-[#075664] outline-none transition-colors placeholder:text-[#888888] focus:border-[#087D89] focus:bg-white"
              placeholder={t("emailPlaceholder")}
            />
          </div>
        </div>

        {/* Comment */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[13px] font-medium text-[#075664]">
            {t("review")} *
          </label>
          <textarea
            required
            placeholder={t("reviewPlaceholder")}
            value={formData.comment}
            onChange={(e) =>
              setFormData({ ...formData, comment: e.target.value })
            }
            rows={4}
            className="w-full resize-none rounded-[12px] border border-[#dfe9e6] bg-[#F6F7F3] px-4 py-3 text-[14px] text-[#075664] outline-none transition-colors placeholder:text-[#888888] focus:border-[#087D89] focus:bg-white"
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={mutation.isPending}
            className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[#075664] px-8 py-3 text-[14px] font-bold text-white transition-colors hover:bg-[#087D89] disabled:opacity-50"
          >
            {mutation.isPending ? t("submitting") : t("submit")}
          </button>
        </div>
      </form>
    </div>
  );
}
