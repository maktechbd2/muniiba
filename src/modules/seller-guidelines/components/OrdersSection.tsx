import { SELLER_GUIDELINES_COPY, SELLER_GUIDELINES_IDS } from "../constants";
import { ORDER_GROUPS } from "../data";
import { GuideSection } from "./GuideSection";
import { OrderColumn } from "./OrderColumn";

export function OrdersSection() {
  return (
    <GuideSection
      headingId={SELLER_GUIDELINES_IDS.ORDERS_HEADING}
      heading={SELLER_GUIDELINES_COPY.ORDERS_HEADING}
      hasHeadingInset
      nodeId="76:4076"
    >
      <div className="grid grid-cols-1 gap-[16px] md:gap-[24px] lg:grid-cols-2 xl:gap-[32px]">
        {ORDER_GROUPS.map((group) => (
          <OrderColumn key={group.id} group={group} />
        ))}
      </div>
    </GuideSection>
  );
}
