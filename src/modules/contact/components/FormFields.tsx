import type { ReactNode } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";
import { cn } from "@/shared/utils/cn";
import { CONTACT_COPY, CONTACT_LIMITS, TEXT } from "../constants";
import { FOCUS_RING_CLASSES, INPUT_SURFACE_CLASSES } from "../styles";
import type { ContactFieldConfig } from "../types";
import { getFieldA11yProps, getFieldIds } from "../utils";

const MESSAGE_FIELD = "message";

interface FieldProps {
  readonly registration: UseFormRegisterReturn;
  readonly error?: string;
}

interface FieldFrameProps {
  readonly name: string;
  readonly label: string;
  readonly error?: string;
  readonly children: ReactNode;
}

function FieldLabel({ name, label }: Pick<FieldFrameProps, "name" | "label">) {
  return (
    <label
      htmlFor={getFieldIds(name).inputId}
      className="cursor-pointer self-start text-[16px] leading-[24px] font-medium text-[#1b1c1a]"
    >
      {label}
      {TEXT.SPACE}
      <span aria-hidden="true" className="text-[#fe6510]">
        {CONTACT_COPY.REQUIRED_MARK}
      </span>
    </label>
  );
}

function FieldError({ name, error }: Pick<FieldFrameProps, "name" | "error">) {
  if (!error) return null;
  return (
    <p
      id={getFieldIds(name).errorId}
      className="text-[14px] leading-[20px] text-[#b42318]"
    >
      {error}
    </p>
  );
}

function FieldFrame({ name, label, error, children }: FieldFrameProps) {
  return (
    <div className="flex min-w-0 flex-col gap-[6px]">
      <FieldLabel name={name} label={label} />
      {children}
      <FieldError name={name} error={error} />
    </div>
  );
}

export function FieldGrid({ children }: { readonly children: ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-x-[16px] gap-y-[18px] sm:grid-cols-2 sm:gap-y-[24px] lg:max-xl:grid-cols-1">
      {children}
    </div>
  );
}

export function TextField({
  field,
  registration,
  error,
}: FieldProps & { readonly field: ContactFieldConfig }) {
  const Icon = field.icon;
  return (
    <FieldFrame name={field.name} label={field.label} error={error}>
      <div className="relative">
        <input
          {...registration}
          {...getFieldA11yProps(field.name, error)}
          type={field.type}
          autoComplete={field.autoComplete}
          placeholder={field.placeholder}
          maxLength={field.maxLength}
          className={cn(INPUT_SURFACE_CLASSES, "h-[55px] pb-[1px] pl-[48px]")}
        />
        <Icon
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-[15px] size-[18px] -translate-y-1/2 text-[#444748]"
        />
      </div>
    </FieldFrame>
  );
}

export function MessageField({ registration, error }: FieldProps) {
  return (
    <FieldFrame name={MESSAGE_FIELD} label={CONTACT_COPY.MESSAGE_LABEL} error={error}>
      <textarea
        {...registration}
        {...getFieldA11yProps(MESSAGE_FIELD, error)}
        placeholder={CONTACT_COPY.MESSAGE_PLACEHOLDER}
        maxLength={CONTACT_LIMITS.MESSAGE_MAX}
        className={cn(INPUT_SURFACE_CLASSES, "mb-[6px] h-[124px] resize-y p-[16px]")}
      />
    </FieldFrame>
  );
}

export function ConsentField({
  registration,
}: Pick<FieldProps, "registration">) {
  return (
    <label className="flex max-w-[640px] cursor-pointer items-start gap-[12px] text-[14px] leading-[19px] text-[#444748]">
      <input
        {...registration}
        type="checkbox"
        className={cn(
          "mt-[3px] size-[14px] shrink-0 cursor-pointer accent-[#5e7563]",
          FOCUS_RING_CLASSES
        )}
      />
      {CONTACT_COPY.CONSENT}
    </label>
  );
}
