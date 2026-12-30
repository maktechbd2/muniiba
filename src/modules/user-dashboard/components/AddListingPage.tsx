"use client";

import type { Ref } from "react";
import { cn } from "@/shared/utils/cn";
import { ADD_LISTING_COPY } from "../add-listing-constants";
import { DEMO_COMMISSION_TIER } from "../add-listing-data";
import { DASHBOARD_IDS, DASHBOARD_RULES } from "../constants";
import { useAddListing } from "../hooks/useAddListing";
import {
  ENTER_ANIMATION_CLASSES,
  SELLER_NAME_CLASSES,
  WIZARD_BACK_BUTTON_CLASSES,
  WIZARD_NEXT_BUTTON_CLASSES,
} from "../styles";
import type { CommissionTier } from "../types";
import { AboutStep } from "./AboutStep";
import { CategoryStep } from "./CategoryStep";
import { DashboardPageHeader } from "./DashboardPageHeader";
import { DetailsStep } from "./DetailsStep";
import { PhotosStep } from "./PhotosStep";
import { PriceStep } from "./PriceStep";

interface WizardProps {
  readonly wizard: ReturnType<typeof useAddListing>["wizard"];
}

const STEPS = {
  photos: PhotosStep,
  about: AboutStep,
  category: CategoryStep,
  details: DetailsStep,
};

function StepHeader({
  wizard,
  headingRef,
}: WizardProps & { readonly headingRef: Ref<HTMLHeadingElement> }) {
  return (
    <div className="flex flex-col gap-[5px]">
      <p className="text-[10px] leading-[13.5px] font-bold tracking-[1px] text-[#5e7563] uppercase">
        {ADD_LISTING_COPY.EYEBROW}
        <span className="sr-only">, {wizard.progress}</span>
      </p>
      <h2
        ref={headingRef}
        id={DASHBOARD_IDS.ADD_LISTING_STEP_HEADING}
        tabIndex={DASHBOARD_RULES.FOCUSABLE_TAB_INDEX}
        className={cn(
          SELLER_NAME_CLASSES,
          "scroll-mt-24 text-[21px] leading-[1.4] text-[#1e2621] outline-none sm:min-h-[38px] sm:text-[25px] sm:leading-[37.5px]"
        )}
      >
        {wizard.copy.title}
      </h2>
      <p className="text-[13px] leading-[1.4] text-[#6a726a] sm:min-h-[17px] sm:text-[14px] sm:leading-[16.5px]">
        {wizard.copy.subtitle}
      </p>
    </div>
  );
}

function StepContent({
  wizard,
  tier,
}: WizardProps & { readonly tier: CommissionTier }) {
  if (wizard.step === "price") {
    return <PriceStep form={wizard.form} tier={tier} />;
  }
  const Step = STEPS[wizard.step];
  return <Step form={wizard.form} />;
}

function WizardActions({ wizard }: WizardProps) {
  return (
    <div className="mt-[25px] flex items-center gap-3 border-t border-[#e2e5df] pt-[18px]">
      {wizard.canGoBack && (
        <button
          type="button"
          onClick={wizard.goBack}
          className={WIZARD_BACK_BUTTON_CLASSES}
        >
          {ADD_LISTING_COPY.BACK_CTA}
        </button>
      )}
      <button type="submit" className={WIZARD_NEXT_BUTTON_CLASSES}>
        {wizard.nextLabel}
      </button>
    </div>
  );
}

interface AddListingPageProps {
  readonly commissionTier?: CommissionTier;
}

export function AddListingPage({
  commissionTier = DEMO_COMMISSION_TIER,
}: AddListingPageProps) {
  const { wizard, formRef, headingRef } = useAddListing();

  return (
    <>
      <DashboardPageHeader
        headingId={DASHBOARD_IDS.ADD_LISTING_HEADING}
        title={ADD_LISTING_COPY.HEADING}
        subtitle={ADD_LISTING_COPY.SUBTITLE}
      />
      <form
        ref={formRef}
        noValidate
        aria-labelledby={DASHBOARD_IDS.ADD_LISTING_STEP_HEADING}
        onSubmit={wizard.handleSubmit}
        className="@container mt-5 rounded-[13px] border border-[#e2e5df] bg-white p-4 shadow-[0px_1px_1px_#1e262105] sm:mt-7 sm:p-6 lg:p-[30px]"
      >
        <div key={wizard.step} className={ENTER_ANIMATION_CLASSES}>
          <StepHeader wizard={wizard} headingRef={headingRef} />
          <div className="pt-5 sm:pt-[25px]">
            <StepContent wizard={wizard} tier={commissionTier} />
          </div>
        </div>
        <WizardActions wizard={wizard} />
      </form>
    </>
  );
}
