import { ChevronDown } from "lucide-react";
import { Select } from "@/shared/ui";
import { cn } from "@/shared/utils/cn";
import { ADD_LISTING_RULES } from "../add-listing-constants";
import { getAttributeFieldsForCategory } from "../add-listing-data";
import { DASHBOARD_ICON } from "../constants";
import { WIZARD_INPUT_CLASSES } from "../styles";
import type { AttributeField, DraftOption } from "../types";
import {
  buildDraftControlProps,
  DraftFieldShell,
  type DraftFieldProps,
  type DraftStepProps,
} from "./DraftField";

interface ControlProps {
  readonly control: DraftFieldProps;
  readonly placeholder: string;
}

function AttributeSelect({
  control,
  placeholder,
  options,
}: ControlProps & { readonly options: readonly DraftOption[] }) {
  const props = buildDraftControlProps(control);

  return (
    <Select
      id={props.id}
      name={props.name}
      value={props.value}
      placeholder={placeholder}
      options={options}
      onValueChange={(value) => control.form.setFieldValue(control.field, value)}
      aria-invalid={props["aria-invalid"]}
      aria-describedby={props["aria-describedby"]}
      aria-required={props["aria-required"]}
      className={cn(
        WIZARD_INPUT_CLASSES,
        "cursor-pointer pr-10",
        !props.value && "text-[#6f776f]"
      )}
      icon={
        <ChevronDown
          aria-hidden
          strokeWidth={DASHBOARD_ICON.STROKE_WIDTH}
          className="size-5 shrink-0 text-black sm:size-6"
        />
      }
    />
  );
}

function AttributeInput({ control, placeholder }: ControlProps) {
  return (
    <input
      {...buildDraftControlProps(control)}
      type="text"
      autoComplete="off"
      maxLength={ADD_LISTING_RULES.MAX_ATTRIBUTE_LENGTH}
      placeholder={placeholder}
      className={WIZARD_INPUT_CLASSES}
    />
  );
}

function AttributeControl({
  form,
  attribute,
}: DraftStepProps & { readonly attribute: AttributeField }) {
  const { placeholder, options, ...field } = attribute;
  const control = { form, ...field };

  return (
    <DraftFieldShell {...control} labelClassName="leading-[normal] font-normal">
      {options ? (
        <AttributeSelect
          control={control}
          placeholder={placeholder}
          options={options}
        />
      ) : (
        <AttributeInput control={control} placeholder={placeholder} />
      )}
    </DraftFieldShell>
  );
}

export function DetailsStep({ form }: DraftStepProps) {
  const attributes = getAttributeFieldsForCategory(form.draft.category);

  return (
    <div className="grid gap-x-3 gap-y-4 @min-[480px]:grid-cols-2">
      {attributes.map((attribute) => (
        <AttributeControl
          key={attribute.field}
          form={form}
          attribute={attribute}
        />
      ))}
    </div>
  );
}
