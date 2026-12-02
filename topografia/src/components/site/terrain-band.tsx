"use client";

import { TopographicLines } from "@/components/ui/topographic-lines";

/** The 21st.dev Topographic Lines field, tuned to the terrain band (moss lines on deep green). */
export function TerrainBand() {
  return (
    <div className="absolute inset-0" aria-hidden>
      <TopographicLines
        className="!bg-terrain opacity-70"
        lineColor="#8fb59a"
        levels={11}
        scale={210}
        speed={0.6}
      />
    </div>
  );
}
