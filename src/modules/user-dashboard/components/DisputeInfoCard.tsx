import Image from "next/image";
import { RETURNS_COPY, RETURNS_SIZES } from "../returns-constants";
import { DEMO_DISPUTE_ITEMS } from "../returns-details-data";
import {
  RETURNS_DETAILS_CARD_CLASSES,
  RETURNS_DETAILS_TITLE_CLASSES,
} from "../returns-styles";
import { INTER_CLASSES } from "../styles";

export function DisputeInfoCard() {
  return (
    <section
      className={`${RETURNS_DETAILS_CARD_CLASSES} flex min-h-0 min-w-0 flex-col gap-6 p-4 sm:p-6 xl:min-h-[549px] xl:flex-1`}
    >
      <header className="flex max-w-[302px] flex-col gap-3">
        <h2 className={RETURNS_DETAILS_TITLE_CLASSES}>
          {RETURNS_COPY.INFO_TITLE}
        </h2>
        <p className={`${INTER_CLASSES} text-[16px] leading-[normal] text-[#4c515b]`}>
          {RETURNS_COPY.INFO_SUBTITLE}
        </p>
      </header>
      <ul className="flex flex-col gap-6">
        {DEMO_DISPUTE_ITEMS.map((item) => (
          <li key={item.name} className="flex flex-col gap-4 sm:flex-row sm:gap-5">
            <div className="relative h-[141px] w-full max-w-[183px] shrink-0 overflow-hidden rounded-[8px]">
              <Image
                src={item.image}
                alt=""
                width={RETURNS_SIZES.ITEM_WIDTH_PX}
                height={RETURNS_SIZES.ITEM_HEIGHT_PX}
                className="h-[141px] w-[183px] object-cover"
              />
            </div>
            <div className={`${INTER_CLASSES} flex max-w-[288px] flex-col gap-3`}>
              <div className="flex flex-col gap-3">
                <p className="text-[20px] leading-[normal] font-medium text-[#2d3036] sm:text-[24px]">
                  {item.name}
                </p>
                <p className="text-[16px] leading-[normal] text-[#4c515b]">
                  {RETURNS_COPY.ORDER_PREFIX} {RETURNS_COPY.DETAILS_ORDER_ID}
                </p>
              </div>
              <p className="text-[20px] leading-[normal] font-medium text-[#5e7563] sm:text-[24px]">
                {item.issue}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
