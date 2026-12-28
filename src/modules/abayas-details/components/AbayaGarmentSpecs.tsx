"use client";

import { ABAYA_DETAILS_COPY } from "../constants";
import type { AbayaGarmentSpec } from "../types";

export interface AbayaGarmentSpecsProps {
  readonly specifications: readonly AbayaGarmentSpec[];
}

export function AbayaGarmentSpecs({ specifications }: AbayaGarmentSpecsProps) {
  return (
    <div className="flex w-full flex-col gap-[12px]">
      <h2 className="font-[family-name:var(--font-manrope)] text-[12px] font-semibold leading-[16px] tracking-[0.6px] text-[#434844] uppercase">
        {ABAYA_DETAILS_COPY.SPECS_HEADING}
      </h2>

      <dl className="grid grid-cols-1 gap-[10px] min-[425px]:grid-cols-2 sm:grid-cols-3 sm:gap-x-[14px] sm:gap-y-[12px]">
        {specifications.map((spec) => (
          <div
            key={spec.id}
            className="flex min-w-0 flex-col gap-[1.5px] rounded-[4px] border border-[#eae7e7] bg-[#eff1ef] p-[11px]"
          >
            <dt className="font-[family-name:var(--font-manrope)] text-[11px] font-normal leading-[16px] text-[#434844]">
              {spec.label}
            </dt>
            <dd className="truncate font-[family-name:var(--font-manrope)] text-[12px] font-semibold leading-[16px] text-[#1c1b1b]">
              {spec.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
