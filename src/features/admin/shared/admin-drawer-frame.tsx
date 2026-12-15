"use client";

import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";

type AdminDrawerFrameProps = {
  children: ReactNode;
  closeOnBackdropClick?: boolean;
  eyebrow: string;
  onClose: () => void;
  title: string;
  widthClassName?: string;
  role?: "dialog" | "alertdialog";
  titleId?: string;
};

export function AdminDrawerFrame({
  children,
  closeOnBackdropClick = true,
  eyebrow,
  onClose,
  title,
  widthClassName = "max-w-[600px]",
  role = "dialog",
  titleId,
}: AdminDrawerFrameProps) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[1px]"
      onClick={(event) => {
        if (closeOnBackdropClick && event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <section
        aria-labelledby={titleId}
        aria-modal="true"
        role={role}
        className={`flex h-full w-full ${widthClassName} flex-col border-l border-[#dfe9e6] bg-white shadow-2xl`}
      >
        <div className="flex shrink-0 items-center justify-between border-b border-[#dfe9e6] px-5 py-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#075c61]">
              {eyebrow}
            </p>
            <h2
              id={titleId}
              className="mt-1 font-heading text-xl font-bold text-[#123739]"
            >
              {title}
            </h2>
          </div>
          <button
            aria-label="Close panel"
            className="grid size-9 place-items-center rounded-lg border border-[#dfe9e6] text-[#123739] transition hover:border-[#075c61] hover:bg-[#f0f6f3]"
            onClick={onClose}
            type="button"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">{children}</div>
      </section>
    </div>
  );
}
