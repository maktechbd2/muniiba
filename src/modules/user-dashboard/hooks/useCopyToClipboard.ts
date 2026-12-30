"use client";

import { useCallback, useEffect, useState } from "react";
import { DASHBOARD_RULES } from "../constants";
import type { CopyStatus } from "../types";

async function writeToClipboard(text: string): Promise<CopyStatus> {
  try {
    await navigator.clipboard.writeText(text);
    return "copied";
  } catch {
    return "failed";
  }
}

export function useCopyToClipboard(text: string) {
  const [status, setStatus] = useState<CopyStatus>("idle");

  useEffect(() => {
    if (status === "idle") {
      return;
    }
    const timer = setTimeout(
      () => setStatus("idle"),
      DASHBOARD_RULES.COPY_FEEDBACK_MS
    );
    return () => clearTimeout(timer);
  }, [status]);

  const copy = useCallback(async () => {
    setStatus(await writeToClipboard(text));
  }, [text]);

  return { status, copy };
}
