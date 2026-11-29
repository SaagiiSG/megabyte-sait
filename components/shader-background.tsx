"use client";

import { GodRays } from "@paper-design/shaders-react";
import { useReducedMotion } from "motion/react";

// A beam of light from above, like reference 1, in the brand kit's reds.
export function ShaderBackground() {
  const reduced = useReducedMotion();
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <GodRays
        className="absolute inset-0"
        colorBack="#1c0303"
        colorBloom="#9f3535"
        colors={["#9f3535cc", "#d97e7e99", "#d3a8a866", "#5a1010"]}
        density={0.35}
        spotty={0.45}
        midSize={0.25}
        midIntensity={0.55}
        intensity={0.75}
        bloom={0.5}
        offsetY={-0.55}
        scale={1.2}
        speed={reduced ? 0 : 0.6}
        minPixelRatio={1}
        maxPixelCount={1920 * 1080}
      />
      {/* The kit's background warms toward red at the bottom. */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#1c0303]/40 to-[#3d0b09]/80" />
    </div>
  );
}
