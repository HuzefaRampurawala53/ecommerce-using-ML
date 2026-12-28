import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_FAMILY } from "./Theme";

interface SceneContainerProps {
  children: React.ReactNode;
  fadeInFrames?: number;
  fadeOutFrames?: number;
  showGrid?: boolean;
  padding?: number;
}

export const SceneContainer: React.FC<SceneContainerProps> = ({
  children,
  fadeInFrames = 12,
  fadeOutFrames = 12,
  showGrid = true,
  padding = 72,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, fadeInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const fadeOut = interpolate(
    frame,
    [durationInFrames - fadeOutFrames, durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const opacity = Math.min(fadeIn, fadeOut);
  const translateY = interpolate(frame, [0, fadeInFrames], [14, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        fontFamily: FONT_FAMILY,
        color: COLORS.text,
        overflow: "hidden",
      }}
    >
      {showGrid && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `linear-gradient(to right, ${COLORS.border}55 1px, transparent 1px), linear-gradient(to bottom, ${COLORS.border}55 1px, transparent 1px)`,
            backgroundSize: "64px 64px",
            opacity: 0.45,
          }}
        />
      )}

      {/* Subtle top-right geometric accent */}
      <div
        style={{
          position: "absolute",
          top: -220,
          right: -180,
          width: 640,
          height: 640,
          borderRadius: "50%",
          border: `1px solid ${COLORS.primaryBorder}`,
          opacity: 0.45,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          padding,
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          opacity,
          transform: `translateY(${translateY}px)`,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};
