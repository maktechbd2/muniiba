import { createLucideIcon } from "lucide-react";

/** Lucide's own ruler is diagonal, while the design uses a level one. */
export const RulerHorizontal = createLucideIcon({
  name: "ruler-horizontal",
  node: [
    ["path", { d: "M3 7h18a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z", key: "body" }],
    ["path", { d: "M7 7v5M12 7v5M17 7v5", key: "ticks" }],
  ],
});
