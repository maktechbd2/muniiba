"use client";

import { useCallback, useEffect, useState } from "react";
import { ABAYA_DETAILS_KEYS } from "../constants";
import { sanitizeSellerMessage, sellerMessageSchema } from "../schema";

export interface SellerMessageModalState {
  readonly isOpen: boolean;
  readonly draftMessage: string;
  readonly errorMessage: string | null;
  readonly submittedMessage: string | null;
  readonly open: () => void;
  readonly close: () => void;
  readonly setDraftMessage: (value: string) => void;
  readonly submit: () => void;
}

export function useSellerMessageModal(): SellerMessageModalState {
  const [isOpen, setIsOpen] = useState(false);
  const [draftMessage, setDraftMessageState] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  const open = useCallback(() => {
    setIsOpen(true);
    setErrorMessage(null);
    setSubmittedMessage(null);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setErrorMessage(null);
  }, []);

  const setDraftMessage = useCallback((value: string) => {
    setDraftMessageState(value);
    setErrorMessage(null);
  }, []);

  const submit = useCallback(() => {
    const sanitized = sanitizeSellerMessage(draftMessage);
    const parsed = sellerMessageSchema.safeParse({ message: sanitized });

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      setErrorMessage(firstIssue?.message ?? null);
      return;
    }

    setErrorMessage(null);
    setSubmittedMessage(parsed.data.message);
    setDraftMessageState("");
  }, [draftMessage]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === ABAYA_DETAILS_KEYS.ESCAPE) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return {
    isOpen,
    draftMessage,
    errorMessage,
    submittedMessage,
    open,
    close,
    setDraftMessage,
    submit,
  };
}
