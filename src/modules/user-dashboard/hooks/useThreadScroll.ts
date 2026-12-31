"use client";

import { useEffect, useRef } from "react";

export function useThreadScroll(messageCount: number, conversationId: string) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) {
      return;
    }
    node.scrollTop = node.scrollHeight;
  }, [conversationId, messageCount]);

  return ref;
}
