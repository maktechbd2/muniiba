"use client";

import type { ReactNode } from "react";
import { X } from "lucide-react";
import { Dialog } from "radix-ui";
import { Select } from "@/shared/ui";
import { cn } from "@/shared/utils/cn";
import {
  DASHBOARD_ICON,
  DASHBOARD_IDS,
  LISTING_CONDITION_LABELS,
  LISTINGS_COPY,
  ORDERS_COPY,
} from "../constants";
import { useListingForm } from "../hooks/useListingForm";
import { useReturnFocus } from "../hooks/useReturnFocus";
import { buildFieldErrorId, buildFieldId } from "../listings-utils";
import {
  CANCEL_DIALOG_CLASSES,
  CANCEL_DIALOG_CLOSE_CLASSES,
  FORM_INPUT_CLASSES,
  FORM_SAVE_BUTTON_CLASSES,
  INTER_CLASSES,
  KEEP_ORDER_BUTTON_CLASSES,
  OVERLAY_CLASSES,
} from "../styles";
import {
  LISTING_CONDITIONS,
  type Listing,
  type ListingFormField,
} from "../types";

type ListingForm = ReturnType<typeof useListingForm>;

interface FieldProps {
  readonly form: ListingForm;
  readonly field: ListingFormField;
  readonly label: string;
}

function buildControlProps({ form, field }: FieldProps) {
  const hasError = Boolean(form.errors[field]);
  return {
    id: buildFieldId(field),
    name: field,
    value: form.values[field],
    onChange: form.handleChange,
    "aria-invalid": hasError,
    "aria-describedby": hasError ? buildFieldErrorId(field) : undefined,
  };
}

function FieldShell({
  form,
  field,
  label,
  children,
}: FieldProps & { readonly children: ReactNode }) {
  const error = form.errors[field];

  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label
        htmlFor={buildFieldId(field)}
        className="text-[13px] font-semibold text-[#1d201e]"
      >
        {label}
      </label>
      {children}
      {error && (
        <p
          id={buildFieldErrorId(field)}
          role="alert"
          className="text-[12px] text-[#a54337]"
        >
          {error}
        </p>
      )}
    </div>
  );
}

function TextField({
  inputMode,
  ...props
}: FieldProps & { readonly inputMode?: "decimal" }) {
  return (
    <FieldShell {...props}>
      <input
        {...buildControlProps(props)}
        type="text"
        inputMode={inputMode}
        autoComplete="off"
        className={FORM_INPUT_CLASSES}
      />
    </FieldShell>
  );
}

function SelectField({
  options,
  ...props
}: FieldProps & {
  readonly options: readonly { readonly value: string; readonly label: string }[];
}) {
  const control = buildControlProps(props);

  return (
    <FieldShell {...props}>
      <Select
        id={control.id}
        name={control.name}
        value={control.value}
        options={options}
        onValueChange={(value) => props.form.setFieldValue(props.field, value)}
        aria-invalid={control["aria-invalid"]}
        aria-describedby={control["aria-describedby"]}
        className={cn(FORM_INPUT_CLASSES, "cursor-pointer")}
      />
    </FieldShell>
  );
}

function FormRow({ children }: { readonly children: ReactNode }) {
  return <div className="grid gap-4 min-[400px]:grid-cols-2">{children}</div>;
}

function ListingFields({
  form,
  categories,
}: {
  readonly form: ListingForm;
  readonly categories: readonly string[];
}) {
  return (
    <>
      <TextField form={form} field="title" label={LISTINGS_COPY.TITLE_LABEL} />
      <TextField form={form} field="sizes" label={LISTINGS_COPY.SIZES_LABEL} />
      <FormRow>
        <SelectField
          form={form}
          field="category"
          label={LISTINGS_COPY.CATEGORY_LABEL}
          options={categories.map((category) => ({
            value: category,
            label: category,
          }))}
        />
        <SelectField
          form={form}
          field="condition"
          label={LISTINGS_COPY.CONDITION_LABEL}
          options={LISTING_CONDITIONS.map((condition) => ({
            value: condition,
            label: LISTING_CONDITION_LABELS[condition],
          }))}
        />
      </FormRow>
      <FormRow>
        <TextField
          form={form}
          field="price"
          label={LISTINGS_COPY.PRICE_LABEL}
          inputMode="decimal"
        />
        <TextField
          form={form}
          field="compareAt"
          label={LISTINGS_COPY.COMPARE_AT_LABEL}
          inputMode="decimal"
        />
      </FormRow>
    </>
  );
}

function FormActions() {
  return (
    <div className="flex flex-col-reverse gap-[10px] pt-1.5 min-[400px]:flex-row min-[400px]:justify-end">
      <Dialog.Close className={KEEP_ORDER_BUTTON_CLASSES}>
        {LISTINGS_COPY.CANCEL_CTA}
      </Dialog.Close>
      <button type="submit" className={FORM_SAVE_BUTTON_CLASSES}>
        {LISTINGS_COPY.SAVE_CTA}
      </button>
    </div>
  );
}

interface EditListingFormProps {
  readonly listing: Listing;
  readonly categories: readonly string[];
  readonly onSave: (listing: Listing) => void;
}

function EditListingForm({ listing, categories, onSave }: EditListingFormProps) {
  const form = useListingForm(listing, onSave);

  return (
    <form noValidate onSubmit={form.handleSubmit} className="flex flex-col gap-4">
      <ListingFields form={form} categories={categories} />
      <FormActions />
    </form>
  );
}

function EditDialogHeader() {
  return (
    <div className="flex items-center justify-between gap-3">
      <Dialog.Title
        className={cn(
          INTER_CLASSES,
          "text-[19px] leading-[1.25] font-semibold tracking-[-0.02em] text-[#1d201e] sm:text-[21px]"
        )}
      >
        {LISTINGS_COPY.EDIT_TITLE}
      </Dialog.Title>
      <Dialog.Close
        aria-label={ORDERS_COPY.CLOSE_ARIA}
        className={CANCEL_DIALOG_CLOSE_CLASSES}
      >
        <X
          aria-hidden
          strokeWidth={DASHBOARD_ICON.CLOSE_STROKE_WIDTH}
          className="size-4 sm:size-[18px]"
        />
      </Dialog.Close>
    </div>
  );
}

interface EditListingDialogProps extends Omit<EditListingFormProps, "listing"> {
  readonly listing: Listing | null;
  readonly onOpenChange: (isOpen: boolean) => void;
}

export function EditListingDialog({
  listing,
  onOpenChange,
  ...formProps
}: EditListingDialogProps) {
  const returnFocus = useReturnFocus(DASHBOARD_IDS.LISTINGS_HEADING);

  return (
    <Dialog.Root open={listing !== null} onOpenChange={onOpenChange}>
      <Dialog.Overlay className={OVERLAY_CLASSES} />
      {listing && (
        <Dialog.Content
          {...returnFocus}
          aria-describedby={undefined}
          className={CANCEL_DIALOG_CLASSES}
        >
          <EditDialogHeader />
          <EditListingForm key={listing.id} listing={listing} {...formProps} />
        </Dialog.Content>
      )}
    </Dialog.Root>
  );
}
