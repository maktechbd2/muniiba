export interface BillingFormValues {
  readonly firstName: string;
  readonly lastName: string;
  readonly email: string;
  readonly phone: string;
  readonly region: string;
  readonly city: string;
  readonly zipCode: string;
  readonly address: string;
}

export type BillingFieldName = keyof BillingFormValues;

export type BillingFieldErrors = Partial<Record<BillingFieldName, string>>;

export interface RegionOption {
  readonly name: string;
  readonly cities: readonly string[];
}

export interface CheckoutOrderItem {
  readonly id: string;
  readonly title: string;
  readonly quantity: number;
  readonly displayPrice: number;
  readonly imageSrc: string;
  readonly imageAlt: string;
}

export type PromoDiscountType = "percentage" | "fixed";

export interface PromoCodeDefinition {
  readonly code: string;
  readonly label: string;
  readonly type: PromoDiscountType;
  readonly value: number;
}

export interface OrderTotals {
  readonly subtotal: number;
  readonly shipping: number;
  readonly taxAndFees: number;
  readonly discount: number;
  readonly total: number;
}

export interface PlacedOrderSummary {
  readonly orderReference: string;
  readonly customerName: string;
  readonly email: string;
  readonly shippingDestination: string;
  readonly totalFormatted: string;
}
