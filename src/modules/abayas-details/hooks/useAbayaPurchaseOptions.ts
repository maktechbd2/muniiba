"use client";

import { useCallback, useMemo, useState } from "react";
import { ABAYA_DETAILS_COUNTS, ABAYA_DETAILS_DEFAULTS } from "../constants";
import type { AbayaColorOption, AbayaSizeOption } from "../types";
import { clampAbayaQuantity, formatQuantityDisplay } from "../utils";

export interface AbayaPurchaseOptionsState {
  readonly selectedColor: AbayaColorOption;
  readonly selectedSize: AbayaSizeOption;
  readonly quantity: number;
  readonly formattedQuantity: string;
  readonly canDecrement: boolean;
  readonly canIncrement: boolean;
  readonly selectColor: (colorId: string) => void;
  readonly selectSize: (sizeCode: string) => void;
  readonly decrementQuantity: () => void;
  readonly incrementQuantity: () => void;
}

export function useAbayaPurchaseOptions(
  colors: readonly AbayaColorOption[],
  sizes: readonly AbayaSizeOption[]
): AbayaPurchaseOptionsState {
  const [selectedColorId, setSelectedColorId] = useState<string>(
    ABAYA_DETAILS_DEFAULTS.DEFAULT_COLOR_ID
  );
  const [selectedSizeCode, setSelectedSizeCode] = useState<string>(
    ABAYA_DETAILS_DEFAULTS.DEFAULT_SIZE_CODE
  );
  const [quantity, setQuantity] = useState<number>(
    ABAYA_DETAILS_COUNTS.MIN_QUANTITY
  );

  const selectedColor = useMemo(() => {
    const found = colors.find((color) => color.id === selectedColorId);
    const first = colors[ABAYA_DETAILS_COUNTS.INITIAL_INDEX];
    const resolved = found ?? first;
    if (!resolved) {
      throw new Error("Abaya purchase options require at least one color.");
    }
    return resolved;
  }, [colors, selectedColorId]);

  const selectedSize = useMemo(() => {
    const found = sizes.find((size) => size.code === selectedSizeCode);
    const firstAvailable =
      sizes.find((size) => size.isAvailable) ??
      sizes[ABAYA_DETAILS_COUNTS.INITIAL_INDEX];
    const resolved = found ?? firstAvailable;
    if (!resolved) {
      throw new Error("Abaya purchase options require at least one size.");
    }
    return resolved;
  }, [sizes, selectedSizeCode]);

  const selectColor = useCallback(
    (colorId: string) => {
      if (colors.some((color) => color.id === colorId)) {
        setSelectedColorId(colorId);
      }
    },
    [colors]
  );

  const selectSize = useCallback(
    (sizeCode: string) => {
      const target = sizes.find((size) => size.code === sizeCode);
      if (target?.isAvailable) {
        setSelectedSizeCode(target.code);
      }
    },
    [sizes]
  );

  const decrementQuantity = useCallback(() => {
    setQuantity((current) =>
      clampAbayaQuantity(current - ABAYA_DETAILS_COUNTS.QUANTITY_STEP)
    );
  }, []);

  const incrementQuantity = useCallback(() => {
    setQuantity((current) =>
      clampAbayaQuantity(current + ABAYA_DETAILS_COUNTS.QUANTITY_STEP)
    );
  }, []);

  return {
    selectedColor,
    selectedSize,
    quantity,
    formattedQuantity: formatQuantityDisplay(quantity),
    canDecrement: quantity > ABAYA_DETAILS_COUNTS.MIN_QUANTITY,
    canIncrement: quantity < ABAYA_DETAILS_COUNTS.MAX_QUANTITY,
    selectColor,
    selectSize,
    decrementQuantity,
    incrementQuantity,
  };
}
