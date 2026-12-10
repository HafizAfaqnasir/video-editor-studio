import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

// Transparent text card: pops in, holds, fades out. Render with ProRes 4444 to keep alpha.
export const TextCard: React.FC<{ text: string; highlight: string }> = ({ text, highlight }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const scale = spring({ frame, fps, config: { damping: 12, stiffness: 180 } });
  const opacity = interpolate(frame, [durationInFrames - 8, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 160 }}>
      <div style={{ transform: `scale(${scale})`, opacity, background: "rgba(0,0,0,0.7)", padding: "18px 40px",
        borderRadius: 18, fontFamily: "Arial Black, sans-serif", fontSize: 96, color: "white" }}>
        <span style={{ color: highlight }}>{text}</span>
      </div>
    </AbsoluteFill>
  );
};
