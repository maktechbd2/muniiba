"use client";

import type { FormEvent } from "react";
import Link from "next/link";
import { Send, X } from "lucide-react";
import { FRAUNCES_VARIATION_STYLE } from "@/modules/landing/constants";
import { useStorefrontAccountLinks } from "@/modules/landing/hooks/useStorefrontAccountLinks";
import {
  ABAYA_DETAILS_COPY,
  ABAYA_DETAILS_COUNTS,
  ABAYA_DETAILS_IDS,
} from "../constants";

export interface SellerMessageModalProps {
  readonly isOpen: boolean;
  readonly draftMessage: string;
  readonly errorMessage: string | null;
  readonly submittedMessage: string | null;
  readonly onDraftChange: (value: string) => void;
  readonly onSubmit: () => void;
  readonly onClose: () => void;
}

export function SellerMessageModal({
  isOpen,
  draftMessage,
  errorMessage,
  submittedMessage,
  onDraftChange,
  onSubmit,
  onClose,
}: SellerMessageModalProps) {
  const { isAuthenticated, messagesHref, loginForMessagesHref } =
    useStorefrontAccountLinks();

  if (!isOpen) {
    return null;
  }

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  const inboxHref = isAuthenticated ? messagesHref : loginForMessagesHref;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={ABAYA_DETAILS_COPY.MESSAGE_MODAL_TITLE}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px] animate-in fade-in duration-150"
    >
      <div className="flex w-full max-w-[480px] flex-col gap-5 rounded-[12px] bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2
              className="font-[family-name:var(--font-fraunces)] text-[24px] font-semibold leading-[1.2] text-[#1e2621]"
              style={FRAUNCES_VARIATION_STYLE}
            >
              {ABAYA_DETAILS_COPY.MESSAGE_MODAL_TITLE}
            </h2>
            <p className="font-[family-name:var(--font-manrope)] text-[14px] text-[#4b514d]">
              {ABAYA_DETAILS_COPY.MESSAGE_MODAL_SUBTITLE}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={ABAYA_DETAILS_COPY.MESSAGE_CLOSE_ARIA}
            className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-[8px] text-[#1e2621] transition-colors hover:bg-[#eff1ef]"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>

        {submittedMessage ? (
          <div className="flex flex-col gap-4 rounded-[8px] border border-[#5e7563]/30 bg-[#eff1ef] p-4">
            <p className="font-[family-name:var(--font-manrope)] text-[14px] font-medium text-[#27312a]">
              {ABAYA_DETAILS_COPY.MESSAGE_SENT_CONFIRMATION}
            </p>
            <div className="flex flex-wrap items-center justify-end gap-2">
              <Link
                href={inboxHref}
                className="cursor-pointer rounded-[8px] border border-[#5e7563] bg-white px-4 py-2 font-[family-name:var(--font-manrope)] text-[14px] font-medium text-[#27312a] transition-colors hover:bg-[#e1e7e2]"
              >
                {ABAYA_DETAILS_COPY.MESSAGE_INBOX_CTA}
              </Link>
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-[8px] bg-[#2f3d33] px-4 py-2 font-[family-name:var(--font-manrope)] text-[14px] font-medium text-white transition-colors hover:bg-[#3e5043]"
              >
                {ABAYA_DETAILS_COPY.MESSAGE_CLOSE_ARIA}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor={ABAYA_DETAILS_IDS.MESSAGE_TEXTAREA}
                className="font-[family-name:var(--font-manrope)] text-[14px] font-medium text-[#1e2621]"
              >
                {ABAYA_DETAILS_COPY.MESSAGE_INPUT_LABEL}
              </label>
              <textarea
                id={ABAYA_DETAILS_IDS.MESSAGE_TEXTAREA}
                rows={ABAYA_DETAILS_COUNTS.MESSAGE_TEXTAREA_ROWS}
                maxLength={ABAYA_DETAILS_COUNTS.MAX_MESSAGE_LENGTH}
                value={draftMessage}
                onChange={(event) => onDraftChange(event.target.value)}
                placeholder={ABAYA_DETAILS_COPY.MESSAGE_INPUT_PLACEHOLDER}
                aria-invalid={errorMessage !== null}
                aria-describedby={
                  errorMessage ? ABAYA_DETAILS_IDS.MESSAGE_ERROR : undefined
                }
                className="w-full rounded-[8px] border border-[#bfc3c0] bg-[#fefdfc] p-3 font-[family-name:var(--font-manrope)] text-[14px] text-[#1e2621] outline-none transition-colors focus:border-[#5e7563]"
              />
              {errorMessage && (
                <p
                  id={ABAYA_DETAILS_IDS.MESSAGE_ERROR}
                  role="alert"
                  className="font-[family-name:var(--font-manrope)] text-[13px] font-medium text-[#b91c1c]"
                >
                  {errorMessage}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="flex h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-[#344036] px-5 font-[family-name:var(--font-manrope)] text-[15px] font-medium text-white transition-colors hover:bg-[#27312a]"
            >
              <Send aria-hidden="true" className="size-4" />
              <span>{ABAYA_DETAILS_COPY.MESSAGE_SEND_CTA}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
