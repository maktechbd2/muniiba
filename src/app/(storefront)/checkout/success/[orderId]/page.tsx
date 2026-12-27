import type { Metadata } from "next";
import { Suspense } from "react";
import { Skeleton } from "@/shared/ui";
import { OrderSuccessClient } from "./OrderSuccessClient";

export const metadata: Metadata = {
  title: "Confirming Payment",
  robots: { index: false, follow: false },
};

interface OrderSuccessProps {
  params: Promise<{ orderId: string }>;
}

async function OrderSuccessContent({ params }: OrderSuccessProps) {
  const { orderId } = await params;
  return (
    <section className="mx-auto max-w-2xl px-4 py-16">
      <OrderSuccessClient orderId={orderId} />
    </section>
  );
}

export default function CheckoutSuccessPage(props: OrderSuccessProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-2xl px-4 py-16">
          <Skeleton className="h-56 w-full rounded-xl" />
        </div>
      }
    >
      <OrderSuccessContent {...props} />
    </Suspense>
  );
}
