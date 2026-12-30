import type { ReactNode } from "react";
import { cn } from "@/shared/utils/cn";
import {
  buildDescribedBy,
  buildDraftErrorId,
  buildDraftFieldId,
  buildDraftHintId,
  formatCharCount,
} from "../add-listing-utils";
import type { AddListingForm } from "../hooks/useAddListing";
import {
  WIZARD_ERROR_CLASSES,
  WIZARD_HINT_CLASSES,
  WIZARD_LABEL_CLASSES,
} from "../styles";
import type { DraftTextField, ListingDraft } from "../types";

export interface DraftStepProps {
  readonly form: AddListingForm;
}

export interface DraftFieldProps extends DraftStepProps {
  readonly field: DraftTextField;
  readonly label: string;
  readonly maxLength?: number;
  readonly isRequired?: boolean;
}

export function buildDraftControlProps({
  form,
  field,
  maxLength,
  isRequired,
}: DraftFieldProps) {
  const hasError = Boolean(form.errors[field]);
  return {
    id: buildDraftFieldId(field),
    name: field,
    value: form.draft[field],
    onChange: form.handleChange,
    "aria-required": isRequired,
    "aria-invalid": hasError,
    "aria-describedby": buildDescribedBy(field, hasError, Boolean(maxLength)),
  };
}

export function DraftError({
  form,
  field,
}: DraftStepProps & { readonly field: keyof ListingDraft }) {
  const error = form.errors[field];
  if (!error) {
    return null;
  }
  return (
    <p
      id={buildDraftErrorId(field)}
      role="alert"
      className={WIZARD_ERROR_CLASSES}
    >
      {error}
    </p>
  );
}

function DraftFeedback({ form, field, maxLength }: DraftFieldProps) {
  if (!maxLength && !form.errors[field]) {
    return null;
  }
  return (
    <div className="flex items-start gap-3">
      <DraftError form={form} field={field} />
      {maxLength && (
        <p
          id={buildDraftHintId(field)}
          className={cn(WIZARD_HINT_CLASSES, "ml-auto shrink-0")}
        >
          {formatCharCount(form.draft[field].length, maxLength)}
        </p>
      )}
    </div>
  );
}

interface DraftFieldShellProps extends DraftFieldProps {
  readonly children: ReactNode;
  readonly badge?: ReactNode;
  readonly labelClassName?: string;
}

export function DraftFieldShell({
  children,
  badge,
  labelClassName,
  ...props
}: DraftFieldShellProps) {
  return (
    <div className="flex min-w-0 flex-col gap-[7px]">
      <div className="flex items-center justify-between gap-3">
        <label
          htmlFor={buildDraftFieldId(props.field)}
          className={cn(WIZARD_LABEL_CLASSES, labelClassName)}
        >
          {props.label}
        </label>
        {badge}
      </div>
      {children}
      <DraftFeedback {...props} />
    </div>
  );
}
