import { cn } from "@/shared/utils/cn";
import { ADD_LISTING_COPY, ADD_LISTING_RULES } from "../add-listing-constants";
import { LISTINGS_RULES } from "../constants";
import { WIZARD_INPUT_CLASSES } from "../styles";
import {
  buildDraftControlProps,
  DraftFieldShell,
  type DraftFieldProps,
  type DraftStepProps,
} from "./DraftField";

export function AboutStep({ form }: DraftStepProps) {
  const title: DraftFieldProps = {
    form,
    field: "title",
    label: ADD_LISTING_COPY.TITLE_LABEL,
    maxLength: LISTINGS_RULES.MAX_TITLE_LENGTH,
    isRequired: true,
  };
  const description: DraftFieldProps = {
    form,
    field: "description",
    label: ADD_LISTING_COPY.DESCRIPTION_LABEL,
    maxLength: ADD_LISTING_RULES.MAX_DESCRIPTION_LENGTH,
    isRequired: true,
  };

  return (
    <div className="flex flex-col gap-3.5">
      <DraftFieldShell {...title}>
        <input
          {...buildDraftControlProps(title)}
          type="text"
          autoComplete="off"
          maxLength={title.maxLength}
          placeholder={ADD_LISTING_COPY.TITLE_PLACEHOLDER}
          className={WIZARD_INPUT_CLASSES}
        />
      </DraftFieldShell>
      <DraftFieldShell {...description}>
        <textarea
          {...buildDraftControlProps(description)}
          maxLength={description.maxLength}
          placeholder={ADD_LISTING_COPY.DESCRIPTION_PLACEHOLDER}
          className={cn(
            WIZARD_INPUT_CLASSES,
            "h-[110px] min-h-[110px] resize-y py-2.5"
          )}
        />
      </DraftFieldShell>
    </div>
  );
}
