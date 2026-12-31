"use client";

import {
  useState,
  type ChangeEvent,
  type DragEvent,
  type FormEvent,
} from "react";
import Image from "next/image";
import { Dialog } from "radix-ui";
import {
  RETURNS_ASSETS,
  RETURNS_COPY,
  RETURNS_EVIDENCE_ACCEPT,
  RETURNS_IDS,
  RETURNS_SIZES,
} from "../returns-constants";
import {
  MANROPE_CLASSES,
  RETURNS_CREATE_CANCEL_CLASSES,
  RETURNS_CREATE_FIELD_CLASSES,
  RETURNS_CREATE_LABEL_CLASSES,
  RETURNS_CREATE_OVERLAY_CLASSES,
  RETURNS_CREATE_SUBMIT_CLASSES,
  RETURNS_CREATE_TEXTAREA_CLASSES,
  RETURNS_DIALOG_CLASSES,
  RETURNS_DIALOG_SCROLL_CLASSES,
} from "../returns-styles";
import { useReturnFocus } from "../hooks/useReturnFocus";

interface NewDisputeDialogProps {
  readonly isOpen: boolean;
  readonly orderOptions: readonly string[];
  readonly draft: {
    readonly orderId: string;
    readonly issueType: string;
    readonly paymentAccount: string;
    readonly description: string;
    readonly evidenceNames: readonly string[];
  };
  readonly error: string | null;
  readonly onOrderChange: (event: ChangeEvent<HTMLSelectElement>) => void;
  readonly onDraftChange: (
    field: "issueType" | "paymentAccount" | "description"
  ) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  readonly onEvidenceChange: (event: ChangeEvent<HTMLInputElement>) => void;
  readonly onEvidenceDrop: (files: readonly File[]) => void;
  readonly onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  readonly onOpenChange: (isOpen: boolean) => void;
}

export function NewDisputeDialog({
  isOpen,
  orderOptions,
  draft,
  error,
  onOrderChange,
  onDraftChange,
  onEvidenceChange,
  onEvidenceDrop,
  onSubmit,
  onOpenChange,
}: NewDisputeDialogProps) {
  const returnFocus = useReturnFocus(RETURNS_IDS.HEADING);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setIsDragging(false);
    onEvidenceDrop([...event.dataTransfer.files]);
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={onOpenChange}>
      <Dialog.Overlay className={RETURNS_CREATE_OVERLAY_CLASSES} />
      {isOpen ? (
        <Dialog.Content
          {...returnFocus}
          className={RETURNS_DIALOG_CLASSES}
          onOpenAutoFocus={(event) => {
            returnFocus.onOpenAutoFocus();
            event.preventDefault();
            if (event.currentTarget instanceof HTMLElement) {
              event.currentTarget.focus();
            }
          }}
        >
          <div className={`${RETURNS_DIALOG_SCROLL_CLASSES} gap-8`}>
            <header className="flex max-w-[379px] flex-col gap-3">
              <div className="flex items-center gap-[13px]">
                <Image
                  src={RETURNS_ASSETS.ERROR}
                  alt=""
                  width={RETURNS_SIZES.ERROR_PX}
                  height={RETURNS_SIZES.ERROR_PX}
                  unoptimized
                />
                <Dialog.Title
                  className={`${MANROPE_CLASSES} text-[20px] leading-[normal] font-medium text-[#0d1115]`}
                >
                  {RETURNS_COPY.NEW_TITLE}
                </Dialog.Title>
              </div>
              <Dialog.Description
                className={`${MANROPE_CLASSES} text-[16px] leading-[normal] text-[#2d3036]`}
              >
                {RETURNS_COPY.NEW_DESCRIPTION}
              </Dialog.Description>
            </header>
            <form
              noValidate
              onSubmit={onSubmit}
              className="flex w-full flex-col items-end gap-5"
            >
              <div className="flex w-full flex-col gap-5">
                <label className="flex w-full flex-col gap-2" htmlFor={RETURNS_IDS.ORDER}>
                  <span className={RETURNS_CREATE_LABEL_CLASSES}>
                    {RETURNS_COPY.SELECT_ORDER}
                  </span>
                  <span className="relative block w-full">
                    <select
                      id={RETURNS_IDS.ORDER}
                      value={draft.orderId}
                      onChange={onOrderChange}
                      className={`${RETURNS_CREATE_FIELD_CLASSES} cursor-pointer appearance-none pr-10 ${draft.orderId ? "" : "text-[#9ca1aa]"}`}
                    >
                      <option value="">{RETURNS_COPY.ORDER_PLACEHOLDER}</option>
                      {orderOptions.map((orderId) => (
                        <option key={orderId} value={orderId}>
                          {orderId}
                        </option>
                      ))}
                    </select>
                    <span className="pointer-events-none absolute top-1/2 right-[13px] flex h-3 w-6 -translate-y-1/2 items-center justify-center">
                      <Image
                        src={RETURNS_ASSETS.ORDER_ARROW}
                        alt=""
                        width={RETURNS_SIZES.ORDER_ARROW_WIDTH_PX}
                        height={RETURNS_SIZES.ORDER_ARROW_HEIGHT_PX}
                        unoptimized
                        className="rotate-90"
                      />
                    </span>
                  </span>
                </label>
                <label
                  className="flex w-full flex-col gap-2"
                  htmlFor={RETURNS_IDS.ISSUE_TYPE}
                >
                  <span className={RETURNS_CREATE_LABEL_CLASSES}>
                    {RETURNS_COPY.ISSUE_TYPE}
                  </span>
                  <input
                    id={RETURNS_IDS.ISSUE_TYPE}
                    value={draft.issueType}
                    onChange={onDraftChange("issueType")}
                    placeholder={RETURNS_COPY.ISSUE_PLACEHOLDER}
                    className={RETURNS_CREATE_FIELD_CLASSES}
                  />
                </label>
                <label
                  className="flex w-full flex-col gap-2"
                  htmlFor={RETURNS_IDS.PAYMENT}
                >
                  <span className={RETURNS_CREATE_LABEL_CLASSES}>
                    {RETURNS_COPY.PAYMENT_ACCOUNT}
                  </span>
                  <input
                    id={RETURNS_IDS.PAYMENT}
                    value={draft.paymentAccount}
                    onChange={onDraftChange("paymentAccount")}
                    placeholder={RETURNS_COPY.PAYMENT_ACCOUNT}
                    className={RETURNS_CREATE_FIELD_CLASSES}
                  />
                </label>
                <label
                  className="flex w-full flex-col gap-2"
                  htmlFor={RETURNS_IDS.DESCRIPTION}
                >
                  <span className={RETURNS_CREATE_LABEL_CLASSES}>
                    {RETURNS_COPY.DESCRIPTION}
                  </span>
                  <textarea
                    id={RETURNS_IDS.DESCRIPTION}
                    value={draft.description}
                    onChange={onDraftChange("description")}
                    placeholder={RETURNS_COPY.DESCRIPTION_PLACEHOLDER}
                    className={RETURNS_CREATE_TEXTAREA_CLASSES}
                  />
                </label>
                <div className="flex w-full flex-col gap-2">
                  <span className={RETURNS_CREATE_LABEL_CLASSES}>
                    {RETURNS_COPY.EVIDENCE_UPLOAD}
                  </span>
                  <label
                    htmlFor={RETURNS_IDS.EVIDENCE}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`flex h-[120px] w-full cursor-pointer flex-col items-center justify-center rounded-[8px] border border-[#2d3036] p-4 ${isDragging ? "bg-[#f7f7f4]" : "bg-white"}`}
                  >
                    <span className="flex w-[236px] flex-col items-center gap-1">
                      <Image
                        src={RETURNS_ASSETS.UPLOAD}
                        alt=""
                        width={RETURNS_SIZES.UPLOAD_PX}
                        height={RETURNS_SIZES.UPLOAD_PX}
                        unoptimized
                      />
                      <span className="flex w-full flex-col items-center gap-2">
                        <span
                          className={`${MANROPE_CLASSES} w-full text-center text-[16px] leading-[normal] font-medium text-[#2d3036]`}
                        >
                          {RETURNS_COPY.UPLOAD_PROMPT}
                        </span>
                        <span
                          className={`${MANROPE_CLASSES} w-full text-center text-[14px] leading-[normal] font-medium text-[#697076]`}
                        >
                          {RETURNS_COPY.UPLOAD_HINT}
                        </span>
                      </span>
                    </span>
                    <input
                      id={RETURNS_IDS.EVIDENCE}
                      type="file"
                      accept={RETURNS_EVIDENCE_ACCEPT}
                      multiple
                      className="sr-only"
                      onChange={onEvidenceChange}
                    />
                  </label>
                  {draft.evidenceNames.length > 0 ? (
                    <ul className={`${MANROPE_CLASSES} flex flex-col gap-1 text-[14px] text-[#2d3036]`}>
                      {draft.evidenceNames.map((name) => (
                        <li key={name} className="truncate">
                          {name}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>
              {error ? (
                <p role="alert" className={`${MANROPE_CLASSES} w-full text-[14px] text-[#a54337]`}>
                  {error}
                </p>
              ) : null}
              <div className="flex items-center gap-3">
                <Dialog.Close type="button" className={RETURNS_CREATE_CANCEL_CLASSES}>
                  {RETURNS_COPY.CANCEL}
                </Dialog.Close>
                <button type="submit" className={RETURNS_CREATE_SUBMIT_CLASSES}>
                  {RETURNS_COPY.SUBMIT}
                </button>
              </div>
            </form>
          </div>
        </Dialog.Content>
      ) : null}
    </Dialog.Root>
  );
}
