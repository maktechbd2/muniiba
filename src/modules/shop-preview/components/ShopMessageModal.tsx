"use client";

import type { FormEvent } from "react";
import { CheckCircle2, Send, X } from "lucide-react";
import {
  SHOP_PREVIEW_COPY,
  SHOP_PREVIEW_COUNTS,
  SHOP_PREVIEW_IDS,
} from "../constants";

export interface ShopMessageModalProps {
  readonly isOpen: boolean;
  readonly draftMessage: string;
  readonly errorMessage: string | null;
  readonly submittedMessage: string | null;
  readonly onDraftChange: (value: string) => void;
  readonly onSubmit: () => void;
  readonly onClose: () => void;
}

export function ShopMessageModal({
  isOpen,
  draftMessage,
  errorMessage,
  submittedMessage,
  onDraftChange,
  onSubmit,
  onClose,
}: ShopMessageModalProps) {
  if (!isOpen) {
    return null;
  }

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={SHOP_PREVIEW_IDS.MESSAGE_HEADING}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px] animate-in fade-in duration-150"
    >
      <div className="w-full max-w-[480px] rounded-[12px] bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2
              id={SHOP_PREVIEW_IDS.MESSAGE_HEADING}
              className="font-[family-name:var(--font-fraunces)] text-[22px] font-semibold text-[#1e2621]"
            >
              {SHOP_PREVIEW_COPY.MESSAGE_MODAL_TITLE}
            </h2>
            <p className="font-[family-name:var(--font-manrope)] text-[14px] text-[#4c4d4a]">
              {SHOP_PREVIEW_COPY.MESSAGE_MODAL_SUBTITLE}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={SHOP_PREVIEW_COPY.MESSAGE_CLOSE_ARIA}
            className="cursor-pointer rounded-full p-1.5 text-[#4c4d4a] transition-colors hover:bg-[#eff1ef] hover:text-[#1e2621]"
          >
            <X aria-hidden="true" className="size-[18px]" />
          </button>
        </div>

        {submittedMessage ? (
          <div className="mt-5 flex items-start gap-3 rounded-[8px] border border-[#5e7563]/30 bg-[#eff1ef] p-4">
            <CheckCircle2
              aria-hidden="true"
              className="mt-0.5 size-[20px] shrink-0 text-[#5e7563]"
            />
            <p className="font-[family-name:var(--font-manrope)] text-[14px] leading-[1.5] text-[#1e2621]">
              {SHOP_PREVIEW_COPY.MESSAGE_SENT_CONFIRMATION}
            </p>
          </div>
        ) : (
          <form onSubmit={handleFormSubmit} className="mt-5 flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor={SHOP_PREVIEW_IDS.MESSAGE_TEXTAREA}
                className="font-[family-name:var(--font-manrope)] text-[14px] font-medium text-[#1e2621]"
              >
                {SHOP_PREVIEW_COPY.MESSAGE_INPUT_LABEL}
              </label>
              <textarea
                id={SHOP_PREVIEW_IDS.MESSAGE_TEXTAREA}
                rows={SHOP_PREVIEW_COUNTS.MESSAGE_TEXTAREA_ROWS}
                value={draftMessage}
                onChange={(event) => onDraftChange(event.target.value)}
                placeholder={SHOP_PREVIEW_COPY.MESSAGE_INPUT_PLACEHOLDER}
                aria-invalid={errorMessage !== null}
                aria-describedby={
                  errorMessage ? SHOP_PREVIEW_IDS.MESSAGE_ERROR : undefined
                }
                className="w-full rounded-[6px] border border-[#bfc3c0] bg-[#fefdfc] p-3 font-[family-name:var(--font-manrope)] text-[14px] text-[#1e2621] outline-none transition-colors focus:border-[#5e7563]"
              />
              {errorMessage && (
                <p
                  id={SHOP_PREVIEW_IDS.MESSAGE_ERROR}
                  role="alert"
                  className="font-[family-name:var(--font-manrope)] text-[13px] font-medium text-red-700"
                >
                  {errorMessage}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="inline-flex h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[4px] bg-[#2f3d33] px-5 font-[family-name:var(--font-manrope)] text-[15px] font-medium text-white transition-colors hover:bg-[#1e2621]"
            >
              <Send aria-hidden="true" className="size-[16px]" />
              <span>{SHOP_PREVIEW_COPY.MESSAGE_SEND_CTA}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
