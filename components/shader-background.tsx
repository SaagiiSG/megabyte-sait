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
        colorBack="#140202"
        colorBloom="#7a2525"
        colors={["#9f353599", "#d97e7e5c", "#d3a8a833", "#4a0d0d"]}
        density={0.3}
        spotty={0.45}
        midSize={0.25}
        midIntensity={0.3}
        intensity={0.45}
        bloom={0.25}
        offsetY={-0.55}
        scale={1.2}
        speed={reduced ? 0 : 0.4}
        minPixelRatio={1}
        maxPixelCount={1920 * 1080}
      />
      {/* The kit's background warms toward red at the bottom. */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#140202]/55 to-[#2a0707]/85" />
    </div>
  );
}
