"use client";

import { useCallback, useState } from "react";

/** Runs one async action at a time and keeps a user-facing error. */
export function useAsyncAction(
  action: () => Promise<void>,
  failureMessage: string
) {
  const [isPending, setIsPending] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const run = useCallback(async () => {
    setIsPending(true);
    setErrorMessage(null);
    try {
      await action();
    } catch {
      setErrorMessage(failureMessage);
    } finally {
      setIsPending(false);
    }
  }, [action, failureMessage]);

  return { run, isPending, errorMessage };
}
