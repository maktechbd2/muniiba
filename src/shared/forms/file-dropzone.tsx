"use client";

import { useRef, type ChangeEvent } from "react";
import { cn } from "@/shared/utils/cn";

export interface FileDropzoneProps {
  accept?: string;
  multiple?: boolean;
  maxSizeBytes?: number;
  onFilesSelected: (files: File[]) => void;
  className?: string;
  label?: string;
}

export function FileDropzone({
  accept = "image/*",
  multiple = false,
  maxSizeBytes = 5 * 1024 * 1024,
  onFilesSelected,
  className,
  label = "Click to upload or drop files here",
}: FileDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const fileList = event.target.files;
    if (!fileList) return;
    const validFiles = Array.from(fileList).filter(
      (file) => file.size <= maxSizeBytes
    );
    if (validFiles.length > 0) {
      onFilesSelected(validFiles);
    }
    event.target.value = "";
  }

  return (
    <button
      type="button"
      onClick={() => inputRef.current?.click()}
      className={cn(
        "flex w-full flex-col items-center justify-center rounded-lg border border-dashed border-border bg-muted/30 px-4 py-6 text-center text-sm text-muted-foreground transition-colors hover:bg-muted/60",
        className
      )}
    >
      <span>{label}</span>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={handleChange}
        className="hidden"
      />
    </button>
  );
}
