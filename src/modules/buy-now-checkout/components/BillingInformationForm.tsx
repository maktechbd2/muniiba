"use client";

import type { FormEvent } from "react";
import { ChevronDown } from "lucide-react";
import { FRAUNCES_VARIATION_STYLE } from "@/modules/landing/constants";
import { CHECKOUT_COPY, CHECKOUT_IDS } from "../constants";
import { CHECKOUT_REGIONS } from "../data";
import type {
  BillingFieldErrors,
  BillingFieldName,
  BillingFormValues,
} from "../types";

export interface BillingInformationFormProps {
  readonly values: BillingFormValues;
  readonly errors: BillingFieldErrors;
  readonly availableCities: readonly string[];
  readonly onFieldChange: (field: BillingFieldName, value: string) => void;
  readonly onSubmit: () => void;
}

interface BillingTextFieldProps {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly placeholder?: string;
  readonly type?: "text" | "email" | "tel";
  readonly inputMode?: "text" | "email" | "tel" | "numeric";
  readonly autoComplete?: string;
  readonly error?: string;
  readonly onChange: (value: string) => void;
}

function BillingTextField({
  id,
  label,
  value,
  placeholder,
  type = "text",
  inputMode,
  autoComplete,
  error,
  onChange,
}: BillingTextFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div className="flex min-w-0 flex-col gap-[8px]">
      <label
        htmlFor={id}
        className="font-[family-name:var(--font-public-sans)] text-[14px] font-normal leading-[20px] text-[#191c1f]"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        inputMode={inputMode}
        autoComplete={autoComplete}
        value={value}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => onChange(event.target.value)}
        className={`h-[44px] w-full rounded-[2px] border bg-[#eff1ef] px-[15px] font-[family-name:var(--font-public-sans)] text-[14px] font-normal leading-[20px] text-[#191c1f] placeholder:text-[#77878f] transition-colors duration-150 focus:bg-white focus:outline-none ${
          error
            ? "border-[#b42318] focus:border-[#b42318]"
            : "border-[#e4e7e9] focus:border-[#5e7563]"
        }`}
      />
      {error && (
        <p
          id={errorId}
          role="alert"
          className="font-[family-name:var(--font-public-sans)] text-[12px] font-normal leading-[16px] text-[#b42318]"
        >
          {error}
        </p>
      )}
    </div>
  );
}

interface BillingSelectFieldProps {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly options: readonly string[];
  readonly error?: string;
  readonly onChange: (value: string) => void;
}

function BillingSelectField({
  id,
  label,
  value,
  options,
  error,
  onChange,
}: BillingSelectFieldProps) {
  const errorId = `${id}-error`;
  const hasSelection = Boolean(value);

  return (
    <div className="flex min-w-0 flex-col gap-[8px]">
      <label
        htmlFor={id}
        className="font-[family-name:var(--font-public-sans)] text-[14px] font-normal leading-[20px] text-[#191c1f]"
      >
        {label}
      </label>
      <div className="relative w-full">
        <select
          id={id}
          value={value}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          onChange={(event) => onChange(event.target.value)}
          className={`h-[44px] w-full cursor-pointer appearance-none rounded-[2px] border bg-[#eff1ef] pl-[15px] pr-[40px] font-[family-name:var(--font-public-sans)] text-[14px] font-normal leading-[20px] transition-colors duration-150 focus:bg-white focus:outline-none ${
            hasSelection ? "text-[#191c1f]" : "text-[#929fa5]"
          } ${
            error
              ? "border-[#b42318] focus:border-[#b42318]"
              : "border-[#e4e7e9] focus:border-[#5e7563]"
          }`}
        >
          <option value="">{CHECKOUT_COPY.SELECT_PLACEHOLDER}</option>
          {options.map((option) => (
            <option key={option} value={option} className="text-[#191c1f]">
              {option}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          strokeWidth={1.75}
          className="pointer-events-none absolute right-[15px] top-1/2 size-[16px] -translate-y-1/2 text-[#929fa5]"
        />
      </div>
      {error && (
        <p
          id={errorId}
          role="alert"
          className="font-[family-name:var(--font-public-sans)] text-[12px] font-normal leading-[16px] text-[#b42318]"
        >
          {error}
        </p>
      )}
    </div>
  );
}

const REGION_NAMES = CHECKOUT_REGIONS.map((region) => region.name);

export function BillingInformationForm({
  values,
  errors,
  availableCities,
  onFieldChange,
  onSubmit,
}: BillingInformationFormProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <form
      id={CHECKOUT_IDS.BILLING_FORM}
      onSubmit={handleSubmit}
      noValidate
      className="flex min-w-0 w-full flex-col gap-[24px]"
    >
      <h1
        className="font-[family-name:var(--font-fraunces)] text-[26px] font-semibold leading-[1.2] text-[#191c1f] sm:text-[28px] xl:text-[32px]"
        style={FRAUNCES_VARIATION_STYLE}
      >
        {CHECKOUT_COPY.BILLING_HEADING}
      </h1>

      <div className="flex w-full flex-col gap-[16px]">
        <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
          <BillingTextField
            id={CHECKOUT_IDS.FIRST_NAME}
            label={CHECKOUT_COPY.FIRST_NAME_LABEL}
            placeholder={CHECKOUT_COPY.FIRST_NAME_PLACEHOLDER}
            autoComplete="given-name"
            value={values.firstName}
            error={errors.firstName}
            onChange={(value) => onFieldChange("firstName", value)}
          />
          <BillingTextField
            id={CHECKOUT_IDS.LAST_NAME}
            label={CHECKOUT_COPY.LAST_NAME_LABEL}
            placeholder={CHECKOUT_COPY.LAST_NAME_PLACEHOLDER}
            autoComplete="family-name"
            value={values.lastName}
            error={errors.lastName}
            onChange={(value) => onFieldChange("lastName", value)}
          />
        </div>

        <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
          <BillingTextField
            id={CHECKOUT_IDS.EMAIL}
            label={CHECKOUT_COPY.EMAIL_LABEL}
            type="email"
            inputMode="email"
            autoComplete="email"
            value={values.email}
            error={errors.email}
            onChange={(value) => onFieldChange("email", value)}
          />
          <BillingTextField
            id={CHECKOUT_IDS.PHONE}
            label={CHECKOUT_COPY.PHONE_LABEL}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={values.phone}
            error={errors.phone}
            onChange={(value) => onFieldChange("phone", value)}
          />
        </div>

        <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-3 xl:gap-[24px]">
          <BillingSelectField
            id={CHECKOUT_IDS.REGION}
            label={CHECKOUT_COPY.REGION_LABEL}
            value={values.region}
            options={REGION_NAMES}
            error={errors.region}
            onChange={(value) => onFieldChange("region", value)}
          />
          <BillingSelectField
            id={CHECKOUT_IDS.CITY}
            label={CHECKOUT_COPY.CITY_LABEL}
            value={values.city}
            options={availableCities}
            error={errors.city}
            onChange={(value) => onFieldChange("city", value)}
          />
          <BillingTextField
            id={CHECKOUT_IDS.ZIP_CODE}
            label={CHECKOUT_COPY.ZIP_CODE_LABEL}
            autoComplete="postal-code"
            value={values.zipCode}
            error={errors.zipCode}
            onChange={(value) => onFieldChange("zipCode", value)}
          />
        </div>

        <BillingTextField
          id={CHECKOUT_IDS.ADDRESS}
          label={CHECKOUT_COPY.ADDRESS_LABEL}
          autoComplete="street-address"
          value={values.address}
          error={errors.address}
          onChange={(value) => onFieldChange("address", value)}
        />
      </div>
    </form>
  );
}
