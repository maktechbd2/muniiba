"use client";

import { useCallback, useState } from "react";

export function useDashboardMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const close = useCallback(() => setIsOpen(false), []);

  return { isOpen, setIsOpen, close };
}
