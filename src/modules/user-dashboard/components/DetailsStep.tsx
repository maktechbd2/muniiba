import { ChevronDown } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import { ADD_LISTING_RULES } from "../add-listing-constants";
import { ATTRIBUTE_FIELDS } from "../add-listing-data";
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
    <div className="relative">
      <select
        {...props}
        className={cn(
          WIZARD_INPUT_CLASSES,
          "cursor-pointer appearance-none pr-10 [&_option]:text-[#1e2621]",
          !props.value && "text-[#6f776f]"
        )}
      >
        <option value="">{placeholder}</option>
        {options.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden
        strokeWidth={DASHBOARD_ICON.STROKE_WIDTH}
        className="pointer-events-none absolute top-1/2 right-3 size-5 -translate-y-1/2 text-black sm:right-[11px] sm:size-6"
      />
    </div>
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
  return (
    <div className="grid gap-x-3 gap-y-4 @min-[480px]:grid-cols-2">
      {ATTRIBUTE_FIELDS.map((attribute) => (
        <AttributeControl
          key={attribute.field}
          form={form}
          attribute={attribute}
        />
      ))}
    </div>
  );
}
