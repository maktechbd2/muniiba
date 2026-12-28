"use client";

import { useCallback, useState } from "react";
import { ABAYA_DETAILS_COUNTS } from "../constants";
import type { AbayaGalleryImage } from "../types";

export interface AbayaGalleryState {
  readonly activeIndex: number;
  readonly activeImage: AbayaGalleryImage;
  readonly selectImage: (index: number) => void;
}

export function useAbayaGallery(
  images: readonly AbayaGalleryImage[]
): AbayaGalleryState {
  const [activeIndex, setActiveIndex] = useState<number>(
    ABAYA_DETAILS_COUNTS.INITIAL_INDEX
  );

  const selectImage = useCallback(
    (index: number) => {
      if (index < ABAYA_DETAILS_COUNTS.INITIAL_INDEX || index >= images.length) {
        return;
      }
      setActiveIndex(index);
    },
    [images.length]
  );

  const fallbackImage = images[ABAYA_DETAILS_COUNTS.INITIAL_INDEX];
  const activeImage = images[activeIndex] ?? fallbackImage;

  if (!activeImage) {
    throw new Error("Abaya gallery requires at least one image.");
  }

  return {
    activeIndex,
    activeImage,
    selectImage,
  };
}
