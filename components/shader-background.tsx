"use client";

import { MeshGradient } from "@paper-design/shaders-react";
import { useReducedMotion } from "motion/react";

// Noisy blob gradient: soft red blobs drifting under film grain. Dark stops keep the copy readable.
export function ShaderBackground() {
  const reduced = useReducedMotion();
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <MeshGradient
        className="absolute inset-0"
        colors={["#140202", "#9f3535", "#2a0707", "#d97e7e", "#140202"]}
        distortion={0.8}
        swirl={0.3}
        grainMixer={0.35}
        grainOverlay={0.25}
        speed={reduced ? 0 : 0.3}
        minPixelRatio={1}
        maxPixelCount={1920 * 1080}
      />
      {/* The kit's background warms toward red at the bottom. */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#140202]/55 to-[#2a0707]/85" />
    </div>
  );
}
