import { Check, Tag } from "lucide-react";
import { ADD_LISTING_COPY } from "../add-listing-constants";
import { LISTING_CATEGORIES } from "../add-listing-data";
import { buildDescribedBy } from "../add-listing-utils";
import { DASHBOARD_ICON } from "../constants";
import type { DraftFieldChange } from "../hooks/useListingDraft";
import { CATEGORY_OPTION_CLASSES } from "../styles";
import { DraftError, type DraftStepProps } from "./DraftField";

interface CategoryOptionProps {
  readonly category: string;
  readonly isSelected: boolean;
  readonly onChange: DraftFieldChange;
}

function CategoryOption({ category, isSelected, onChange }: CategoryOptionProps) {
  return (
    <label className={CATEGORY_OPTION_CLASSES}>
      <input
        type="radio"
        name="category"
        value={category}
        checked={isSelected}
        onChange={onChange}
        className="sr-only"
      />
      <Tag
        aria-hidden
        strokeWidth={DASHBOARD_ICON.THIN_STROKE_WIDTH}
        className="size-[17px] shrink-0 sm:size-[19px]"
      />
      <span className="min-w-0 flex-1">{category}</span>
      {isSelected && (
        <Check
          aria-hidden
          strokeWidth={DASHBOARD_ICON.STROKE_WIDTH}
          className="size-4 shrink-0 text-[#566c5b] motion-safe:animate-in motion-safe:zoom-in-50 sm:size-[18px]"
        />
      )}
    </label>
  );
}

export function CategoryStep({ form }: DraftStepProps) {
  const hasError = Boolean(form.errors.category);

  return (
    <div className="flex flex-col gap-3">
      <div
        role="radiogroup"
        aria-label={ADD_LISTING_COPY.CATEGORY_LEGEND}
        aria-required
        aria-describedby={buildDescribedBy("category", hasError, false)}
        data-invalid={hasError || undefined}
        className="grid grid-cols-1 gap-[9px] @min-[340px]:grid-cols-2 @min-[560px]:grid-cols-3 @min-[800px]:grid-cols-4 @min-[1100px]:grid-cols-5 @min-[1100px]:gap-x-[14.5px]"
      >
        {LISTING_CATEGORIES.map((category) => (
          <CategoryOption
            key={category}
            category={category}
            isSelected={form.draft.category === category}
            onChange={form.handleChange}
          />
        ))}
      </div>
      <DraftError form={form} field="category" />
    </div>
  );
}
