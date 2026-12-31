import Image from "next/image";
import { RETURNS_COPY } from "../returns-constants";
import { DEMO_DISPUTE_EVIDENCE } from "../returns-details-data";
import {
  RETURNS_DETAILS_CARD_CLASSES,
  RETURNS_DETAILS_TITLE_CLASSES,
} from "../returns-styles";
import { INTER_CLASSES } from "../styles";

export function DisputeDescriptionCard() {
  return (
    <section
      className={`${RETURNS_DETAILS_CARD_CLASSES} flex min-h-0 min-w-0 flex-col px-4 py-6 sm:px-8 xl:min-h-[549px] xl:flex-1 xl:px-[45px]`}
    >
      <div className="flex flex-col gap-6">
        <header className="flex flex-col gap-3">
          <h2 className={RETURNS_DETAILS_TITLE_CLASSES}>
            {RETURNS_COPY.DESCRIPTION_TITLE}
          </h2>
          <p className={`${INTER_CLASSES} text-[16px] leading-6 text-[#4c515b]`}>
            {RETURNS_COPY.DETAILS_DESCRIPTION}
          </p>
        </header>
        <div className="flex flex-col gap-4">
          <h3 className={`${INTER_CLASSES} text-[20px] leading-[normal] font-medium text-[#2d3036] sm:text-[24px]`}>
            {RETURNS_COPY.EVIDENCE_TITLE}
          </h3>
          <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-3">
            {DEMO_DISPUTE_EVIDENCE.map((src, index) => (
              <div
                key={`${src}-${index}`}
                className="relative h-[160px] overflow-hidden rounded-[8px] sm:h-[201px]"
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, 215px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-auto flex items-end justify-between gap-4 pt-6">
        <p className={`${INTER_CLASSES} text-[16px] leading-6 text-[#697076]`}>
          {RETURNS_COPY.STATUS_LABEL}
          <br />
          {RETURNS_COPY.CREATED_LABEL}
        </p>
        <div className="flex w-[152px] flex-col items-center gap-3">
          <p
            className={`${INTER_CLASSES} flex h-[35px] w-full items-center justify-center rounded-[68px] bg-[#fef5e7] px-4 text-[14px] leading-[normal] whitespace-nowrap text-[#df900a] sm:text-[16px]`}
          >
            {RETURNS_COPY.DETAILS_STATUS}
          </p>
          <p className={`${INTER_CLASSES} w-full text-center text-[16px] leading-[normal] text-[#2d3036]`}>
            {RETURNS_COPY.DETAILS_CREATED}
          </p>
        </div>
      </div>
    </section>
  );
}
