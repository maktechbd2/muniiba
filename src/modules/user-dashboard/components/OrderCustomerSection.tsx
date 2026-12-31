import type { ReactNode } from "react";
import { cn } from "@/shared/utils/cn";
import { ORDER_DETAILS_COPY, ORDER_DETAILS_IDS } from "../constants";
import { buildAddressRows } from "../order-details-utils";
import { DETAILS_BODY_CLASSES, ROBOTO_CLASSES } from "../styles";
import type { OrderCustomer } from "../types";
import { DetailsSectionHeading } from "./DetailsSectionHeading";

interface CustomerProps {
  readonly customer: OrderCustomer;
}

function CustomerContact({ customer }: CustomerProps) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5 wrap-anywhere sm:gap-2">
      <p className="text-[20px] leading-[normal] font-medium text-[#050609] sm:text-[24px]">
        {customer.name}
      </p>
      <p className={DETAILS_BODY_CLASSES}>{customer.email}</p>
      <p className={DETAILS_BODY_CLASSES}>{customer.phone}</p>
    </div>
  );
}

function CustomerAddress({ customer }: CustomerProps) {
  return (
    <dl
      className={cn(
        ROBOTO_CLASSES,
        "grid grid-cols-2 items-start gap-x-3 gap-y-4 leading-6 sm:gap-y-3"
      )}
    >
      {buildAddressRows(customer).map((row) => (
        <div key={row.label} className="flex min-w-0 flex-col gap-1 max-sm:last:col-span-2 sm:gap-2">
          <dt className="text-[14px] text-[#616874] sm:text-[16px]">
            {row.label}
          </dt>
          <dd className="text-[16px] wrap-break-word text-[#2d3036] sm:text-[18px] @min-[1000px]:text-[20px]">
            {row.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function OrderCustomerSection({
  customer,
  aside,
}: CustomerProps & { readonly aside?: ReactNode }) {
  return (
    <section
      aria-labelledby={ORDER_DETAILS_IDS.CUSTOMER_HEADING}
      className="flex flex-col gap-[14px]"
    >
      <DetailsSectionHeading
        id={ORDER_DETAILS_IDS.CUSTOMER_HEADING}
        eyebrow={ORDER_DETAILS_COPY.CUSTOMER_EYEBROW}
        title={ORDER_DETAILS_COPY.CUSTOMER_HEADING}
      />
      <div
        className={cn(
          "grid grid-cols-1 items-start gap-6 @min-[700px]:grid-cols-2 @min-[700px]:gap-4",
          aside &&
            "@min-[1200px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.6fr)]"
        )}
      >
        <CustomerContact customer={customer} />
        <CustomerAddress customer={customer} />
        {aside}
      </div>
    </section>
  );
}
