import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  DEMO_SALES,
  findOrderById,
  ORDER_DETAILS_SEO,
  SalesDetailsPage,
} from "@/modules/user-dashboard";
import { Skeleton } from "@/shared/ui";

export const metadata: Metadata = {
  title: ORDER_DETAILS_SEO.TITLE,
  robots: { index: false, follow: false },
};

interface OrderDetailsRouteProps {
  readonly params: Promise<{ orderId: string }>;
}

export function generateStaticParams() {
  return DEMO_SALES.map((order) => ({ orderId: order.id }));
}

async function OrderDetailsContent({ params }: OrderDetailsRouteProps) {
  const { orderId } = await params;

  if (!findOrderById(DEMO_SALES, orderId)) {
    notFound();
  }

  return <SalesDetailsPage key={orderId} orderId={orderId} />;
}

function OrderDetailsFallback() {
  return (
    <div className="flex flex-col gap-8">
      <Skeleton className="h-32 w-full rounded-[12px]" />
      <Skeleton className="h-56 w-full rounded-[12px]" />
      <Skeleton className="h-72 w-full rounded-[12px]" />
    </div>
  );
}

export default function AccountSaleDetailsPage({
  params,
}: OrderDetailsRouteProps) {
  return (
    <Suspense fallback={<OrderDetailsFallback />}>
      <OrderDetailsContent params={params} />
    </Suspense>
  );
}
