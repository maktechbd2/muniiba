"use client";

import { SendHorizontal, ShieldCheck } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import { CONTACT_COPY, CONTACT_IDS, CONTACT_STATUS } from "../constants";
import { CONTACT_FIELDS } from "../data";
import {
  useContactForm,
  type UseContactFormResult,
} from "../hooks/useContactForm";
import { FOCUS_RING_CLASSES, JAKARTA_CLASSES } from "../styles";
import type { ContactStatus, SendContactMessage } from "../types";
import { getSubmitLabel, getSuccessMessage } from "../utils";
import {
  ConsentField,
  FieldGrid,
  MessageField,
  TextField,
} from "./FormFields";

type RegisterField = UseContactFormResult["register"];
type FieldErrors = UseContactFormResult["errors"];

interface StatusProps {
  readonly status: ContactStatus;
}

function SubmitButton({ status }: StatusProps) {
  return (
    <button
      type="submit"
      disabled={status === CONTACT_STATUS.SENDING}
      className={cn(
        "flex shrink-0 cursor-pointer items-center justify-center gap-[7px] rounded-[12px] bg-[#5e7563] px-[32px] py-[16px] text-[18px] leading-[26px] font-semibold whitespace-nowrap text-white shadow-[0_4px_6px_-1px_#0000001a,0_2px_4px_-2px_#0000001a] transition-colors duration-200 hover:bg-[#4e6353] disabled:cursor-wait disabled:opacity-70 xl:px-[40px]",
        FOCUS_RING_CLASSES
      )}
    >
      <SendHorizontal aria-hidden="true" className="-mx-[1px] size-[18px]" />
      {getSubmitLabel(status)}
    </button>
  );
}

function FormActions({ status }: StatusProps) {
  return (
    <div className="flex flex-col gap-[16px] pt-[8px] sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
      <SubmitButton status={status} />
      <p
        className={cn(
          JAKARTA_CLASSES,
          "flex items-center gap-[6px] text-[13px] leading-[20px] text-[#444748]"
        )}
      >
        <ShieldCheck aria-hidden="true" className="size-[17px] shrink-0 text-[#059669]" />
        {CONTACT_COPY.PRIVACY}
      </p>
    </div>
  );
}

const FEEDBACK_CLASSES = "mt-[24px] rounded-[12px] p-[16px]";

function SuccessMessage({ message }: { readonly message: string }) {
  const classes = message
    ? cn(FEEDBACK_CLASSES, "bg-[#e8f0ea] text-[#2f3d33]")
    : undefined;
  return (
    <p role="status" className={classes}>
      {message}
    </p>
  );
}

/** The negative margin cancels the form gap while nothing is shown. */
function FormFeedback({ status }: StatusProps) {
  return (
    <div className="-mt-[24px] text-[15px] leading-[24px]">
      <SuccessMessage message={getSuccessMessage(status)} />
      {status === CONTACT_STATUS.FAILED && (
        <p role="alert" className={cn(FEEDBACK_CLASSES, "bg-[#fdecea] text-[#b42318]")}>
          {CONTACT_COPY.FAILED}
        </p>
      )}
    </div>
  );
}

/** Mapped inline so fields register, and take focus, in visual order. */
function renderTextFields(register: RegisterField, errors: FieldErrors) {
  return CONTACT_FIELDS.map((field) => (
    <TextField
      key={field.name}
      field={field}
      registration={register(field.name)}
      error={errors[field.name]?.message}
    />
  ));
}

export function ContactForm({ send }: { readonly send?: SendContactMessage }) {
  const { register, errors, status, submit } = useContactForm(send);
  const textFields = renderTextFields(register, errors);

  return (
    <form
      method="post"
      noValidate
      aria-labelledby={CONTACT_IDS.FORM_HEADING}
      onSubmit={submit}
      className="flex flex-col gap-[24px] pt-[24px]"
    >
      <FieldGrid>{textFields}</FieldGrid>
      <MessageField
        registration={register("message")}
        error={errors.message?.message}
      />
      <ConsentField registration={register("consent")} />
      <FormActions status={status} />
      <FormFeedback status={status} />
    </form>
  );
}
