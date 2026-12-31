"use client";

import type { ChangeEvent, FormEvent } from "react";
import Image from "next/image";
import { cn } from "@/shared/utils/cn";
import {
  RETURNS_ASSETS,
  RETURNS_COPY,
  RETURNS_IDS,
  RETURNS_RULES,
  RETURNS_SIZES,
} from "../returns-constants";
import type { DisputeMessage } from "../returns-details-data";
import {
  RETURNS_DETAILS_CARD_CLASSES,
  RETURNS_DETAILS_TITLE_CLASSES,
  RETURNS_SEND_BUTTON_CLASSES,
  RETURNS_THREAD_INPUT_CLASSES,
} from "../returns-styles";
import { INTER_CLASSES } from "../styles";

interface DisputeThreadProps {
  readonly messages: readonly DisputeMessage[];
  readonly draft: string;
  readonly attachmentName: string | null;
  readonly canSend: boolean;
  readonly onDraftChange: (event: ChangeEvent<HTMLInputElement>) => void;
  readonly onAttach: (event: ChangeEvent<HTMLInputElement>) => void;
  readonly onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

function isOwnMessage(side: DisputeMessage["side"]): boolean {
  return side === "buyer" || side === "self";
}

export function DisputeThread({
  messages,
  draft,
  attachmentName,
  canSend,
  onDraftChange,
  onAttach,
  onSubmit,
}: DisputeThreadProps) {
  return (
    <section
      className={`${RETURNS_DETAILS_CARD_CLASSES} flex min-h-[520px] flex-col overflow-hidden xl:min-h-[765px]`}
    >
      <h2 className={`${RETURNS_DETAILS_TITLE_CLASSES} px-4 pt-6 sm:px-[42px] sm:pt-7`}>
        {RETURNS_COPY.THREAD_TITLE}
      </h2>
      <Image
        src={RETURNS_ASSETS.THREAD_LINE}
        alt=""
        width={1519}
        height={1}
        unoptimized
        className="mt-6 h-px w-full xl:mt-[27px]"
      />
      <ol className="flex flex-1 flex-col gap-8 px-4 py-8 sm:px-[42px] xl:gap-[50px] xl:pt-[52px]">
        {messages.map((message) => {
          const own = isOwnMessage(message.side);
          return (
            <li
              key={message.id}
              className={cn(
                "flex w-full max-w-[723px] flex-col gap-2",
                own ? "ml-auto items-end" : "items-start"
              )}
            >
              <p
                className={`${INTER_CLASSES} w-full text-[16px] leading-[normal] text-[#697076] ${own ? "text-right" : ""}`}
              >
                {message.author} - {message.time}
              </p>
              <p
                className={cn(
                  INTER_CLASSES,
                  "w-full rounded-[10px] px-5 py-[15px] text-[16px] leading-[normal] sm:px-[30px]",
                  own ? "bg-[#2d3036] text-white" : "bg-[#e7e7e8] text-[#2d3036]"
                )}
              >
                {message.text}
              </p>
            </li>
          );
        })}
      </ol>
      <form
        onSubmit={onSubmit}
        className="flex min-h-[90px] items-center bg-[#e9eaeb] px-4 py-5 sm:px-10"
      >
        <div className="flex w-full items-center gap-3 sm:gap-[18px]">
          <label
            htmlFor={RETURNS_IDS.ATTACH}
            className="inline-flex size-6 shrink-0 cursor-pointer items-center justify-center"
          >
            <span className="sr-only">{RETURNS_COPY.ATTACH}</span>
            <Image
              src={RETURNS_ASSETS.ATTACH}
              alt=""
              width={RETURNS_SIZES.ATTACH_PX}
              height={RETURNS_SIZES.ATTACH_PX}
              unoptimized
            />
          </label>
          <input
            id={RETURNS_IDS.ATTACH}
            type="file"
            tabIndex={-1}
            aria-hidden
            className="sr-only"
            onChange={onAttach}
          />
          <label htmlFor={RETURNS_IDS.COMPOSER} className="sr-only">
            {RETURNS_COPY.COMPOSER_LABEL}
          </label>
          <input
            id={RETURNS_IDS.COMPOSER}
            type="text"
            value={draft}
            maxLength={RETURNS_RULES.MAX_MESSAGE_LENGTH}
            onChange={onDraftChange}
            placeholder={RETURNS_COPY.COMPOSER_PLACEHOLDER}
            className={RETURNS_THREAD_INPUT_CLASSES}
          />
          <button
            type="submit"
            aria-label={RETURNS_COPY.SEND}
            disabled={!canSend}
            className={RETURNS_SEND_BUTTON_CLASSES}
          >
            <Image
              src={RETURNS_ASSETS.SEND}
              alt=""
              width={RETURNS_SIZES.SEND_WIDTH_PX}
              height={RETURNS_SIZES.SEND_HEIGHT_PX}
              unoptimized
            />
          </button>
        </div>
        {attachmentName ? (
          <p className={`${INTER_CLASSES} mt-2 truncate pl-9 text-[12px] text-[#697076]`}>
            {attachmentName}
          </p>
        ) : null}
      </form>
    </section>
  );
}
