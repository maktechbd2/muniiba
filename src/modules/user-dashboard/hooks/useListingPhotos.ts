"use client";

import { useCallback, useRef, useState, type ChangeEvent, type DragEvent } from "react";
import {
  canAddPhotos,
  createListingPhoto,
  movePhotoToFront,
  validatePhotoFiles,
} from "../add-listing-utils";
import { DASHBOARD_RULES } from "../constants";
import type { ListingPhoto } from "../types";

type PhotosChange = (
  photos: readonly ListingPhoto[],
  error?: string | null
) => void;

function usePhotoDrop(onFiles: (files: readonly File[]) => void) {
  const [isDragging, setIsDragging] = useState(false);

  const onDragOver = useCallback((event: DragEvent<HTMLElement>) => {
    event.preventDefault();
    setIsDragging(true);
  }, []);

  const onDragLeave = useCallback(() => setIsDragging(false), []);

  const onDrop = useCallback(
    (event: DragEvent<HTMLElement>) => {
      event.preventDefault();
      setIsDragging(false);
      onFiles(Array.from(event.dataTransfer.files));
    },
    [onFiles]
  );

  return {
    "data-dragging": isDragging || undefined,
    onDragOver,
    onDragLeave,
    onDrop,
  };
}

export function useListingPhotos(
  photos: readonly ListingPhoto[],
  onChange: PhotosChange
) {
  const addFiles = useCallback(
    (files: readonly File[]) => {
      if (files.length === DASHBOARD_RULES.EMPTY_COUNT) {
        return;
      }
      const { accepted, error } = validatePhotoFiles(files, photos.length);
      onChange([...photos, ...accepted.map(createListingPhoto)], error);
    },
    [photos, onChange]
  );

  const handleFileInput = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      addFiles(Array.from(event.target.files ?? []));
      event.target.value = "";
    },
    [addFiles]
  );

  const containerRef = useRef<HTMLDivElement>(null);

  // The pressed button disappears, so keep keyboard focus nearby.
  const keepFocus = useCallback(() => {
    containerRef.current?.focus({ preventScroll: true });
  }, []);

  const removePhoto = useCallback(
    (photo: ListingPhoto) => {
      keepFocus();
      URL.revokeObjectURL(photo.url);
      onChange(photos.filter((item) => item.id !== photo.id));
    },
    [photos, onChange, keepFocus]
  );

  const makeCover = useCallback(
    (photo: ListingPhoto) => {
      keepFocus();
      onChange(movePhotoToFront(photos, photo.id));
    },
    [photos, onChange, keepFocus]
  );

  const state = {
    hasPhotos: photos.length > DASHBOARD_RULES.EMPTY_COUNT,
    canAdd: canAddPhotos(photos),
    dropProps: usePhotoDrop(addFiles),
    handleFileInput,
    removePhoto,
    makeCover,
  };

  return { state, containerRef };
}
