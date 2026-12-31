import type { Metadata } from "next";
import { Suspense } from "react";
import {
  DEMO_DISPUTES,
  RETURNS_DETAILS_SEO,
  ReturnDetailsPage,
} from "@/modules/user-dashboard";
import { Skeleton } from "@/shared/ui";

export const metadata: Metadata = {
  title: RETURNS_DETAILS_SEO.TITLE,
  description: RETURNS_DETAILS_SEO.DESCRIPTION,
  robots: { index: false, follow: false },
};

interface DisputeDetailsRouteProps {
  readonly params: Promise<{ disputeId: string }>;
}

export function generateStaticParams() {
  return DEMO_DISPUTES.map((dispute) => ({ disputeId: dispute.id }));
}

async function DisputeDetailsContent({ params }: DisputeDetailsRouteProps) {
  const { disputeId } = await params;
  return <ReturnDetailsPage key={disputeId} disputeId={disputeId} />;
}

function DisputeDetailsFallback() {
  return (
    <div className="flex flex-col gap-8">
      <Skeleton className="h-32 w-full rounded-[12px]" />
      <Skeleton className="h-56 w-full rounded-[12px]" />
      <Skeleton className="h-72 w-full rounded-[12px]" />
    </div>
  );
}

export default function AccountDisputeDetailsPage({
  params,
}: DisputeDetailsRouteProps) {
  return (
    <Suspense fallback={<DisputeDetailsFallback />}>
      <DisputeDetailsContent params={params} />
    </Suspense>
  );
}
