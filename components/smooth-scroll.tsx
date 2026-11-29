"use client";

import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";

export function SmoothScroll() {
  const reduced = useReducedMotion();
  if (reduced) return null;
  return <ReactLenis root options={{ autoRaf: true, lerp: 0.09, anchors: true }} />;
}
