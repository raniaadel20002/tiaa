"use client";

import { X, Loader2, Star } from "lucide-react";
import { useState, FormEvent } from "react";
import { useSubmitReviewMutation } from "../hooks";
import type { SubmitReviewFormValues } from "../types";

type SubmitReviewDialogProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function SubmitReviewDialog({
  isOpen,
  onClose,
}: SubmitReviewDialogProps) {
  const [formData, setFormData] = useState<SubmitReviewFormValues>({
    firstName: "",
    lastName: "",
    email: "",
    comment: "",
    rate: 5,
  });

  const submitMutation = useSubmitReviewMutation();

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    submitMutation.mutate(formData, {
      onSuccess: () => {
        // Reset form
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          comment: "",
          rate: 5,
        });
        onClose();
      },
    });
  }

  function handleClose() {
    if (!submitMutation.isPending) {
      onClose();
    }
  }

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          handleClose();
        }
      }}
    >
      <div className="w-full max-w-lg rounded-[22px] bg-white shadow-2xl">
        {/* Header */}
        <div className="relative border-b border-[#dfe9e6] p-6">
          <button
            onClick={handleClose}
            disabled={submitMutation.isPending}
            className="absolute right-4 top-4 rounded-full p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 disabled:opacity-50"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
          <h2 className="pr-8 font-heading text-2xl font-bold leading-tight tracking-tight text-[#123739]">
            Share your story
          </h2>
          <p className="mt-2 text-sm text-[#607476]">
            Tell us about your experience with Red Sea Trails
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6">
          <div className="space-y-4">
            {/* Rating */}
            <div>
              <label className="mb-2 block text-sm font-bold text-[#123739]">
                Your Rating *
              </label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((rating) => (
                  <button
                    key={rating}
                    type="button"
                    onClick={() => setFormData({ ...formData, rate: rating })}
                    className="transition-transform hover:scale-110"
                  >
                    <Star
                      className={`h-8 w-8 ${
                        rating <= formData.rate
                          ? "fill-yellow-400 text-yellow-400"
                          : "fill-gray-200 text-gray-200"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Name Fields */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="firstName"
                  className="mb-2 block text-sm font-bold text-[#123739]"
                >
                  First Name *
                </label>
                <input
                  id="firstName"
                  type="text"
                  required
                  value={formData.firstName}
                  onChange={(e) =>
                    setFormData({ ...formData, firstName: e.target.value })
                  }
                  className="w-full rounded-lg border border-[#bdceca] bg-white px-4 py-2.5 text-[#123739] transition-colors focus:border-[#075c61] focus:outline-none focus:ring-1 focus:ring-[#075c61]"
                  placeholder="Enter your first name"
                />
              </div>
              <div>
                <label
                  htmlFor="lastName"
                  className="mb-2 block text-sm font-bold text-[#123739]"
                >
                  Last Name *
                </label>
                <input
                  id="lastName"
                  type="text"
                  required
                  value={formData.lastName}
                  onChange={(e) =>
                    setFormData({ ...formData, lastName: e.target.value })
                  }
                  className="w-full rounded-lg border border-[#bdceca] bg-white px-4 py-2.5 text-[#123739] transition-colors focus:border-[#075c61] focus:outline-none focus:ring-1 focus:ring-[#075c61]"
                  placeholder="Enter your last name"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-bold text-[#123739]"
              >
                Email Address *
              </label>
              <input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full rounded-lg border border-[#bdceca] bg-white px-4 py-2.5 text-[#123739] transition-colors focus:border-[#075c61] focus:outline-none focus:ring-1 focus:ring-[#075c61]"
                placeholder="your.email@example.com"
              />
            </div>

            {/* Comment */}
            <div>
              <label
                htmlFor="comment"
                className="mb-2 block text-sm font-bold text-[#123739]"
              >
                Your Review *
              </label>
              <textarea
                id="comment"
                required
                value={formData.comment}
                onChange={(e) =>
                  setFormData({ ...formData, comment: e.target.value })
                }
                rows={4}
                className="w-full rounded-lg border border-[#bdceca] bg-white px-4 py-2.5 text-[#123739] transition-colors focus:border-[#075c61] focus:outline-none focus:ring-1 focus:ring-[#075c61]"
                placeholder="Share your experience with us..."
              />
            </div>

            {/* Error Message */}
            {submitMutation.isError && (
              <div className="rounded-lg bg-red-50 p-3 text-sm text-red-800">
                Failed to submit review. Please try again.
              </div>
            )}

            {/* Success Message */}
            {submitMutation.isSuccess && (
              <div className="rounded-lg bg-green-50 p-3 text-sm text-green-800">
                Thank you! Your review has been submitted successfully.
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="mt-6 flex gap-3">
            <button
              type="button"
              onClick={handleClose}
              disabled={submitMutation.isPending}
              className="flex-1 rounded-full border border-[#afc0b9] bg-transparent px-6 py-3 font-bold text-[#075c61] transition-colors hover:bg-[#f0f6f3] disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitMutation.isPending}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#075c61] px-6 py-3 font-bold text-white transition-colors hover:bg-[#063e42] disabled:opacity-50"
            >
              {submitMutation.isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                "Submit Review"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
