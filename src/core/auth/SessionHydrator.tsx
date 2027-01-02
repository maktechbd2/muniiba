"use client";

import { useEffect } from "react";
import { hydrateBrowserSession } from "./session-client";

export function SessionHydrator() {
  useEffect(() => {
    void hydrateBrowserSession();
  }, []);

  return null;
}
