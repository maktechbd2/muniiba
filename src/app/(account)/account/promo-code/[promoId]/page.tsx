import type { Metadata } from "next";
import { Suspense } from "react";
import {
  DEMO_PROMO_CODES,
  PROMO_FORM_SEO,
  PromoFormPage,
} from "@/modules/user-dashboard";
import { Skeleton } from "@/shared/ui";

export const metadata: Metadata = {
  title: PROMO_FORM_SEO.TITLE,
  description: PROMO_FORM_SEO.DESCRIPTION,
  robots: { index: false, follow: false },
};

interface PromoEditRouteProps {
  readonly params: Promise<{ promoId: string }>;
}

export function generateStaticParams() {
  return DEMO_PROMO_CODES.map((promo) => ({ promoId: promo.id }));
}

async function PromoEditContent({ params }: PromoEditRouteProps) {
  const { promoId } = await params;
  return <PromoFormPage key={promoId} promoId={promoId} />;
}

function PromoEditFallback() {
  return (
    <div className="flex flex-col gap-8">
      <Skeleton className="h-32 w-full rounded-[12px]" />
      <Skeleton className="h-56 w-full rounded-[12px]" />
      <Skeleton className="h-72 w-full rounded-[12px]" />
    </div>
  );
}

export default function AccountPromoEditPage({ params }: PromoEditRouteProps) {
  return (
    <Suspense fallback={<PromoEditFallback />}>
      <PromoEditContent params={params} />
    </Suspense>
  );
}
