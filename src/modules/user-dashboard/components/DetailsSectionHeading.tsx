import { cn } from "@/shared/utils/cn";
import { FRAUNCES_CLASSES, ROBOTO_CLASSES } from "../styles";

interface DetailsSectionHeadingProps {
  readonly id: string;
  readonly eyebrow: string;
  readonly title: string;
}

export function DetailsSectionHeading({
  id,
  eyebrow,
  title,
}: DetailsSectionHeadingProps) {
  return (
    <div className="flex flex-col gap-1">
      <p
        className={cn(
          ROBOTO_CLASSES,
          "text-[14px] leading-6 tracking-[0.1em] text-[#616874] uppercase sm:text-[16px]"
        )}
      >
        {eyebrow}
      </p>
      <h2
        id={id}
        className={cn(
          "text-[21px] text-[#050609] sm:text-[24px]",
          FRAUNCES_CLASSES,
          "sm:leading-[30px]"
        )}
      >
        {title}
      </h2>
    </div>
  );
}
