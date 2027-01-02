"use client";

import type { ReactNode } from "react";
import { Check, ChevronDown } from "lucide-react";
import { Select as SelectPrimitive } from "radix-ui";
import { cn } from "@/shared/utils/cn";
import {
  SELECT_CHECK_ICON_CLASSES,
  SELECT_COLLISION_PADDING,
  SELECT_EMPTY_VALUE,
  SELECT_CONTENT_CLASSES,
  SELECT_DEFAULT_ICON_CLASSES,
  SELECT_ICON_WRAP_CLASSES,
  SELECT_ITEM_CLASSES,
  SELECT_SIDE_OFFSET,
  SELECT_TRIGGER_BASE_CLASSES,
  SELECT_VALUE_CLASSES,
  SELECT_VIEWPORT_CLASSES,
} from "./select-constants";

export interface SelectOption {
  readonly value: string;
  readonly label: string;
  readonly disabled?: boolean;
}

export interface SelectProps {
  readonly id?: string;
  readonly name?: string;
  readonly value: string;
  readonly options: readonly SelectOption[];
  readonly onValueChange: (value: string) => void;
  readonly placeholder?: string;
  readonly disabled?: boolean;
  readonly className?: string;
  readonly contentClassName?: string;
  readonly icon?: ReactNode;
  readonly "aria-label"?: string;
  readonly "aria-invalid"?: boolean | "true" | "false";
  readonly "aria-describedby"?: string;
  readonly "aria-required"?: boolean | "true" | "false";
}

export function toSelectOptions(
  values: readonly string[]
): readonly SelectOption[] {
  return values.map((value) => ({ value, label: value }));
}

export function Select({
  id,
  name,
  value,
  options,
  onValueChange,
  placeholder,
  disabled,
  className,
  contentClassName,
  icon,
  ...aria
}: SelectProps) {
  const hasEmptyOption = options.some((option) => option.value === "");
  const radixValue =
    value === "" ? (hasEmptyOption ? SELECT_EMPTY_VALUE : undefined) : value;

  return (
    <SelectPrimitive.Root
      value={radixValue}
      onValueChange={(next) =>
        onValueChange(next === SELECT_EMPTY_VALUE ? "" : next)
      }
      disabled={disabled}
      name={name}
    >
      <SelectPrimitive.Trigger
        id={id}
        className={cn(SELECT_TRIGGER_BASE_CLASSES, className)}
        {...aria}
      >
        <span className={SELECT_VALUE_CLASSES}>
          <SelectPrimitive.Value placeholder={placeholder} />
        </span>
        <span className={SELECT_ICON_WRAP_CLASSES}>
          <SelectPrimitive.Icon asChild>
            {icon ?? (
              <ChevronDown
                aria-hidden
                className={SELECT_DEFAULT_ICON_CLASSES}
              />
            )}
          </SelectPrimitive.Icon>
        </span>
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Content
          position="popper"
          sideOffset={SELECT_SIDE_OFFSET}
          collisionPadding={SELECT_COLLISION_PADDING}
          className={cn(SELECT_CONTENT_CLASSES, contentClassName)}
        >
          <SelectPrimitive.Viewport className={SELECT_VIEWPORT_CLASSES}>
            {options.map((option) => (
              <SelectPrimitive.Item
                key={option.value || SELECT_EMPTY_VALUE}
                value={option.value === "" ? SELECT_EMPTY_VALUE : option.value}
                disabled={option.disabled}
                className={SELECT_ITEM_CLASSES}
              >
                <SelectPrimitive.ItemText>{option.label}</SelectPrimitive.ItemText>
                <SelectPrimitive.ItemIndicator>
                  <Check aria-hidden className={SELECT_CHECK_ICON_CLASSES} />
                </SelectPrimitive.ItemIndicator>
              </SelectPrimitive.Item>
            ))}
          </SelectPrimitive.Viewport>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
}
